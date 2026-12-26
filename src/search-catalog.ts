import { execFileSync } from "node:child_process";
import type { Catalog } from "../core/view.ts";

export function searchCatalog(): Catalog {
  return JSON.parse(
    execFileSync(process.execPath, ["snapshot.ts", "--data"], {
      cwd: "core",
      encoding: "utf8",
      maxBuffer: 16000000,
    }),
  );
}
