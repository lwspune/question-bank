import { EDGE_BLOCKS_KVS_ID, VIEWER_REQUEST_CODE, VIEWER_REQUEST_IMPORT } from "../../scripts/aws/prod-template.mjs";

/**
 * The viewer-request CloudFront function's real code, runnable in Node. CloudFront's
 * `import cf from 'cloudfront'` becomes a parameter, so a test hands in its own store.
 */
const source = (kvsId: string) => VIEWER_REQUEST_CODE.replace(VIEWER_REQUEST_IMPORT, "").split(EDGE_BLOCKS_KVS_ID).join(kvsId);

type Cf = { kvs: (id: string) => { get: (key: string) => Promise<string> } };

/** The synchronous part (everything but the store lookup): route(event, edgeHit). */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function viewerRoute(): (event: any, edgeHit?: boolean) => any {
  const route = new Function("cf", `${source("test-store")}; return route;`)(undefined);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (event: any, edgeHit = false) => route(event, edgeHit);
}

/** The whole async handler, reading the given store. */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function viewerHandler(cf: Cf, kvsId = "test-store"): (event: any) => Promise<any> {
  return new Function("cf", `${source(kvsId)}; return handler;`)(cf);
}
