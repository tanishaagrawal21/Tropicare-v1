// Production lines; reused on the home and services pages.
// PLACEHOLDERS: sizes, spec values marked XX and process steps need confirming with the plant.
export const productionLines = [
  {
    id: "hot-fill",
    name: "Hot-fill juice line",
    short: "Hot-fill juice",
    summary:
      "Built for juices and drinks with real fruit chunks. Filling the drink hot keeps it shelf-stable after sealing.",
    goodFor: ["Fruit-chunk drinks", "Juices", "Nectars"],
    icon: "heat",
    look: { liquid: "#f2a33a", chunk: "#d9822b", chunks: true },
    sizes: [200, 300, 1000],
    specs: [
      { label: "Filling method", value: "Hot fill" },
      { label: "Fill temperature", value: "XX °C" },
      { label: "Chunk dosing", value: "Yes" },
      { label: "Container", value: "PET bottle" },
      { label: "Output", value: "XX,XXX / hr" },
      { label: "Closure", value: "XX mm cap" },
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
    short: "Carbonated drinks",
    summary:
      "For sodas and sparkling drinks. Carbonation and filling happen under controlled pressure, so the fizz stays in the bottle.",
    goodFor: ["Sodas", "Sparkling drinks", "Flavoured fizz"],
    icon: "fizz",
    look: { liquid: "#b6d65a", chunk: "#98bb3f", bubbles: true },
    sizes: [250, 500, 750, 1250],
    specs: [
      { label: "Filling method", value: "Counter-pressure" },
      { label: "Carbonation", value: "XX vol CO₂" },
      { label: "Fill temperature", value: "XX °C" },
      { label: "Container", value: "PET bottle" },
      { label: "Output", value: "XX,XXX / hr" },
      { label: "Closure", value: "XX mm cap" },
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
