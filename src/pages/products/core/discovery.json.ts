import { discoveryIndex } from "../../../../core/search-index.ts";
import { searchCatalog } from "../../../search-catalog.ts";

export function GET() {
  return Response.json(discoveryIndex(searchCatalog()), {
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" },
  });
}
