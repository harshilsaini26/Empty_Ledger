import { expect, it } from "vitest";
import config from "../next.config";

it("sends the old common-size URLs to profitability", async () => {
  const r = await config.redirects!();
  for (const tail of ["", "/work", "/prove"]) {
    expect(r).toContainEqual(expect.objectContaining({ source: `/learn/common-size${tail}`, destination: `/learn/profitability${tail}`, permanent: true }));
  }
});
