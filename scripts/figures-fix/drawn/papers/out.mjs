import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
process.env.KIT_OUT = dirname(fileURLToPath(import.meta.url));
