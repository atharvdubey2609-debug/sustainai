export type MaterialPrice = {
  low: number;
  high: number;
  unit: string;
  region: string;
  effectiveDate: string;
  source: string;
  sourceLabel: string;
  note: string;
};

// Publicly listed online market references used for project-planning estimates.
// Bhopal-specific listings are preferred where available; otherwise the entry is
// an indicative category proxy. None of these values is a supplier quotation.
const DATE = "November 2026";
const BHP = "Bhopal, Madhya Pradesh";
const INFRA = "https://www.infralens.in/prices/bhopal";
const GENUINE = "https://genuinerate.com/rates/bhopal";

const price = (
  low: number, high: number, unit: string, source: string, sourceLabel: string, note: string
): MaterialPrice => ({ low, high, unit, region: BHP, effectiveDate: DATE, source, sourceLabel, note });

export const materialPrices: Record<string, MaterialPrice> = {
  "Ordinary Portland Cement (OPC)": price(398, 438, "50 kg bag", GENUINE, "Bhopal rate reference", "Published generic cement range; confirm grade, GST and delivery."),
  "Fly Ash Based Portland Pozzolana Cement": price(358, 433, "50 kg bag", GENUINE, "India PPC reference", "All-India PPC reference; not a Bhopal dealer quotation."),
  "Portland Slag Cement": price(368, 444, "50 kg bag", GENUINE, "India PSC reference", "All-India PSC reference; not a Bhopal dealer quotation."),
  "Natural River Sand": price(1975, 2634, "tonne", INFRA, "Bhopal online market range", "Verify source, moisture, royalty, loading and transport."),
  "Manufactured Sand (M-Sand)": price(1317, 1756, "tonne", INFRA, "Bhopal online market range", "Verify grading, fines and suitability for the intended work."),
  "Crushed Stone Aggregate": price(930, 1468, "tonne", INFRA, "Bhopal online market range", "Indicative 20 mm aggregate rate; size and grading change the price."),
  "Burnt Clay Brick": price(6, 8, "piece", INFRA, "Bhopal online market range", "Standard red clay brick indication; confirm dimensions and class."),
  "Fly Ash Brick": price(6, 7, "piece", INFRA, "Bhopal online market range", "Confirm dimensions, strength class and water absorption."),
  "Autoclaved Aerated Concrete Block (AAC)": price(69, 103, "piece", INFRA, "Bhopal online market range", "Rate refers to a 600×200×200 mm block; thickness and density matter."),
  "Concrete Hollow Block": price(35, 54, "piece", INFRA, "Bhopal online market range", "Rate refers to a common 400×200×200 mm hollow block."),
  "Concrete Solid Block": price(39, 61, "piece", INFRA, "Bhopal online market range", "Rate refers to a common 400×200×200 mm solid block."),
  "Thermo-Mechanically Treated (TMT) Bar": price(56, 61, "kg", INFRA, "Bhopal online market range", "Indicative Fe500D range; diameter, grade and quantity affect price."),
  "High Strength Deformed Steel Bar": price(56, 61, "kg", GENUINE, "Bhopal rate reference", "Generic Fe500/TMT market reference; verify grade and test certificate."),
  "Interlocking Concrete Paver": price(32, 63, "sq ft", INFRA, "Bhopal online market range", "Range combines common 60 mm and 80 mm paver listings."),
  "Ceramic Floor Tile": price(28, 50, "sq ft", GENUINE, "Bhopal online market range", "Starter ceramic floor tile range; finish and size affect price."),
  "Vitrified Tile": price(60, 110, "sq ft", GENUINE, "Bhopal online market range", "Mid-range vitrified tile estimate; size, finish and brand affect price.")
};

// Approximate online category benchmarks for catalogue materials without a
// directly matching public listing. These deliberately remain broad estimates.
const categoryEstimates: Record<string, MaterialPrice> = {
  "Cementitious Materials": price(8, 80, "kg", INFRA, "Online category estimate", "Broad binder/additive estimate; constituent type and grade cause large price variation. Not a direct item listing."),
  "Aggregates": price(900, 2600, "tonne", INFRA, "Online category estimate", "Indicative aggregate/recycled aggregate proxy; processing, grading and haulage affect price."),
  "Masonry Materials": price(8, 250, "piece", INFRA, "Online category estimate", "Indicative masonry-unit proxy; dimensions, density and manufacturing method affect price."),
  "Reinforcement Materials": price(55, 900, "kg", INFRA, "Online category estimate", "Broad reinforcement proxy spanning steel and composite products; product-specific quotation is essential."),
  "Timber & Natural Materials": price(40, 450, "sq ft", INFRA, "Online category estimate", "Indicative natural/engineered material proxy; species, treatment, section and finish affect price."),
  "Roofing & Insulation": price(35, 650, "sq ft", INFRA, "Online category estimate", "Indicative sheet, tile and insulation-product proxy; thickness and system build-up affect price."),
  "Finishes & Flooring": price(25, 500, "sq ft", INFRA, "Online category estimate", "Indicative finish/flooring proxy; material, grade, thickness and installation are not included."),
  "Roads & Pavements": price(900, 9000, "tonne", INFRA, "Online category estimate", "Indicative pavement-material proxy; binder content, mix design and plant/haulage affect price."),
  "Construction Systems": price(1200, 4500, "sq ft", INFRA, "Online category estimate", "Indicative system-level planning proxy; excludes project-specific design and site conditions.")
};

export function getMaterialPrice(materialName: string, category?: string): MaterialPrice | undefined {
  return materialPrices[materialName] ?? (category ? categoryEstimates[category] : undefined);
}
