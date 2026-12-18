import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculator-layout";
import { ApplianceCostCalculator } from "@/components/calculators/appliance-cost";
import { getAppliance } from "@/lib/appliance-calculators";
import { calculatorNotes } from "@/lib/calculator-notes";
import { pageMetadata } from "@/lib/seo";

const a = getAppliance("electric-kettle");

export const metadata: Metadata = pageMetadata({ title: a.title, description: a.description, path: "/calculators/electric-kettle" });

export default function Page() {
  return (
    <CalculatorLayout notes={calculatorNotes["electric-kettle"]} title={a.title} description={a.description} formula="Cost = (Watts / 1000) × Hours per day × Price per kWh" example={a.example}>
      <ApplianceCostCalculator slug="electric-kettle" />
    </CalculatorLayout>
  );
}
