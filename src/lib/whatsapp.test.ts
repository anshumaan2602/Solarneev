import { describe, expect, it } from "vitest";
import { site } from "@/config/site";
import { en } from "@/content/en";
import { hi } from "@/content/hi";
import { whatsAppHref } from "./whatsapp";

describe("whatsAppHref", () => {
  it("opens a chat with the number's digits, country code first", () => {
    expect(whatsAppHref("+91 97624 66682", "Hi")).toBe("https://wa.me/919762466682?text=Hi");
    expect(whatsAppHref(site.whatsapp.tel, "")).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=$/);
  });
  it("types the page's message into the chat, in English or Hindi", () => {
    for (const c of [en, hi]) {
      const url = new URL(whatsAppHref(site.whatsapp.tel, c.quick.message));
      expect(url.searchParams.get("text")).toBe(c.quick.message);
    }
  });
});
