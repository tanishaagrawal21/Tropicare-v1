  // Production lines; reused on the home and services pages.
// PLACEHOLDERS: sizes, spec values marked XX and process steps need confirming with the plant.
export const productionLines = [
  {
    id: "hot-fill",
    name: "Hot-fill chunk based juice line",
    short: "Hot-fill chunk based",
    summary:
      "Built for juices and drinks with or without chunks. Filling the drink hot keeps it shelf-stable after sealing.",
    goodFor: ["Real Fruit Pulp/Chunks", "Nata De Coco","Protein Water",  "Electrolyte and Vitamin Water", "RTD Iced and Herbal Tea"],
    icon: "heat",
    look: { liquid: "#b6d65a", chunk: "#98bb3f", chunks: true },
    sizes: [250, 330, 500, 750],
    customMinMl: 160, // smallest and largest pack we can customize to
    customMaxMl: 1000,
    specs: [
      { label: "Filling method", value: "Hot fill" },
      { label: "Pack Size", value: "160ml to 1L" },
      { label: "Chunk dosing", value: "Up to 25%" },
      { label: "Container", value: "PET bottle" },
      { label: "Max output", value: "50,000 L / day" },
      { label: "Neck size", value: "28 mm" },
    ],
    process: [
      "Blending",
      "Pasteurising",
      "Chunk dosing",
      "Hot filling",
      "Capping",
      "Inversion & cooling",
      "Coding & labelling",
      "Lab release",
    ],
  },
  {
    id: "csd",
    name: "Carbonated soft drink line",
    short: "Carbonated beverages",
    summary:
      "Built for carbonated drinks. Filled under low temperature and controlled pressure, so the fizz stays in the bottle.",
    goodFor: ["Flavoured Sodas", "Energy drinks", "Tonic Water", "Sparkling Water","Prebiotic and Probiotic Sodas"],
    icon: "fizz",
    look: { liquid: "#f2a33a", chunk: "#d9822b", bubbles: true },
    sizes: [160, 250, 500, 750, 1250],
    customMinMl: 160,
    customMaxMl: 2000,
    specs: [
      { label: "Filling method", value: "Counter-pressure" },
      { label: "Pack Size", value: "160ml to 2L" },
      { label: "Fill temperature", value: "0–5 °C" },
      { label: "Container", value: "PET bottle" },
      { label: "MaxOutput", value: "50,000 L / day" },
      { label: "Neck size", value: "28 mm" },
    ],
    process: [
      "Water treatment",
      "Syrup blending",
      "Carbonation",
      "Counter-pressure filling",
      "Capping",
      "Coding & labelling",
      "Lab release",
    ],
  },
];
