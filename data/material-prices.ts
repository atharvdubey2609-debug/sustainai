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

// Bhopal reference prices. Each entry keeps its published unit and source.
// They are market indications, not quotations or guaranteed purchase prices.
const BHP = "Bhopal, Madhya Pradesh";
const DATE = "November 2026";
const INFRA = "https://www.infralens.in/prices/bhopal";
const TODAY = "https://property.todaypricerates.com/construction-building-materials-rate-in-Bhopal";
const GENUINE = "https://genuinerate.com/rates/bhopal";

const price = (
  low: number, high: number, unit: string, source: string, sourceLabel: string, note: string
): MaterialPrice => ({ low, high, unit, region: BHP, effectiveDate: DATE, source, sourceLabel, note });

export const materialPrices: Record<string, MaterialPrice> = {
  "Ordinary Portland Cement (OPC)": price(398, 438, "50 kg bag", GENUINE, "Bhopal rate reference", "Published generic cement range; confirm OPC grade, brand, GST and delivery."),
  "Fly Ash Based Portland Pozzolana Cement": price(358, 433, "50 kg bag", GENUINE, "India PPC reference", "PPC range is an all-India reference, not a Bhopal dealer quotation."),
  "Portland Slag Cement": price(368, 444, "50 kg bag", GENUINE, "India PSC reference", "PSC range is an all-India reference, not a Bhopal dealer quotation."),
  "Natural River Sand": price(71, 113, "CFT", GENUINE, "Bhopal rate reference", "Indicative retail range; verify sand source, moisture, royalty and transport."),
  "Manufactured Sand (M-Sand)": price(50, 68, "CFT", GENUINE, "Bhopal rate reference", "Indicative M-sand range; verify grading, fines and suitability for the intended work."),
  "Crushed Stone Aggregate": price(40, 64, "CFT", GENUINE, "Bhopal rate reference", "Generic aggregate range; nominal size, grading and source change the rate."),
  "Burnt Clay Brick": price(6, 8, "piece", INFRA, "Bhopal dealer-to-retail range", "Standard red clay brick indication; confirm dimensions, class and delivery."),
  "Fly Ash Brick": price(6, 7, "piece", INFRA, "Bhopal dealer-to-retail range", "Confirm dimensions, strength class, water absorption and quantity."),
  "Autoclaved Aerated Concrete Block (AAC)": price(69, 103, "piece", INFRA, "Bhopal dealer-to-retail range", "Rate refers to 600×200×200 mm block; confirm thickness and density."),
  "Concrete Hollow Block": price(35, 54, "piece", INFRA, "Bhopal dealer-to-retail range", "Rate refers to a common 400×200×200 mm hollow block; confirm dimensions and grade."),
  "Concrete Solid Block": price(39, 61, "piece", INFRA, "Bhopal dealer-to-retail range", "Rate refers to a common 400×200×200 mm solid block; confirm dimensions and grade."),
  "Thermo-Mechanically Treated (TMT) Bar": price(56, 61, "kg", GENUINE, "Bhopal rate reference", "Indicative Fe500 range; diameter, grade, mill, GST and quantity affect the price."),
  "High Strength Deformed Steel Bar": price(56, 61, "kg", GENUINE, "Bhopal rate reference", "Generic TMT/Fe500 market reference only; confirm the specified grade and test certificate."),
  "Interlocking Concrete Paver": price(32, 63, "sq ft", INFRA, "Bhopal dealer-to-retail range", "Range combines 60 mm and 80 mm paver listings; thickness, grade and pattern affect rate.")
};

export function getMaterialPrice(materialName: string): MaterialPrice | undefined {
  return materialPrices[materialName];
}
