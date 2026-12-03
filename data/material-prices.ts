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

// Indicative MP reference rates, not supplier quotations. Prices are only
// mapped where a reasonably comparable published rate and sale unit were found.
export const materialPrices: Record<string, MaterialPrice> = {
  "Ordinary Portland Cement (OPC)": {
    low: 320, high: 370, unit: "50 kg bag", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Generic cement rate; confirm cement type, grade, GST and delivery."
  },
  "Fly Ash Based Portland Pozzolana Cement": {
    low: 320, high: 370, unit: "50 kg bag", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Indicative cement-market range; PPC-specific dealer quote required."
  },
  "Natural River Sand": {
    low: 75, high: 87, unit: "CFT (derived from 100 CFT rate)", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Published rate ₹7,500–₹8,700 per 100 CFT; conversion shown per CFT."
  },
  "Manufactured Sand (M-Sand)": {
    low: 53, high: 61.5, unit: "CFT (derived from 100 CFT rate)", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Published rate ₹5,300–₹6,150 per 100 CFT; conversion shown per CFT."
  },
  "Burnt Clay Brick": {
    low: 11, high: 13, unit: "piece", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Confirm brick class, dimensions, quality and delivery."
  },
  "Concrete Hollow Block": {
    low: 34, high: 41, unit: "piece", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Generic cement-block listing; block dimensions and strength class may differ."
  },
  "Autoclaved Aerated Concrete Block (AAC)": {
    low: 43, high: 52, unit: "CFT-equivalent not verified", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Published unit is cubic metre; price is retained as a per-cubic-metre range below."
  },
  "Crushed Stone Aggregate": {
    low: 41, high: 49, unit: "CFT", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Published as gravel; verify aggregate size, grading and source."
  },
  "Thermo-Mechanically Treated (TMT) Bar": {
    low: 54.8, high: 63.05, unit: "kg", region: "Madhya Pradesh",
    effectiveDate: "December 2026",
    source: "https://property.todaypricerates.com/Madhya-Pradesh-construction-building-materials-rate",
    sourceLabel: "MP construction-material rate reference",
    note: "Converted from ₹54,800–₹63,050 per tonne; grade and diameter affect rate."
  }
};

export function getMaterialPrice(materialName: string): MaterialPrice | undefined {
  return materialPrices[materialName];
}
