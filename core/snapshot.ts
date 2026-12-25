import { catalog, migrate } from "./db.ts";
import { businessModules } from "./modules.ts";
await migrate();
const data = await catalog();
process.stdout.write(
  process.argv.includes("--data")
    ? JSON.stringify(data)
    : businessModules(data),
  () => process.exit(0),
);
