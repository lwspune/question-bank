-- 0365: the bot traffic readout for /dashboard/bots (owner, 2026-12-22).
--
-- WHY: our visitor counter (site_events, 0318) drops bots by browser name and by
-- navigator.webdriver. A bot that runs the page's script under an ordinary
-- browser name passes both. In the week to 2026-12-21 one pattern stood out:
-- a browser that sends ONE page view and nothing else, with no referrer, never
-- signed in. That was 3.9% of India's visitors but 90% of the US's and 98-100%
-- of Vietnam's, Indonesia's, Colombia's and France's, nearly all on desktop:
-- ~1,360 visitors a week, about 7% of the visitor count and mostly "direct".
--
-- WHAT: one function returning every section of the page as one jsonb, so the
-- page makes one call and no PostgREST row cap applies. The unit is the
-- VISITOR-DAY (one browser on one IST day), the same unit as the growth page's
-- "visitors, summed by day", so "with them taken out" lines up with it.
-- A visitor-day LOOKS AUTOMATED when it holds exactly one row, that row is a
-- page view with no referrer (source 'direct' or none recorded), not signed in,
-- and the country is not India (an unknown country counts as outside India).
-- India's one-view visitor-days are reported apart and never called bots: a
-- student opening a bookmark looks the same. A suspicion, not a verdict; the
-- page says so. The CloudFront request log (IP addresses, 14 days) never comes
-- into the database; scripts/aws/request-log-trace.mjs reads it on GitHub.
--
-- Sections: daily over p_from..p_to; countries, pages, hours (IST, by the
-- visitor-day's first row) and devices over p_breakdown_from..p_to.
-- Staff and local-dev rows are left out by private.site_events_counted, the
-- same as site_visitors_daily. Service role only.
--
-- Spec: tests/site-bot-signals-db.test.ts.

CREATE FUNCTION public.site_bot_signals(p_from date, p_to date, p_breakdown_from date)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  result jsonb;
BEGIN
  IF p_from IS NULL OR p_to IS NULL OR p_breakdown_from IS NULL
     OR p_from > p_to OR p_breakdown_from < p_from OR p_breakdown_from > p_to
     OR p_to - p_from > 62 THEN
    RAISE EXCEPTION 'bad range: from %, to %, breakdown from % (at most 62 days)', p_from, p_to, p_breakdown_from
      USING ERRCODE = '22023';
  END IF;

  WITH c AS (SELECT * FROM private.site_events_counted(p_from, p_to)),
  vd AS (
    SELECT c.day,
           c.visitor_id,
           count(*) AS n_rows,
           bool_and(c.event = 'page_view') AS only_views,
           bool_or(c.user_id IS NOT NULL) AS signed_in,
           bool_and(c.referrer_host IS NULL AND coalesce(c.source, 'direct') = 'direct') AS no_referrer,
           bool_or(c.source = 'direct') AS arrived_direct,
           coalesce(max(c.country), '??') AS country,
           max(c.device) AS device,
           min(c.path) AS path,
           extract(hour FROM (min(c.created_at) AT TIME ZONE 'Asia/Kolkata'))::int AS hour
    FROM c
    GROUP BY c.day, c.visitor_id
  ),
  k AS (
    SELECT vd.*,
           (vd.n_rows = 1 AND vd.only_views AND NOT vd.signed_in AND vd.no_referrer) AS one_view,
           (vd.n_rows = 1 AND vd.only_views AND NOT vd.signed_in AND vd.no_referrer AND vd.country <> 'IN') AS automated
    FROM vd
  ),
  b AS (SELECT * FROM k WHERE k.day >= p_breakdown_from)
  SELECT jsonb_build_object(
    'daily', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
               'day', d.day, 'visitors', d.visitors, 'automated', d.automated,
               'india_one_view', d.india_one_view, 'direct', d.direct, 'direct_automated', d.direct_automated)
             ORDER BY d.day), '[]'::jsonb)
      FROM (
        SELECT k.day,
               count(*) AS visitors,
               count(*) FILTER (WHERE k.automated) AS automated,
               count(*) FILTER (WHERE k.one_view AND k.country = 'IN') AS india_one_view,
               count(*) FILTER (WHERE k.arrived_direct) AS direct,
               count(*) FILTER (WHERE k.automated AND k.arrived_direct) AS direct_automated
        FROM k GROUP BY k.day
      ) d
    ),
    'countries', (
      SELECT coalesce(jsonb_agg(jsonb_build_object(
               'country', x.country, 'visitors', x.visitors, 'one_view', x.one_view, 'one_view_desktop', x.one_view_desktop)
             ORDER BY x.visitors DESC, x.country), '[]'::jsonb)
      FROM (
        SELECT b.country,
               count(*) AS visitors,
               count(*) FILTER (WHERE b.one_view) AS one_view,
               count(*) FILTER (WHERE b.one_view AND b.device = 'desktop') AS one_view_desktop
        FROM b GROUP BY b.country
        ORDER BY count(*) DESC, b.country
        LIMIT 15
      ) x
    ),
    'pages', (
      SELECT coalesce(jsonb_agg(jsonb_build_object('path', x.path, 'visitors', x.visitors) ORDER BY x.visitors DESC, x.path), '[]'::jsonb)
      FROM (
        SELECT b.path, count(*) AS visitors
        FROM b WHERE b.automated
        GROUP BY b.path
        ORDER BY count(*) DESC, b.path
        LIMIT 15
      ) x
    ),
    'hours', (
      SELECT coalesce(jsonb_agg(jsonb_build_object('hour', x.hour, 'automated', x.automated, 'india', x.india) ORDER BY x.hour), '[]'::jsonb)
      FROM (
        SELECT b.hour,
               count(*) FILTER (WHERE b.automated) AS automated,
               count(*) FILTER (WHERE b.country = 'IN') AS india
        FROM b GROUP BY b.hour
      ) x
    ),
    'devices', (
      SELECT coalesce(jsonb_agg(jsonb_build_object('device', x.device, 'automated', x.automated, 'visitors', x.visitors) ORDER BY x.visitors DESC), '[]'::jsonb)
      FROM (
        SELECT b.device, count(*) FILTER (WHERE b.automated) AS automated, count(*) AS visitors
        FROM b GROUP BY b.device
      ) x
    )
  ) INTO result;

  RETURN result;
END $$;

REVOKE ALL ON FUNCTION public.site_bot_signals(date, date, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.site_bot_signals(date, date, date) TO service_role;
