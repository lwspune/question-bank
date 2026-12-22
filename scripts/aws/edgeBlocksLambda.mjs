// The edge-blocks function's entry (pyqvault-prod-edge-blocks, migration 0366): the real
// CloudFront key-value store behind syncEdgeBlocks (edgeBlocksSync.mjs). Bundled by the deploy
// with esbuild (scripts/aws/prod-deploy.sh), never imported by the app: the server bundle is
// near Lambda's size limit and carries no AWS SDK. The store's API is signed with SigV4a, which
// the JavaScript signer below provides (no native CRT add-on).
import "@aws-sdk/signature-v4a";
import {
  CloudFrontKeyValueStoreClient,
  DescribeKeyValueStoreCommand,
  ListKeysCommand,
  UpdateKeysCommand,
} from "@aws-sdk/client-cloudfront-keyvaluestore";
import { routeClient, syncEdgeBlocks } from "./edgeBlocksSync.mjs";

const client = new CloudFrontKeyValueStoreClient({ region: "us-east-1" });

export const handler = async () => {
  const KvsARN = process.env.KVS_ARN;
  const store = {
    listKeys: async () => {
      const keys = [];
      let NextToken;
      do {
        const page = await client.send(new ListKeysCommand({ KvsARN, MaxResults: 50, NextToken }));
        for (const item of page.Items ?? []) keys.push(item.Key);
        NextToken = page.NextToken;
      } while (NextToken);
      return keys;
    },
    etag: async () => (await client.send(new DescribeKeyValueStoreCommand({ KvsARN }))).ETag,
    update: async ({ etag, puts, deletes }) =>
      (await client.send(new UpdateKeysCommand({ KvsARN, IfMatch: etag, Puts: puts, Deletes: deletes }))).ETag,
  };
  return syncEdgeBlocks({
    ...routeClient({ url: process.env.SYNC_URL, secret: process.env.CRON_SECRET }),
    store,
    log: (line) => console.log(line),
  });
};
