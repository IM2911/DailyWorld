import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculator-layout";
import { PhoneChargingCalculator } from "@/components/calculators/phone-charging";
import { calculatorNotes } from "@/lib/calculator-notes";
import { pageMetadata } from "@/lib/seo";

const title = "Phone Charging Cost Calculator";
const description = "How much does it cost to charge a phone? Find the cost per charge, per month and per year from your battery size and electricity price.";

export const metadata: Metadata = pageMetadata({ title, description, path: "/calculators/phone-charging" });

export default function Page() {
  return (
    <CalculatorLayout
      notes={calculatorNotes["phone-charging"]}
      title={title}
      description={description}
      formula="Cost per charge = mAh × Volts ÷ 1000 ÷ Efficiency ÷ 1000 × Price per kWh"
      example="A 4,500 mAh, 3.85 V battery charged once a day at 80% efficiency and $0.15/kWh costs about $1.19 a year."
    >
      <PhoneChargingCalculator />
    </CalculatorLayout>
  );
}
