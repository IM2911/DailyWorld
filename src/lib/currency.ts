"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * The visitor's currency for every calculator. Chosen once in the currency
 * selector, kept in localStorage ("dw-currency") and shared by all pages.
 * The static HTML is rendered in US dollars; the browser switches to the
 * saved or detected currency right after it loads.
 */

/** Active ISO 4217 currency codes. */
export const CURRENCY_CODES = [
  "AED", "AFN", "ALL", "AMD", "ANG", "AOA", "ARS", "AUD", "AWG", "AZN", "BAM", "BBD", "BDT", "BGN", "BHD", "BIF", "BMD", "BND", "BOB", "BRL",
  "BSD", "BTN", "BWP", "BYN", "BZD", "CAD", "CDF", "CHF", "CLP", "CNY", "COP", "CRC", "CUP", "CVE", "CZK", "DJF", "DKK", "DOP", "DZD", "EGP",
  "ERN", "ETB", "EUR", "FJD", "FKP", "GBP", "GEL", "GHS", "GIP", "GMD", "GNF", "GTQ", "GYD", "HKD", "HNL", "HTG", "HUF", "IDR", "ILS", "INR",
  "IQD", "IRR", "ISK", "JMD", "JOD", "JPY", "KES", "KGS", "KHR", "KMF", "KPW", "KRW", "KWD", "KYD", "KZT", "LAK", "LBP", "LKR", "LRD", "LSL",
  "LYD", "MAD", "MDL", "MGA", "MKD", "MMK", "MNT", "MOP", "MRU", "MUR", "MVR", "MWK", "MXN", "MYR", "MZN", "NAD", "NGN", "NIO", "NOK", "NPR",
  "NZD", "OMR", "PAB", "PEN", "PGK", "PHP", "PKR", "PLN", "PYG", "QAR", "RON", "RSD", "RUB", "RWF", "SAR", "SBD", "SCR", "SDG", "SEK", "SGD",
  "SHP", "SLE", "SOS", "SRD", "SSP", "STN", "SVC", "SYP", "SZL", "THB", "TJS", "TMT", "TND", "TOP", "TRY", "TTD", "TWD", "TZS", "UAH", "UGX",
  "USD", "UYU", "UZS", "VES", "VND", "VUV", "WST", "XAF", "XCD", "XOF", "XPF", "YER", "ZAR", "ZMW", "ZWG",
] as const;

/** Shown first in the selector. */
export const POPULAR_CURRENCIES = ["USD", "EUR", "GBP", "MXN", "ARS", "UYU", "CLP", "COP", "PEN", "BRL", "CAD", "AUD", "INR", "JPY", "CHF"];

/** Region (from the browser's language, e.g. es-UY) to currency, for a sensible first guess. */
const REGION_CURRENCY: Record<string, string> = {
  US: "USD", GB: "GBP", IE: "EUR", ES: "EUR", FR: "EUR", DE: "EUR", IT: "EUR", PT: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", FI: "EUR", GR: "EUR",
  LU: "EUR", SK: "EUR", SI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", MT: "EUR", CY: "EUR", HR: "EUR", MX: "MXN", AR: "ARS", UY: "UYU", CL: "CLP",
  CO: "COP", PE: "PEN", BO: "BOB", PY: "PYG", VE: "VES", EC: "USD", SV: "USD", PA: "PAB", CR: "CRC", GT: "GTQ", HN: "HNL", NI: "NIO", DO: "DOP",
  CU: "CUP", PR: "USD", BR: "BRL", CA: "CAD", AU: "AUD", NZ: "NZD", IN: "INR", JP: "JPY", CN: "CNY", KR: "KRW", CH: "CHF", SE: "SEK", NO: "NOK",
  DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", BG: "BGN", TR: "TRY", ZA: "ZAR", NG: "NGN", KE: "KES", EG: "EGP", MA: "MAD", SA: "SAR",
  AE: "AED", IL: "ILS", PH: "PHP", ID: "IDR", MY: "MYR", SG: "SGD", TH: "THB", VN: "VND", PK: "PKR", BD: "BDT", UA: "UAH", RU: "RUB",
};

const KEY = "dw-currency";
const SERVER = "USD|en-US";
const listeners = new Set<() => void>();
let snapshot: string | null = null;

function isCode(v: string | null | undefined): v is string {
  return !!v && (CURRENCY_CODES as readonly string[]).includes(v);
}

function detect(): string {
  try {
    const saved = window.localStorage.getItem(KEY);
    if (isCode(saved)) return saved;
  } catch {
    /* storage blocked */
  }
  const langs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const l of langs) {
    const region = l.split("-")[1]?.toUpperCase();
    if (region && REGION_CURRENCY[region]) return REGION_CURRENCY[region];
  }
  // A language with no region that is only spoken in one currency area (ca, eu, gl, ja…).
  const lang = (langs[0] || "").split("-")[0].toLowerCase();
  const byLang: Record<string, string> = { ca: "EUR", eu: "EUR", gl: "EUR", it: "EUR", fi: "EUR", et: "EUR", lv: "EUR", lt: "EUR", sk: "EUR", sl: "EUR", el: "EUR", mt: "EUR", ja: "JPY", ko: "KRW", pl: "PLN", cs: "CZK", hu: "HUF", ro: "RON", bg: "BGN", tr: "TRY", uk: "UAH", sv: "SEK", da: "DKK", he: "ILS", th: "THB", vi: "VND", id: "IDR" };
  return byLang[lang] || "USD";
}

function read(): string {
  if (snapshot === null) snapshot = `${detect()}|${navigator.language || "en-US"}`;
  return snapshot;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      snapshot = null;
      cb();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function setCurrency(code: string) {
  if (!isCode(code)) return;
  try {
    window.localStorage.setItem(KEY, code);
  } catch {
    /* the choice lasts for this page only */
  }
  snapshot = `${code}|${navigator.language || "en-US"}`;
  listeners.forEach((l) => l());
}

function useSnapshot(): [string, string] {
  const s = useSyncExternalStore(subscribe, read, () => SERVER);
  const [code, locale] = s.split("|");
  return [code, locale];
}

export function useCurrency(): string {
  return useSnapshot()[0];
}

/** Digits a currency normally shows (2 for most, 0 for JPY, CLP, PYG…, 3 for KWD…). */
export function currencyDigits(code: string): number {
  try {
    return new Intl.NumberFormat("en", { style: "currency", currency: code }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}

export function formatMoney(value: number, code: string, locale = "en-US", decimals?: number): string {
  if (!Number.isFinite(value)) return "–";
  const d = Math.max(decimals ?? 0, currencyDigits(code));
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency: code, minimumFractionDigits: d, maximumFractionDigits: d }).format(value);
  } catch {
    return `${value.toFixed(d)} ${code}`;
  }
}

/**
 * A formatter in the visitor's currency. Same signature as formatCurrency in
 * lib/calculations.ts; the currency argument is ignored in favour of the
 * selected one, and decimals only ever add precision.
 */
export function useMoney() {
  const [code, locale] = useSnapshot();
  return useCallback(
    (value: number, _currency?: string, decimals?: number) => formatMoney(value, code, locale, decimals && decimals > 2 ? decimals : undefined),
    [code, locale],
  );
}

/** The short symbol for the selected currency in the visitor's locale ("$", "€", "$U", "ARS"…). */
export function useCurrencySymbol(): string {
  const [code, locale] = useSnapshot();
  return currencySymbol(code, locale);
}

export function currencySymbol(code: string, locale = "en-US"): string {
  try {
    const part = new Intl.NumberFormat(locale, { style: "currency", currency: code, currencyDisplay: "narrowSymbol" })
      .formatToParts(1)
      .find((p) => p.type === "currency");
    const sym = part?.value || code;
    // Many currencies share "$" or similar; for those, the code is clearer in a unit label.
    if (code !== "USD" && /^[$£¥₩kr]+$/.test(sym)) return code;
    return sym;
  } catch {
    return code;
  }
}

export function currencyName(code: string, locale = "en"): string {
  try {
    return new Intl.DisplayNames([locale], { type: "currency" }).of(code) || code;
  } catch {
    return code;
  }
}
