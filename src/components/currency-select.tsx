"use client";

import { useEffect, useMemo, useState } from "react";
import { CURRENCY_CODES, POPULAR_CURRENCIES, currencyName, setCurrency, useCurrency } from "@/lib/currency";

/** Every ISO 4217 currency, the common ones first. The choice applies to every calculator and is remembered. */
export function CurrencySelect() {
  const code = useCurrency();
  // Currency names come from the browser's Intl data, which can differ from the server's, so they are
  // added after the first render; the static HTML lists the codes alone.
  const [showNames, setShowNames] = useState(false);
  useEffect(() => setShowNames(true), []);
  const options = useMemo(() => {
    const named = (CURRENCY_CODES as readonly string[]).map((c) => ({ code: c, name: showNames ? currencyName(c) : c }));
    const popular = POPULAR_CURRENCIES.map((c) => named.find((n) => n.code === c)!).filter(Boolean);
    const rest = named.filter((n) => !POPULAR_CURRENCIES.includes(n.code)).sort((a, b) => a.name.localeCompare(b.name));
    return { popular, rest };
  }, [showNames]);

  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
      <label htmlFor="dw-currency" className="text-sm font-medium text-slate-700 dark:text-slate-300">
        Currency
      </label>
      <select
        id="dw-currency"
        value={code}
        onChange={(e) => setCurrency(e.target.value)}
        className="min-h-11 max-w-full flex-1 rounded-lg border border-border bg-transparent px-3 text-sm text-slate-900 dark:text-slate-50 sm:flex-none"
      >
        <optgroup label="Common">
          {options.popular.map((o) => (
            <option key={o.code} value={o.code}>
              {showNames ? `${o.code} — ${o.name}` : o.code}
            </option>
          ))}
        </optgroup>
        <optgroup label="All currencies">
          {options.rest.map((o) => (
            <option key={o.code} value={o.code}>
              {showNames ? `${o.code} — ${o.name}` : o.code}
            </option>
          ))}
        </optgroup>
      </select>
      <span className="text-xs text-slate-500">Enter your electricity price in this currency. All calculators use it.</span>
    </div>
  );
}
