import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculator-layout";
import { EvChargingCalculator } from "@/components/calculators/ev-charging";
import { calculatorNotes } from "@/lib/calculator-notes";
import { pageMetadata } from "@/lib/seo";

const title = "EV Charging Cost Calculator";
const description = "Work out how much it costs to charge an electric car at home: per charge, per full battery and per 100 miles or 100 km, from your battery size and electricity price.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/calculators/ev-charging" });

export default function Page() {
  return (
    <CalculatorLayout
      notes={calculatorNotes["ev-charging"]}
      title={title}
      description={description}
      formula="Cost = Battery kWh × (To% − From%) ÷ Charging efficiency × Price per kWh"
      example="Charging a 60 kWh battery from 20% to 80% at 90% efficiency and $0.15/kWh costs $6.00."
    >
      <EvChargingCalculator />
    </CalculatorLayout>
  );
}
