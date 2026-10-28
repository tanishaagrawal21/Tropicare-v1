// Placeholder categories until the real product list is ready
export const productRange = [
  {
    name: "Fruit-chunk drinks",
    summary: "Real fruit pieces suspended in every bottle.",
    line: "Hot-fill line",
    liquid: "#f2a33a",
    chunk: "#d9822b",
    tint: "#fdf1df",
    chunks: true,
  },
  {
    name: "Juices & nectars",
    summary: "Smooth fruit juices and nectars, hot-filled.",
    line: "Hot-fill line",
    liquid: "#ee7c6b",
    chunk: "#d8604f",
    tint: "#fde9e5",
  },
  {
    name: "Carbonated soft drinks",
    summary: "Sodas and sparkling flavours with lasting fizz.",
    line: "CSD line",
    liquid: "#b6d65a",
    chunk: "#98bb3f",
    tint: "#f1f7df",
    bubbles: true,
  },
];

// PLACEHOLDER products for the Products page; category must match a productRange name
export const products = [
  {
    name: "Mango with fruit chunks",
    category: "Fruit-chunk drinks",
    summary: "Ripe mango drink with soft mango pieces.",
    sizes: [200, 300],
    look: { liquid: "#f2a33a", chunk: "#d9822b", tint: "#fdf1df", chunks: true },
  },
  {
    name: "Pineapple with fruit chunks",
    category: "Fruit-chunk drinks",
    summary: "Tangy pineapple drink with juicy pineapple bits.",
    sizes: [200, 300],
    look: { liquid: "#f2cc4b", chunk: "#d8ad2a", tint: "#fdf6dc", chunks: true },
  },
  {
    name: "Guava nectar",
    category: "Juices & nectars",
    summary: "Thick, smooth pink guava nectar.",
    sizes: [200, 1000],
    look: { liquid: "#ee7c6b", chunk: "#d8604f", tint: "#fde9e5" },
  },
  {
    name: "Mixed fruit juice",
    category: "Juices & nectars",
    summary: "A blend of tropical fruit juices.",
    sizes: [200, 1000],
    look: { liquid: "#f08c4a", chunk: "#d8702f", tint: "#fdeee2" },
  },
  {
    name: "Lemon soda",
    category: "Carbonated soft drinks",
    summary: "Crisp, fizzy lemon soda.",
    sizes: [250, 500, 750],
    look: { liquid: "#d6e46a", chunk: "#b8c64c", tint: "#f6f8df", bubbles: true },
  },
  {
    name: "Orange fizz",
    category: "Carbonated soft drinks",
    summary: "Sparkling orange with a bright citrus finish.",
    sizes: [250, 500, 1250],
    look: { liquid: "#f59a3c", chunk: "#d97d22", tint: "#fdefdf", bubbles: true },
  },
];
