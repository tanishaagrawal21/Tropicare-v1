// Associated partners per production line (keys match the line ids in lines.js).
// DRAFT praise: written from the service each partner provides. Replace with the team's own words, and keep it to things that are true.
// Put logos in /public/partners and set logo, e.g. "/partners/hilden.jpg"; an empty logo shows a placeholder tile.

const hilden = {
  name: "Hilden Packaging Machines Pvt. Ltd.",
  service: "Filling and Packaging",
  praise: "Precise, consistent filling and clean, accurate labelling, so every bottle leaves our line looking and measuring the same.",
  logo: "/partners/hilden-logo-2.jpg",
};

const hilda = {
  name: "Hilda Automation",
  service: "Filling and Packaging",
  praise: "Front-runners in chunk-based filling technology, with accurate, gentle dosing of fruit pieces and pulp, and machines we can depend on, batch after batch.",
  logo: "/partners/hilda.jpg",
};

const goma = {
  name: "Goma Process Technologies Pvt. Ltd.",
  service: "Process Equipment",
  praise: "Deep process know-how that turns a recipe into a stable, repeatable product at production scale.",
  logo: "/partners/goma.png",
};

const ishwari = {
  name: "Ishwari PET Technology",
  service: "Blowing machine",
  praise: "Dependable bottle blowing that keeps our line supplied with strong, uniform PET bottles.",
  logo: "/partners/ishwari.png",
};

// Every partner once, for the logo band on the home page
export const allPartners = [hilden, hilda, goma, ishwari];

export const partnersByLine = {
  "hot-fill": [hilda, goma, ishwari],
  csd: [hilden, goma, ishwari],
};
