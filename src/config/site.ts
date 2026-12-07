// Business facts and the numbers behind the page. Edit these, then rebuild.

import type { Lang } from "@/content";

export interface SiteConfig {
  /** Production address, used for canonical and language links. */
  url: string;
  phones: { display: string; tel: string }[];
  email: string;
  /**
   * Web3Forms access keys, one per page language. The call-back and farm-pump forms send with the
   * key for the language the visitor is looking at, and Web3Forms emails the details to that key's
   * inbox (set in the Web3Forms dashboard). They are public by design, so they are safe in the
   * page. NEXT_PUBLIC_WEB3FORMS_KEY, if set when building, is used for both languages instead.
   */
  web3formsKeys: Record<Lang, string>;
  website: { display: string; href: string };
  address: string;
  mapsUrl: string;
  subsidyPortal: { display: string; href: string };
  copyrightYear: number;
  /**
   * "Our work so far". Leave a figure as null until you have the real one: the page then shows
   * the design's sample figure and labels the numbers as samples while any figure is unset.
   */
  stats: {
    panelsInstalled: number | null;
    rooftops: number | null;
    capacityKw: number | null;
    subsidySecuredLakh: number | null;
    cities: number | null;
    statesServed: number | null;
  };
  /** Price per kW for society and business systems (homes use the price list in src/lib/calc/data.ts). */
  prices: {
    societyPricePerKw: number;
    businessPricePerKw: number;
  };
}

export const site: SiteConfig = {
  url: "https://www.solarneev.com",
  phones: [
    { display: "+91 99973 79346", tel: "+919997379346" },
    { display: "+91 99976 07347", tel: "+919997607347" },
  ],
  email: "solarneev.25@gmail.com",
  web3formsKeys: {
    en: "7eeb3f8e-9cff-4b6c-9d94-8fb9a18ce9e0", // English page: solarneev.com
    hi: "190f95f7-d3c4-4eda-9153-74ec828ff050", // Hindi page: solarneev.com/hi/
  },
  website: { display: "www.solarneev.com", href: "https://www.solarneev.com" },
  address: "J-12, Pallavpuram Phase 1, Meerut, Uttar Pradesh 250110",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=J-12+Pallavpuram+Phase+1+Meerut+250110",
  subsidyPortal: { display: "pmsuryaghar.gov.in", href: "https://pmsuryaghar.gov.in" },
  copyrightYear: 2026,
  stats: {
    panelsInstalled: null, // e.g. 1000
    rooftops: null, // e.g. 150
    capacityKw: null, // e.g. 550 (shown as MW from 1,000 kW)
    subsidySecuredLakh: null, // e.g. 100 (shown as crore from 100 lakh)
    cities: null, // e.g. 12
    statesServed: null, // e.g. 3
  },
  prices: {
    societyPricePerKw: 48000,
    businessPricePerKw: 40000,
  },
};
