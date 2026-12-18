"use client";

import { useState } from "react";
import { CalculatorInput } from "../calculator-input";
import { ElectricityPriceInput } from "../price-input";
import { ResultCard, ResultRow } from "../result-row";
import { formatCurrency } from "@/lib/calculations";

/** Battery energy (Wh) = mAh × volts ÷ 1000; energy from the wall = Wh ÷ efficiency. */
export function PhoneChargingCalculator() {
  const [mah, setMah] = useState("4500");
  const [volts, setVolts] = useState("3.85");
  const [eff, setEff] = useState("80");
  const [charges, setCharges] = useState("1");
  const [price, setPrice] = useState("0.15");
  const [priceError, setPriceError] = useState<string | undefined>();

  const handlePrice = (raw: string) => {
    setPrice(raw);
    const n = parseFloat(raw);
    setPriceError(isNaN(n) || n < 0 || n > 1 ? "Enter a valid price (e.g. 0.15)" : undefined);
  };

  const c = parseFloat(mah), v = parseFloat(volts), e = parseFloat(eff) / 100, n = parseFloat(charges), p = parseFloat(price);
  const valid = c > 0 && v > 0 && e > 0.3 && e <= 1 && n >= 0 && p > 0 && !priceError;
  const wallKwh = valid ? (c * v) / 1000 / e / 1000 : 0;
  const yearly = wallKwh * n * 365 * p;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div>
        <CalculatorInput label="Battery capacity" value={mah} onChange={setMah} unit="mAh" helper="In the phone's specifications. Many phones have 3,000–5,500 mAh." />
        <CalculatorInput label="Battery voltage" value={volts} onChange={setVolts} unit="V" helper="Lithium-ion phone batteries are usually rated about 3.7–3.9 V." />
        <CalculatorInput label="Charging efficiency" value={eff} onChange={setEff} unit="%" helper="Chargers and batteries lose some energy as heat; wireless charging loses more." />
        <CalculatorInput label="Full charges per day" value={charges} onChange={setCharges} unit="charges" />
        <ElectricityPriceInput value={price} onChange={handlePrice} error={priceError} />
      </div>
      <div>
        <h3 className="font-semibold mb-3 text-slate-900 dark:text-slate-50">Charging cost</h3>
        {valid ? (
          <div className="space-y-3">
            <ResultCard title="Cost per year" value={formatCurrency(yearly)} note={`${n} full ${n === 1 ? "charge" : "charges"} a day`} />
            <div className="rounded-lg border border-border p-4 space-y-0">
              <ResultRow label="Energy per full charge" value={`${(wallKwh * 1000).toFixed(1)} Wh`} />
              <ResultRow label="Cost per full charge" value={formatCurrency(wallKwh * p, "USD", 4)} />
              <ResultRow label="Cost per month" value={formatCurrency(yearly / 12)} highlight />
            </div>
          </div>
        ) : (
          <p className="text-slate-500 text-sm">Enter valid values to see results.</p>
        )}
      </div>
    </div>
  );
}
