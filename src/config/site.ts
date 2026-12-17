// Business facts and the numbers behind the page. Edit these, then rebuild.

import type { Lang } from "@/content";

export interface SiteConfig {
  /** Production address, used for canonical and language links. */
  url: string;
  /**
   * The first number is the main one: the header, the call button in the bottom-right corner and
   * the forms' "please call us" message use it. The contact section and footer list them all.
   */
  phones: { display: string; tel: string }[];
  /** The number the WhatsApp button in the bottom-right corner opens a chat with. */
  whatsapp: { display: string; tel: string };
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
  /** The Google rating and number of reviews in the badge above the reviews. Null hides the badge. */
  googleRating: { stars: number; reviews: number } | null;
  /**
   * "Our work so far". Leave a figure as null until you have the real one. The section stays
   * hidden until all six are set, and the "rooftops solarised" line at the top of the page until
   * `rooftops` is.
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
    { display: "+91 97624 66682", tel: "+919762466682" },
    { display: "+91 97624 66681", tel: "+919762466681" },
  ],
  whatsapp: { display: "+91 97624 66682", tel: "+919762466682" },
  email: "solarneev.25@gmail.com",
  web3formsKeys: {
    en: "7eeb3f8e-9cff-4b6c-9d94-8fb9a18ce9e0", // English page: solarneev.com
    hi: "190f95f7-d3c4-4eda-9153-74ec828ff050", // Hindi page: solarneev.com/hi/
  },
  website: { display: "www.solarneev.com", href: "https://www.solarneev.com" },
  address: "J-12, Pallavpuram Phase 1, Meerut, Uttar Pradesh 250110",
  mapsUrl: "https://maps.app.goo.gl/dwewZV1ku3DpiK5y9",
  subsidyPortal: { display: "pmsuryaghar.gov.in", href: "https://pmsuryaghar.gov.in" },
  copyrightYear: 2026,
  googleRating: null, // e.g. { stars: 4.8, reviews: 37 }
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
