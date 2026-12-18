"use client";

import { useState } from "react";
import { CalculatorInput } from "../calculator-input";
import { ElectricityPriceInput } from "../price-input";
import { ResultCard, ResultRow } from "../result-row";
import { formatCurrency } from "@/lib/calculations";
import { getAppliance } from "@/lib/appliance-calculators";

/** Cost = kW × hours per day × price, for the appliances in lib/appliance-calculators.ts. */
export function ApplianceCostCalculator({ slug }: { slug: string }) {
  const a = getAppliance(slug);
  const [watts, setWatts] = useState(String(a.defaultWatts));
  const [time, setTime] = useState(String(a.defaultTime));
  const [price, setPrice] = useState("0.15");
  const [priceError, setPriceError] = useState<string | undefined>();

  const handlePrice = (raw: string) => {
    setPrice(raw);
    const n = parseFloat(raw);
    setPriceError(isNaN(n) || n < 0 || n > 1 ? "Enter a valid price (e.g. 0.15)" : undefined);
  };

  const w = parseFloat(watts);
  const t = parseFloat(time);
  const p = parseFloat(price);
  const hours = a.timeUnit === "minutes" ? t / 60 : t;
  const valid = !isNaN(w) && w > 0 && !isNaN(t) && t >= 0 && (a.timeUnit === "hours" ? t <= 24 : t <= 1440) && !isNaN(p) && p > 0 && !priceError;
  const kwhDay = valid ? (w / 1000) * hours : 0;
  const daily = kwhDay * p;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <CalculatorInput label={`${a.appliance[0].toUpperCase()}${a.appliance.slice(1)} power`} value={watts} onChange={setWatts} unit="Watts" helper={a.wattsHelper} />
        <CalculatorInput label={a.timeUnit === "minutes" ? "Minutes per day" : "Hours per day"} value={time} onChange={setTime} unit={a.timeUnit} helper={a.timeHelper} />
        <ElectricityPriceInput value={price} onChange={handlePrice} error={priceError} />
      </div>
      <div>
        <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-50">Running cost</h3>
        {valid ? (
          <div className="space-y-3">
            <ResultCard title="Monthly cost" value={formatCurrency(daily * 30)} note="30-day estimate" />
            <div className="rounded-lg border border-border p-4 space-y-0">
              <ResultRow label="Cost per hour of use" value={formatCurrency((w / 1000) * p)} />
              <ResultRow label="Cost per day" value={formatCurrency(daily)} highlight />
              <ResultRow label="Energy per day" value={`${kwhDay.toFixed(2)} kWh`} />
              <ResultRow label="Annual cost" value={formatCurrency(daily * 365)} />
            </div>
          </div>
        ) : (
          <p className="text-slate-500 text-sm">Enter valid values to see results.</p>
        )}
      </div>
    </div>
  );
}
