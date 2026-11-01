import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homePage = readFileSync(
  new URL("../src/app/page.tsx", import.meta.url),
  "utf8",
);
const footer = readFileSync(
  new URL("../src/components/portfolio/footer.tsx", import.meta.url),
  "utf8",
);
const routeHandler = new URL("../src/app/cv.pdf/route.ts", import.meta.url);
const publicPdf = new URL("../public/cv.pdf", import.meta.url);

describe("static CV download", () => {
  it("links directly to the public PDF without a dynamic route handler", () => {
    expect(homePage).toContain('href="/cv.pdf"');
    expect(footer).toContain('href="/cv.pdf"');
    expect(existsSync(routeHandler)).toBe(false);
  });

  it("only accepts an actual PDF when the public asset is supplied", () => {
    if (!existsSync(publicPdf)) {
      return;
    }

    expect(readFileSync(publicPdf).subarray(0, 5).toString("ascii")).toBe(
      "%PDF-",
    );
  });
});
