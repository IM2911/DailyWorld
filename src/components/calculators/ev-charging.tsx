"use client";

import { useState } from "react";
import { CalculatorInput } from "../calculator-input";
import { ElectricityPriceInput } from "../price-input";
import { ResultCard, ResultRow } from "../result-row";
import { formatCurrency } from "@/lib/calculations";

/**
 * Energy from the grid = battery kWh × (to% − from%) ÷ charging efficiency.
 * Cost per 100 miles = 100 ÷ (miles per kWh) ÷ efficiency × price.
 */
export function EvChargingCalculator() {
  const [battery, setBattery] = useState("60");
  const [from, setFrom] = useState("20");
  const [to, setTo] = useState("80");
  const [eff, setEff] = useState("90");
  const [miPerKwh, setMiPerKwh] = useState("3.5");
  const [price, setPrice] = useState("0.15");
  const [priceError, setPriceError] = useState<string | undefined>();

  const handlePrice = (raw: string) => {
    setPrice(raw);
    const n = parseFloat(raw);
    setPriceError(isNaN(n) || n < 0 || n > 1 ? "Enter a valid price (e.g. 0.15)" : undefined);
  };

  const b = parseFloat(battery), f = parseFloat(from), t = parseFloat(to), e = parseFloat(eff) / 100, m = parseFloat(miPerKwh), p = parseFloat(price);
  const valid = b > 0 && f >= 0 && t <= 100 && t > f && e > 0.3 && e <= 1 && m > 0 && p > 0 && !priceError;
  const gridKwh = valid ? (b * (t - f)) / 100 / e : 0;
  const per100mi = valid ? (100 / m / e) * p : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <CalculatorInput label="Battery size" value={battery} onChange={setBattery} unit="kWh" helper="Usable capacity, from the car's specifications. Many cars have 40–100 kWh." />
        <CalculatorInput label="Charge from" value={from} onChange={setFrom} unit="%" />
        <CalculatorInput label="Charge to" value={to} onChange={setTo} unit="%" helper="Many drivers charge to 80% for daily use." />
        <CalculatorInput label="Charging efficiency" value={eff} onChange={setEff} unit="%" helper="Some energy is lost as heat while charging. 85–95% is a common range at home." />
        <CalculatorInput label="Car efficiency" value={miPerKwh} onChange={setMiPerKwh} unit="mi/kWh" helper="From the car's display or tests; often 3–4.5 mi/kWh. 1 mi/kWh = 1.61 km/kWh." />
        <ElectricityPriceInput value={price} onChange={handlePrice} error={priceError} />
      </div>
      <div>
        <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-50">Home charging cost</h3>
        {valid ? (
          <div className="space-y-3">
            <ResultCard title="Cost of this charge" value={formatCurrency(gridKwh * p)} note={`${f}% to ${t}%`} />
            <div className="rounded-lg border border-border p-4 space-y-0">
              <ResultRow label="Energy from the grid" value={`${gridKwh.toFixed(1)} kWh`} />
              <ResultRow label="Cost of a full 0–100% charge" value={formatCurrency((b / e) * p)} />
              <ResultRow label="Cost per 100 miles" value={formatCurrency(per100mi)} highlight />
              <ResultRow label="Cost per 100 km" value={formatCurrency(per100mi / 1.609344)} />
            </div>
          </div>
        ) : (
          <p className="text-slate-500 text-sm">Enter valid values to see results (charge to must be higher than charge from).</p>
        )}
      </div>
    </div>
  );
}
