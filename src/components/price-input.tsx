"use client";

import { CalculatorInput } from "./calculator-input";
import { useCurrency, useCurrencySymbol } from "@/lib/currency";

interface ElectricityPriceInputProps {
  value: string;
  onChange: (v: string) => void;
  error?: string;
}

export function ElectricityPriceInput({ value, onChange, error }: ElectricityPriceInputProps) {
  const code = useCurrency();
  const symbol = useCurrencySymbol();
  return (
    <CalculatorInput
      label="Electricity price"
      value={value}
      onChange={onChange}
      unit={`${symbol}/kWh`}
      helper={code === "USD" ? "Your local rate from your utility bill. US average is about $0.15/kWh." : `Your rate per kWh in ${code}, from your electricity bill.`}
      error={error}
    />
  );
}
