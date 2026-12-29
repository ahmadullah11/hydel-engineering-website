import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/** True when a file exists in /public. Runs at build time, on statically rendered pages. */
export function publicFileExists(publicPath: string) {
  return existsSync(path.join(/* turbopackIgnore: true */ process.cwd(), "public", publicPath));
}
