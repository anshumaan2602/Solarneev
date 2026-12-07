import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { en } from "@/content/en";
import { hi } from "@/content/hi";
import { presenceText, rooftopsProof, statNumbers } from "./stats";

const allSet = { panelsInstalled: 1000, rooftops: 150, capacityKw: 550, subsidySecuredLakh: 100, cities: 12, statesServed: 3 };
const stats = (patch: Partial<typeof site.stats>) => {
  const sn = statNumbers({ ...allSet, ...patch });
  if (!sn) throw new Error("expected every figure to be set");
  return sn;
};

describe("statNumbers", () => {
  it("shows nothing until every figure is set", () => {
    expect(statNumbers({ panelsInstalled: null, rooftops: null, capacityKw: null, subsidySecuredLakh: null, cities: null, statesServed: null })).toBeNull();
    expect(statNumbers({ ...allSet, cities: null })).toBeNull();
    expect(stats({ rooftops: 162 }).roofs).toEqual({ v: 162, dec: 0 });
  });
  it("switches to MW from 1,000 kW and to crore from 100 lakh", () => {
    expect(stats({ capacityKw: 550 }).cap).toEqual({ v: 550, dec: 0, mw: false });
    expect(stats({ capacityKw: 1250 }).cap).toEqual({ v: 1.3, dec: 1, mw: true });
    expect(stats({ subsidySecuredLakh: 100 }).sub).toEqual({ v: 1, dec: 0, cr: true });
    expect(stats({ subsidySecuredLakh: 250 }).sub).toEqual({ v: 2.5, dec: 1, cr: true });
    expect(stats({ subsidySecuredLakh: 85 }).sub).toEqual({ v: 85, dec: 0, cr: false });
  });
  it("words the presence line for one city and one state", () => {
    expect(presenceText(stats({}), en)).toBe("Based in Meerut, we serve 12 cities across 3 states.");
    expect(presenceText(stats({ cities: 1, statesServed: 1 }), en)).toBe("Based in Meerut, we serve 1 city in our state.");
  });
});

describe("rooftopsProof", () => {
  it("shows the rooftops line only once that figure is set", () => {
    expect(rooftopsProof(null, en)).toBeNull();
    expect(rooftopsProof(1162, en)).toBe("1,162+ rooftops solarised");
    expect(rooftopsProof(162, hi)).toBe("162+ छतों पर सोलर");
  });
});
