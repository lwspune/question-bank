-- 0318: our own visitor counter (2026-12-04).
--
-- WHY: Vercel Web Analytics counted every visitor, signed in or not, and it
-- only works on a Vercel-hosted domain. When the site moved to AWS on
-- 2026-12-04 its script began to 404 (checked: /_vercel/insights/script.js
-- answers 404 from CloudFront), so from that hour signed-out visitors, their
-- referrers, campaign tags (ChatGPT's utm_source, the channel behind most
-- signups) and the funnel events (lib/analytics/funnelEvents) went uncounted.
-- user_activity (0052) records only signed-in students, so it cannot stand in.
--
-- WHAT: one row per page view or funnel event, written by /api/v with the
-- service role. A browser is known by a random id it keeps in its own storage
-- (`qb_vid`); no IP address is stored, and the path is stored without its
-- query string. A signed-in viewer's account id is added by the server.
--
-- RULES IN THE DATABASE, not only in the endpoint:
--   * size and shape CHECKs mirror lib/analytics/siteEvents.ts;
--   * no policy at all: anon and authenticated can neither read nor write;
--   * a visitor is capped at 500 rows a day. The 501st is DROPPED (the trigger
--     returns NULL) rather than refused, so a flood costs one count query per
--     request and never a stream of errors.
--
-- READS: site_visitors_daily and site_visitors_top aggregate in SQL (no
-- PostgREST row cap), service role only. Both leave staff out: rows signed in
-- as staff, and every row from a browser that was EVER signed in as staff, so
-- a staff member's signed-out browsing does not count as a visitor. Both also
-- leave out site 'other' (a local dev server, a preview host): only www and
-- intl are the site.
--
-- Size: ~1,000-1,500 visitors a day is ~5,000 rows a day, under 300 MB a year.
-- No retention rule yet.
--
-- Spec: tests/site-events-db.test.ts.

CREATE TABLE public.site_events (
  id            bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_at    timestamptz NOT NULL DEFAULT now(),
  day           date NOT NULL DEFAULT ((now() AT TIME ZONE 'Asia/Kolkata')::date),
  visitor_id    text NOT NULL CHECK (visitor_id ~ '^[A-Za-z0-9_-]{16,40}$'),
  event         text NOT NULL CHECK (event ~ '^[a-z][a-z0-9_]{1,47}$'),
  path          text NOT NULL CHECK (char_length(path) BETWEEN 1 AND 200 AND left(path, 1) = '/'),
  props         jsonb CHECK (props IS NULL OR (jsonb_typeof(props) = 'object' AND pg_column_size(props) <= 1200)),
  source        text CHECK (source IS NULL OR char_length(source) BETWEEN 1 AND 64),
  medium        text CHECK (medium IS NULL OR char_length(medium) BETWEEN 1 AND 64),
  campaign      text CHECK (campaign IS NULL OR char_length(campaign) BETWEEN 1 AND 64),
  referrer_host text CHECK (referrer_host IS NULL OR char_length(referrer_host) BETWEEN 1 AND 100),
  country       text CHECK (country IS NULL OR country ~ '^[A-Z]{2}$'),
  device        text NOT NULL CHECK (device IN ('phone', 'tablet', 'desktop')),
  site          text NOT NULL CHECK (site IN ('www', 'intl', 'other')),
  user_id       uuid REFERENCES auth.users(id) ON DELETE SET NULL
);

-- Reads go by day; the cap trigger looks up (day, visitor).
CREATE INDEX site_events_day_visitor_idx ON public.site_events (day, visitor_id);
-- The staff rule looks up browsers by account.
CREATE INDEX site_events_user_idx ON public.site_events (user_id) WHERE user_id IS NOT NULL;

ALTER TABLE public.site_events ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.site_events FROM anon, authenticated;

CREATE FUNCTION private.site_events_daily_cap() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF (SELECT count(*) FROM public.site_events e
       WHERE e.day = NEW.day AND e.visitor_id = NEW.visitor_id) >= 500 THEN
    RETURN NULL;
  END IF;
  RETURN NEW;
END $$;

REVOKE ALL ON FUNCTION private.site_events_daily_cap() FROM PUBLIC;

CREATE TRIGGER site_events_daily_cap BEFORE INSERT ON public.site_events
  FOR EACH ROW EXECUTE FUNCTION private.site_events_daily_cap();

-- Rows that count: not signed in as staff, and not from a browser ever signed in as staff.
CREATE FUNCTION private.site_events_counted(p_from date, p_to date)
RETURNS SETOF public.site_events
LANGUAGE sql STABLE SET search_path = '' AS $$
  WITH staff AS (
    SELECT m.user_id FROM public.org_members m
    UNION
    SELECT p.user_id FROM public.platform_admins p
  ),
  staff_browsers AS (
    SELECT DISTINCT e.visitor_id
    FROM public.site_events e
    WHERE e.user_id IN (SELECT user_id FROM staff)
  )
  SELECT e.*
  FROM public.site_events e
  WHERE e.day BETWEEN p_from AND p_to
    AND e.site <> 'other'
    AND e.visitor_id NOT IN (SELECT visitor_id FROM staff_browsers)
$$;

REVOKE ALL ON FUNCTION private.site_events_counted(date, date) FROM PUBLIC;

-- Per IST day: visitors (any row), India visitors, signed-in visitors, page views,
-- and accounts made that day (staff left out), for signups per 100 visitors.
CREATE FUNCTION public.site_visitors_daily(p_from date, p_to date)
RETURNS TABLE (
  day date,
  visitors bigint,
  india_visitors bigint,
  signed_in_visitors bigint,
  page_views bigint,
  signups bigint
)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  WITH c AS (SELECT * FROM private.site_events_counted(p_from, p_to)),
  days AS (SELECT generate_series(p_from, p_to, interval '1 day')::date AS day),
  v AS (
    SELECT c.day,
           count(DISTINCT c.visitor_id) AS visitors,
           count(DISTINCT c.visitor_id) FILTER (WHERE c.country = 'IN') AS india_visitors,
           count(DISTINCT c.visitor_id) FILTER (WHERE c.user_id IS NOT NULL) AS signed_in_visitors,
           count(*) FILTER (WHERE c.event = 'page_view') AS page_views
    FROM c GROUP BY c.day
  ),
  s AS (
    SELECT (u.created_at AT TIME ZONE 'Asia/Kolkata')::date AS day, count(*) AS signups
    FROM auth.users u
    WHERE u.created_at >= (p_from::timestamp AT TIME ZONE 'Asia/Kolkata')
      AND u.created_at < ((p_to + 1)::timestamp AT TIME ZONE 'Asia/Kolkata')
      AND u.id NOT IN (SELECT m.user_id FROM public.org_members m UNION SELECT p.user_id FROM public.platform_admins p)
    GROUP BY 1
  )
  SELECT d.day,
         coalesce(v.visitors, 0),
         coalesce(v.india_visitors, 0),
         coalesce(v.signed_in_visitors, 0),
         coalesce(v.page_views, 0),
         coalesce(s.signups, 0)
  FROM days d
  LEFT JOIN v ON v.day = d.day
  LEFT JOIN s ON s.day = d.day
  WHERE v.day IS NOT NULL OR s.day IS NOT NULL
  ORDER BY d.day
$$;

-- The top keys of one dimension over a range: visitors and rows per key.
-- path / country / device / site count page views; source / medium / campaign /
-- referrer count arrivals (page views carrying where the visitor came from);
-- event counts funnel events. Any other dimension is an error.
CREATE FUNCTION public.site_visitors_top(p_from date, p_to date, p_dim text, p_limit integer DEFAULT 20)
RETURNS TABLE (key text, visitors bigint, views bigint)
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
BEGIN
  IF p_dim NOT IN ('path', 'country', 'device', 'site', 'source', 'medium', 'campaign', 'referrer', 'event') THEN
    RAISE EXCEPTION 'unknown dimension %', p_dim USING ERRCODE = '22023';
  END IF;
  RETURN QUERY
  WITH c AS (SELECT * FROM private.site_events_counted(p_from, p_to)),
  k AS (
    SELECT c.visitor_id,
           CASE p_dim
             WHEN 'path' THEN c.path
             WHEN 'country' THEN coalesce(c.country, '??')
             WHEN 'device' THEN c.device
             WHEN 'site' THEN c.site
             WHEN 'source' THEN c.source
             WHEN 'medium' THEN c.medium
             WHEN 'campaign' THEN c.campaign
             WHEN 'referrer' THEN c.referrer_host
             WHEN 'event' THEN c.event
           END AS key
    FROM c
    WHERE CASE WHEN p_dim = 'event' THEN c.event <> 'page_view' ELSE c.event = 'page_view' END
  )
  SELECT k.key, count(DISTINCT k.visitor_id) AS visitors, count(*) AS views
  FROM k
  WHERE k.key IS NOT NULL
  GROUP BY k.key
  ORDER BY visitors DESC, views DESC, k.key
  LIMIT greatest(1, least(coalesce(p_limit, 20), 200));
END $$;

REVOKE ALL ON FUNCTION public.site_visitors_daily(date, date) FROM PUBLIC, anon, authenticated;
REVOKE ALL ON FUNCTION public.site_visitors_top(date, date, text, integer) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.site_visitors_daily(date, date) TO service_role;
GRANT EXECUTE ON FUNCTION public.site_visitors_top(date, date, text, integer) TO service_role;
