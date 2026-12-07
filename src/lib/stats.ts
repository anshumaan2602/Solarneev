// "Our work so far": the four headline numbers and the line about where SOLARNEEV works.

import type { Copy } from "@/content";
import type { SiteConfig } from "@/config/site";
import { fmt, fmtNum } from "./format";

type Figures = SiteConfig["stats"];

export interface StatNumber {
  /** Final value, in the unit it is shown in (kW or MW, lakh or crore). */
  v: number;
  /** Decimal places to show. */
  dec: number;
}

export interface StatNumbers {
  panels: StatNumber;
  roofs: StatNumber;
  cap: StatNumber & { mw: boolean };
  sub: StatNumber & { cr: boolean };
  cities: number;
  states: number;
}

/** A whole number, never below zero. */
const whole = (n: number) => Math.max(0, Math.round(n));

const allSet = (p: Figures): p is { [K in keyof Figures]: number } => Object.values(p).every((v) => v !== null);

/**
 * The section's numbers, or null while any figure in src/config/site.ts is unset. The section is
 * hidden until then, so no made-up figure is ever shown as SOLARNEEV's own.
 */
export function statNumbers(p: Figures): StatNumbers | null {
  if (!allSet(p)) return null;
  const capKw = whole(p.capacityKw);
  const subL = whole(p.subsidySecuredLakh);
  const decs = (v: number) => {
    const h = Math.round(v * 100);
    return h % 100 === 0 ? 0 : h % 10 === 0 ? 1 : 2;
  };
  // 1,000 kW and up shows as MW; 100 lakh and up shows as crore.
  const capMW = capKw >= 1000;
  const capV = capMW ? Math.round(capKw / 100) / 10 : capKw;
  const subCr = subL >= 100;
  const subV = subCr ? subL / 100 : subL;
  return {
    panels: { v: whole(p.panelsInstalled), dec: 0 },
    roofs: { v: whole(p.rooftops), dec: 0 },
    cap: { v: capV, dec: capMW ? decs(capV) : 0, mw: capMW },
    sub: { v: subV, dec: subCr ? decs(subV) : 0, cr: subCr },
    cities: Math.max(1, whole(p.cities)),
    states: Math.max(1, whole(p.statesServed)),
  };
}

/** Units and suffixes shown around each number, e.g. "₹" + "1" + " crore+". */
export function statAffixes(sn: StatNumbers, c: Copy) {
  return {
    panels: { pre: "", suf: "+" },
    roofs: { pre: "", suf: "+" },
    cap: { pre: "", suf: sn.cap.mw ? " MW" : " kW" },
    sub: { pre: "₹", suf: " " + (sn.sub.cr ? c.estimate.crore : c.estimate.lakh) + "+" },
  };
}

/** "Based in Meerut, we serve 12 cities across 3 states." */
export function presenceText(sn: StatNumbers, c: Copy): string {
  const cs = c.stats;
  return fmt(cs.pres, {
    c: sn.cities,
    cw: sn.cities === 1 ? cs.cw1 : cs.cwN,
    sp: sn.states === 1 ? cs.sp1 : fmt(cs.spN, { s: sn.states }),
  });
}

/** The hero's fourth proof point, "150+ rooftops solarised", or null until the rooftops figure is set. */
export function rooftopsProof(rooftops: Figures["rooftops"], c: Copy): string | null {
  return rooftops === null ? null : fmt(c.hero.proof4, { n: fmtNum(whole(rooftops)) });
}
