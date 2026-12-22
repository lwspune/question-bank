-- 0366: block a bot's network or TLS fingerprint at CloudFront, from /dashboard/bots
-- (owner, 2026-12-22).
--
-- WHY: /dashboard/bots (0365) shows ~1,360 visitor-days a week that look automated
-- (one page view, no referrer, never signed in, outside India). The owner asked
-- for a button on that page that blocks them. A browser name cannot tell them
-- apart (they send an ordinary one), so the two things CloudFront knows about a
-- request that a page script cannot fake are used instead: the network it comes
-- from (CloudFront-Viewer-ASN) and its TLS fingerprint
-- (CloudFront-Viewer-JA4-Fingerprint).
--
-- WHAT:
-- 1. site_events gains asn and ja4: the counter (/api/v) records both from
--    CloudFront's headers, so the page can say which networks and fingerprints
--    the automated visitor-days share. Nothing before this migration has them.
-- 2. edge_blocks: one row per block. The viewer-request CloudFront function reads
--    a key-value store (key 'a:<asn>' or 'j:<ja4>', value = the expiry as epoch
--    seconds) and answers 403; a small AWS function copies this table into that
--    store (edge_blocks_pending -> CloudFront -> edge_blocks_ack).
-- 3. Three refusals, enforced HERE so no caller can skip them (owner's choice:
--    "refuse any block that would have caught signed-in students"):
--      - a network on the never-block list (search engines, AI assistants'
--        clouds, big CDNs and private relays, India's big ISPs);
--      - anything a signed-in visit (staff included) used in the last 7 days;
--      - anything not seen at all in the last 7 days (no evidence, and the
--        signed-in check would have nothing to look at).
-- 4. Every block ends after 30 days (owner's choice), checked at the edge too,
--    so an expired key blocks nothing even before the store drops it.
--
-- Service role only: the page's actions are superadmin-gated server actions.
-- Spec: tests/edge-blocks-db.test.ts.

ALTER TABLE public.site_events
  ADD COLUMN asn text CHECK (asn IS NULL OR asn ~ '^[1-9][0-9]{0,9}$'),
  ADD COLUMN ja4 text CHECK (ja4 IS NULL OR ja4 ~ '^[a-z0-9]{10}_[0-9a-f]{12}_[0-9a-f]{12}$');

-- Networks never blocked, whatever the page shows: blocking one would cut search
-- engines, AI assistants (ChatGPT fetches pages from Microsoft's cloud), private
-- relays, link previews or a big share of Indian students.
CREATE FUNCTION private.edge_block_protected_asn(p text)
RETURNS boolean
LANGUAGE sql IMMUTABLE SET search_path = '' AS $$
  SELECT p = ANY (ARRAY[
    '15169', '396982', '19527', '36040', '43515', '139070', '139190', -- Google
    '8075', '8068', '8069', '12076', '3598',                            -- Microsoft (Bing, Azure)
    '16509', '14618', '7224', '8987', '38895',                          -- Amazon
    '714', '6185',                                                      -- Apple
    '13335', '209242',                                                  -- Cloudflare (and WARP)
    '20940', '16625', '32787',                                          -- Akamai (iCloud Private Relay)
    '54113',                                                            -- Fastly
    '32934',                                                            -- Meta (link previews)
    '55836', '64049',                                                   -- Jio
    '24560', '45609', '9498',                                           -- Airtel
    '38266', '55410',                                                   -- Vi
    '9829',                                                             -- BSNL
    '24309', '17488'                                                    -- ACT, Hathway
  ])
$$;

REVOKE ALL ON FUNCTION private.edge_block_protected_asn(text) FROM PUBLIC;

CREATE TABLE public.edge_blocks (
  id              bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kind            text NOT NULL CHECK (kind IN ('asn', 'ja4')),
  value           text NOT NULL,
  reason          text NOT NULL CHECK (char_length(btrim(reason)) BETWEEN 3 AND 200),
  created_by      uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at      timestamptz NOT NULL DEFAULT now(),
  expires_at      timestamptz NOT NULL DEFAULT now() + interval '30 days',
  removed_at      timestamptz,
  removed_by      uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  -- When the edge store got the key, and when it dropped it (edge_blocks_ack).
  edge_put_at     timestamptz,
  edge_removed_at timestamptz,
  CHECK (kind <> 'asn' OR value ~ '^[1-9][0-9]{0,9}$'),
  CHECK (kind <> 'ja4' OR value ~ '^[a-z0-9]{10}_[0-9a-f]{12}_[0-9a-f]{12}$'),
  CHECK (expires_at > created_at),
  CHECK (removed_at IS NULL OR removed_at >= created_at),
  CHECK (edge_removed_at IS NULL OR edge_put_at IS NOT NULL)
);

-- One live block per fingerprint (an expired one is closed by the guard below first).
CREATE UNIQUE INDEX edge_blocks_one_open_idx ON public.edge_blocks (kind, value) WHERE removed_at IS NULL;

ALTER TABLE public.edge_blocks ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.edge_blocks FROM anon, authenticated;

CREATE FUNCTION private.edge_blocks_guard()
RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  since date := (now() AT TIME ZONE 'Asia/Kolkata')::date - 7;
  seen bigint;
  signed bigint;
BEGIN
  IF NEW.kind = 'asn' AND private.edge_block_protected_asn(NEW.value) THEN
    RAISE EXCEPTION 'edge block refused: network AS% is on the never-block list (search engines, AI assistants, big clouds and CDNs, Indian networks)', NEW.value
      USING ERRCODE = 'P0001';
  END IF;

  SELECT count(DISTINCT (e.day, e.visitor_id)),
         count(DISTINCT (e.day, e.visitor_id)) FILTER (WHERE e.user_id IS NOT NULL)
    INTO seen, signed
  FROM public.site_events e
  WHERE e.day >= since
    AND ((NEW.kind = 'asn' AND e.asn = NEW.value) OR (NEW.kind = 'ja4' AND e.ja4 = NEW.value));

  IF signed > 0 THEN
    RAISE EXCEPTION 'edge block refused: % signed-in visit(s) in the last 7 days came with this %', signed, NEW.kind
      USING ERRCODE = 'P0001';
  END IF;
  IF seen = 0 THEN
    RAISE EXCEPTION 'edge block refused: no visit in the last 7 days came with this %', NEW.kind
      USING ERRCODE = 'P0001';
  END IF;

  -- An expired block of the same fingerprint ends when it expired, so the new one can open.
  UPDATE public.edge_blocks b
     SET removed_at = b.expires_at
   WHERE b.kind = NEW.kind AND b.value = NEW.value AND b.removed_at IS NULL AND b.expires_at <= now();

  NEW.reason := btrim(NEW.reason);
  NEW.created_at := now();
  NEW.expires_at := now() + interval '30 days';
  NEW.removed_at := NULL;
  NEW.removed_by := NULL;
  NEW.edge_put_at := NULL;
  NEW.edge_removed_at := NULL;
  RETURN NEW;
END $$;

REVOKE ALL ON FUNCTION private.edge_blocks_guard() FROM PUBLIC;

CREATE TRIGGER edge_blocks_guard BEFORE INSERT ON public.edge_blocks
  FOR EACH ROW EXECUTE FUNCTION private.edge_blocks_guard();

-- The networks and fingerprints the automated visitor-days share (0365's rule),
-- 15 of each, most automated first, with what else came with them: other
-- visitor-days, India's, and signed-in ones (any account, staff included, the
-- same count the guard refuses on). Service role only.
CREATE FUNCTION public.site_bot_fingerprints(p_from date, p_to date)
RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  result jsonb;
BEGIN
  IF p_from IS NULL OR p_to IS NULL OR p_from > p_to OR p_to - p_from > 62 THEN
    RAISE EXCEPTION 'bad range: from %, to % (at most 62 days)', p_from, p_to USING ERRCODE = '22023';
  END IF;

  WITH c AS (SELECT * FROM private.site_events_counted(p_from, p_to)),
  vd AS (
    SELECT c.day,
           c.visitor_id,
           max(c.asn) AS asn,
           max(c.ja4) AS ja4,
           coalesce(max(c.country), '??') AS country,
           (count(*) = 1
             AND bool_and(c.event = 'page_view')
             AND NOT bool_or(c.user_id IS NOT NULL)
             AND bool_and(c.referrer_host IS NULL AND coalesce(c.source, 'direct') = 'direct')
             AND coalesce(max(c.country), '??') <> 'IN') AS automated
    FROM c
    GROUP BY c.day, c.visitor_id
  ),
  signed AS (
    SELECT DISTINCT e.day, e.visitor_id, e.asn, e.ja4
    FROM public.site_events e
    WHERE e.day BETWEEN p_from AND p_to AND e.user_id IS NOT NULL
  ),
  fp AS (
    SELECT 'asn'::text AS kind, v.asn AS value, v.automated, v.country FROM vd v WHERE v.asn IS NOT NULL
    UNION ALL
    SELECT 'ja4'::text, v.ja4, v.automated, v.country FROM vd v WHERE v.ja4 IS NOT NULL
  ),
  top AS (
    SELECT x.* FROM (
      SELECT fp.kind, fp.value,
             count(*) FILTER (WHERE fp.automated) AS automated,
             count(*) FILTER (WHERE NOT fp.automated) AS other,
             count(*) FILTER (WHERE fp.country = 'IN') AS india,
             row_number() OVER (PARTITION BY fp.kind ORDER BY count(*) FILTER (WHERE fp.automated) DESC, fp.value) AS rank
      FROM fp
      GROUP BY fp.kind, fp.value
      HAVING count(*) FILTER (WHERE fp.automated) > 0
    ) x WHERE x.rank <= 15
  ),
  rows AS (
    SELECT t.kind, t.rank,
           jsonb_build_object(
             'value', t.value,
             'automated', t.automated,
             'other', t.other,
             'india', t.india,
             'signed_in', (SELECT count(*) FROM signed s
                            WHERE (t.kind = 'asn' AND s.asn = t.value) OR (t.kind = 'ja4' AND s.ja4 = t.value)),
             'countries', (SELECT coalesce(jsonb_agg(y.country ORDER BY y.n DESC, y.country), '[]'::jsonb)
                             FROM (SELECT f.country, count(*) AS n FROM fp f
                                    WHERE f.kind = t.kind AND f.value = t.value AND f.automated
                                    GROUP BY f.country ORDER BY count(*) DESC, f.country LIMIT 3) y),
             'protected', (t.kind = 'asn' AND private.edge_block_protected_asn(t.value)),
             'blocked', EXISTS (SELECT 1 FROM public.edge_blocks b
                                 WHERE b.kind = t.kind AND b.value = t.value
                                   AND b.removed_at IS NULL AND b.expires_at > now())
           ) AS j
    FROM top t
  )
  SELECT jsonb_build_object(
    'asn', (SELECT coalesce(jsonb_agg(r.j ORDER BY r.rank), '[]'::jsonb) FROM rows r WHERE r.kind = 'asn'),
    'ja4', (SELECT coalesce(jsonb_agg(r.j ORDER BY r.rank), '[]'::jsonb) FROM rows r WHERE r.kind = 'ja4')
  ) INTO result;

  RETURN result;
END $$;

REVOKE ALL ON FUNCTION public.site_bot_fingerprints(date, date) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.site_bot_fingerprints(date, date) TO service_role;

-- What the edge store must change, for the sync function: keys to put (open,
-- unexpired blocks the store has not got) and keys to delete (blocks that ended
-- and are still in the store, unless another open block holds the same key).
CREATE FUNCTION public.edge_blocks_pending()
RETURNS jsonb
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  WITH b AS (
    SELECT e.*,
           (CASE e.kind WHEN 'asn' THEN 'a:' ELSE 'j:' END) || e.value AS key,
           (e.removed_at IS NULL AND e.expires_at > now()) AS open
    FROM public.edge_blocks e
  )
  SELECT jsonb_build_object(
    'puts', (SELECT coalesce(jsonb_agg(jsonb_build_object(
                      'id', b.id, 'key', b.key, 'expires', floor(extract(epoch FROM b.expires_at))::bigint)
                    ORDER BY b.id), '[]'::jsonb)
               FROM b WHERE b.open AND b.edge_put_at IS NULL),
    'deletes', (SELECT coalesce(jsonb_agg(jsonb_build_object('key', d.key, 'ids', d.ids) ORDER BY d.key), '[]'::jsonb)
                  FROM (SELECT b.key, jsonb_agg(b.id ORDER BY b.id) AS ids
                          FROM b
                         WHERE NOT b.open AND b.edge_put_at IS NOT NULL AND b.edge_removed_at IS NULL
                           AND NOT EXISTS (SELECT 1 FROM b o WHERE o.open AND o.key = b.key)
                         GROUP BY b.key) d)
  )
$$;

REVOKE ALL ON FUNCTION public.edge_blocks_pending() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.edge_blocks_pending() TO service_role;

-- The sync function's report: these puts and deletes reached the store. A put
-- also settles any ended block of the same key the store still held (the put
-- overwrote it). Returns how many rows changed.
CREATE FUNCTION public.edge_blocks_ack(p_put_ids bigint[], p_delete_ids bigint[])
RETURNS integer
LANGUAGE plpgsql SECURITY DEFINER SET search_path = '' AS $$
DECLARE
  n integer := 0;
  m integer;
BEGIN
  UPDATE public.edge_blocks SET edge_put_at = now()
   WHERE id = ANY (coalesce(p_put_ids, '{}')) AND edge_put_at IS NULL;
  GET DIAGNOSTICS m = ROW_COUNT; n := n + m;

  UPDATE public.edge_blocks o SET edge_removed_at = now()
   WHERE o.edge_put_at IS NOT NULL AND o.edge_removed_at IS NULL
     AND NOT (o.removed_at IS NULL AND o.expires_at > now())
     AND (o.id = ANY (coalesce(p_delete_ids, '{}'))
          OR EXISTS (SELECT 1 FROM public.edge_blocks p
                      WHERE p.id = ANY (coalesce(p_put_ids, '{}'))
                        AND p.kind = o.kind AND p.value = o.value AND p.id <> o.id));
  GET DIAGNOSTICS m = ROW_COUNT; n := n + m;
  RETURN n;
END $$;

REVOKE ALL ON FUNCTION public.edge_blocks_ack(bigint[], bigint[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.edge_blocks_ack(bigint[], bigint[]) TO service_role;
