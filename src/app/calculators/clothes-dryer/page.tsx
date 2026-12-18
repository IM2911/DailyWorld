import type { Metadata } from "next";
import { CalculatorLayout } from "@/components/calculator-layout";
import { ApplianceCostCalculator } from "@/components/calculators/appliance-cost";
import { getAppliance } from "@/lib/appliance-calculators";
import { calculatorNotes } from "@/lib/calculator-notes";
import { pageMetadata } from "@/lib/seo";

const a = getAppliance("clothes-dryer");

export const metadata: Metadata = pageMetadata({ title: a.title, description: a.description, path: "/calculators/clothes-dryer" });

export default function Page() {
  return (
    <CalculatorLayout notes={calculatorNotes["clothes-dryer"]} title={a.title} description={a.description} formula="Cost = (Watts / 1000) × Hours per day × Price per kWh" example={a.example}>
      <ApplianceCostCalculator slug="clothes-dryer" />
    </CalculatorLayout>
  );
}
