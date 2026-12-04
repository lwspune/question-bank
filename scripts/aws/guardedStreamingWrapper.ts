// OpenNext's own streaming wrapper with the origin guard in front of the request handler
// (scripts/aws/originGuard.ts). Named in open-next.aws.prod.config.ts; the lab keeps the plain one.
import streaming from "@opennextjs/aws/overrides/wrappers/aws-lambda-streaming.js";
import { guardHandler } from "./originGuard";

type Wrapper = typeof streaming;

const guarded: Wrapper = {
  ...streaming,
  name: "pyqvault-guarded-streaming",
  wrapper: ((handler: Parameters<Wrapper["wrapper"]>[0], converter: Parameters<Wrapper["wrapper"]>[1]) =>
    streaming.wrapper(guardHandler(handler as never) as never, converter)) as Wrapper["wrapper"],
};

export default guarded;
