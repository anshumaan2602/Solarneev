import { describe, expect, it } from "vitest";
import { parseIndianMobile } from "@/lib/leads";
import { site } from "./site";

describe("site numbers", () => {
  it("shows and dials the same mobile number", () => {
    for (const p of [...site.phones, site.whatsapp]) {
      const dialled = parseIndianMobile(p.tel);
      expect(dialled, p.tel).not.toBeNull();
      expect(parseIndianMobile(p.display), p.display).toBe(dialled);
    }
  });
});
