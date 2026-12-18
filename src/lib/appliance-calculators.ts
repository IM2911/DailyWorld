/**
 * Simple "power × time × price" calculators that share one component
 * (components/calculators/appliance-cost.tsx). Each entry is one page under
 * /calculators/<slug>. Typical power figures are ranges, stated as such.
 */
export interface ApplianceConfig {
  slug: string;
  /** H1 and list label. */
  title: string;
  label: string;
  description: string;
  appliance: string;
  defaultWatts: number;
  wattsHelper: string;
  /** Time per day, in the unit below. */
  defaultTime: number;
  timeUnit: "hours" | "minutes";
  timeHelper: string;
  example: string;
}

export const APPLIANCES: ApplianceConfig[] = [
  {
    slug: "air-fryer",
    title: "Air Fryer Electricity Cost Calculator",
    label: "Air Fryer Cost",
    description: "Work out how much it costs to run your air fryer per use, per month and per year, from its wattage, cooking time and your electricity price.",
    appliance: "air fryer",
    defaultWatts: 1500,
    wattsHelper: "Most air fryers are rated about 1,200–1,800 W. Check the label underneath.",
    defaultTime: 20,
    timeUnit: "minutes",
    timeHelper: "Cooking time per day. Air fryers cycle their heater, so real use is often a little lower.",
    example: "A 1,500 W air fryer used 20 minutes a day at $0.15/kWh costs about $0.08 a day.",
  },
  {
    slug: "microwave",
    title: "Microwave Electricity Cost Calculator",
    label: "Microwave Cost",
    description: "Find out what your microwave costs to run per day, month and year from its input power, minutes of use and your price per kWh.",
    appliance: "microwave",
    defaultWatts: 1200,
    wattsHelper: "Use the input power on the rating plate (often 1,000–1,500 W), not the cooking power (often 700–1,000 W).",
    defaultTime: 15,
    timeUnit: "minutes",
    timeHelper: "Total minutes the microwave runs per day.",
    example: "A microwave drawing 1,200 W for 15 minutes a day at $0.15/kWh costs about $0.05 a day.",
  },
  {
    slug: "clothes-dryer",
    title: "Clothes Dryer Electricity Cost Calculator",
    label: "Clothes Dryer Cost",
    description: "Estimate how much your electric tumble dryer costs per load, per month and per year from its power, drying time and your electricity rate.",
    appliance: "clothes dryer",
    defaultWatts: 3000,
    wattsHelper: "Electric vented and condenser dryers are often 2,000–5,000 W. Heat-pump dryers use much less, often under 1,000 W.",
    defaultTime: 1,
    timeUnit: "hours",
    timeHelper: "Average drying time per day. One load a day of about an hour is a common pattern.",
    example: "A 3,000 W dryer running 1 hour a day at $0.15/kWh costs $0.45 a day.",
  },
  {
    slug: "dehumidifier",
    title: "Dehumidifier Electricity Cost Calculator",
    label: "Dehumidifier Cost",
    description: "Calculate how much a dehumidifier costs to run per day, month and year based on its wattage, hours of use and your price per kWh.",
    appliance: "dehumidifier",
    defaultWatts: 400,
    wattsHelper: "Compressor dehumidifiers are often 200–700 W; small desiccant models 300–650 W.",
    defaultTime: 8,
    timeUnit: "hours",
    timeHelper: "Hours the compressor or heater actually runs. A humidistat switches it off when the room is dry enough.",
    example: "A 400 W dehumidifier running 8 hours a day at $0.15/kWh costs $0.48 a day.",
  },
  {
    slug: "electric-kettle",
    title: "Electric Kettle Cost Calculator",
    label: "Electric Kettle Cost",
    description: "See how much it costs to boil your kettle: per boil, per day, per month and per year, from its wattage and how long it runs.",
    appliance: "kettle",
    defaultWatts: 2200,
    wattsHelper: "Kettles in 230 V countries are usually 2,000–3,000 W; in 120 V countries about 1,000–1,500 W.",
    defaultTime: 10,
    timeUnit: "minutes",
    timeHelper: "Total boiling time per day. A full kettle takes a few minutes; boil only the water you need.",
    example: "A 2,200 W kettle running 10 minutes a day at $0.15/kWh costs about $0.06 a day.",
  },
  {
    slug: "ceiling-fan",
    title: "Ceiling Fan Electricity Cost Calculator",
    label: "Ceiling Fan Cost",
    description: "Work out what your ceiling fan costs to run per hour, per day, per month and per year from its wattage and hours of use.",
    appliance: "ceiling fan",
    defaultWatts: 60,
    wattsHelper: "Ceiling fans often use 15–90 W depending on size and speed; DC-motor fans sit at the low end.",
    defaultTime: 8,
    timeUnit: "hours",
    timeHelper: "Hours per day the fan is on.",
    example: "A 60 W ceiling fan running 8 hours a day at $0.15/kWh costs about $0.07 a day.",
  },
  {
    slug: "hair-dryer",
    title: "Hair Dryer Electricity Cost Calculator",
    label: "Hair Dryer Cost",
    description: "Find out how much your hair dryer costs to use per day, month and year from its wattage and minutes of use.",
    appliance: "hair dryer",
    defaultWatts: 1800,
    wattsHelper: "Most hair dryers are 1,000–2,200 W. The hot setting draws the most.",
    defaultTime: 10,
    timeUnit: "minutes",
    timeHelper: "Minutes of use per day.",
    example: "An 1,800 W hair dryer used 10 minutes a day at $0.15/kWh costs about $0.05 a day.",
  },
  {
    slug: "laptop",
    title: "Laptop Electricity Cost Calculator",
    label: "Laptop Cost",
    description: "Calculate how much it costs to run or charge a laptop per day, month and year from its power draw and hours of use.",
    appliance: "laptop",
    defaultWatts: 50,
    wattsHelper: "Thin laptops often draw 15–60 W; gaming laptops 100–250 W under load. The charger's rating is the maximum, not the average.",
    defaultTime: 8,
    timeUnit: "hours",
    timeHelper: "Hours per day the laptop is on or charging.",
    example: "A laptop drawing 50 W for 8 hours a day at $0.15/kWh costs $0.06 a day.",
  },
  {
    slug: "electric-blanket",
    title: "Electric Blanket Cost Calculator",
    label: "Electric Blanket Cost",
    description: "Estimate the running cost of an electric blanket or heated throw per night, month and year from its wattage and hours of use.",
    appliance: "electric blanket",
    defaultWatts: 100,
    wattsHelper: "Single blankets are often 50–100 W; double blankets and heated throws 100–200 W on high.",
    defaultTime: 2,
    timeUnit: "hours",
    timeHelper: "Hours per day it is switched on. Many people warm the bed for an hour and switch off.",
    example: "A 100 W electric blanket on for 2 hours a day at $0.15/kWh costs $0.03 a day.",
  },
];

export function getAppliance(slug: string): ApplianceConfig {
  const a = APPLIANCES.find((x) => x.slug === slug);
  if (!a) throw new Error(`unknown appliance calculator ${slug}`);
  return a;
}
