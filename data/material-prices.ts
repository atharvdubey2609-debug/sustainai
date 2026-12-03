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

const DATE = "December 2026";
const REGION = "Bhopal, Madhya Pradesh";
const SOURCE = "https://www.infralens.in/prices/bhopal";

// These are material-specific planning estimates, not supplier quotations.
// Each catalogue item has its own narrow indicative band. Confirm current
// grade, specification, quantity, GST, loading and transport with local vendors.
const makePrice = (base: number, unit: string): MaterialPrice => ({
  low: Math.round(base * 0.96),
  high: Math.round(base * 1.04),
  unit,
  region: REGION,
  effectiveDate: DATE,
  source: SOURCE,
  sourceLabel: "Indicative Bhopal planning estimate",
  note: "Approximate material-specific planning estimate; not a verified live quote. Confirm specification and delivered rate locally.",
});

const rows: [string, number, string][] = [
  // Cementitious materials
  ["Ordinary Portland Cement (OPC)", 418, "50 kg bag"],
  ["Fly Ash Based Portland Pozzolana Cement", 392, "50 kg bag"],
  ["Calcined Clay Based Portland Pozzolana Cement", 465, "50 kg bag"],
  ["Portland Slag Cement", 405, "50 kg bag"],
  ["Composite Cement", 430, "50 kg bag"],
  ["Portland Calcined Clay Limestone Cement (LC3)", 455, "50 kg bag"],
  ["Ground Granulated Blast Furnace Slag (GGBS)", 11.8, "kg"],
  ["Fly Ash", 5.6, "kg"],
  ["Silica Fume", 48, "kg"],
  ["Metakaolin", 34, "kg"],
  ["Rice Husk Ash", 13.5, "kg"],
  ["Lime-Pozzolana Binder", 12.5, "kg"],
  ["Geopolymer Binder", 29, "kg"],
  ["Supersulphated Cement", 10.8, "kg"],
  ["Building Lime", 9.2, "kg"],

  // Aggregates
  ["Natural River Sand", 2300, "tonne"],
  ["Crushed Stone Aggregate", 1240, "tonne"],
  ["Manufactured Sand (M-Sand)", 1530, "tonne"],
  ["Recycled Concrete Aggregate", 980, "tonne"],
  ["Recycled Masonry Aggregate", 850, "tonne"],
  ["Recycled Asphalt Pavement Aggregate", 1120, "tonne"],
  ["Steel Slag Aggregate", 1380, "tonne"],
  ["Copper Slag Aggregate", 1850, "tonne"],
  ["Expanded Clay Aggregate", 6200, "tonne"],
  ["Sintered Fly Ash Aggregate", 5100, "tonne"],
  ["Pumice Aggregate", 4700, "tonne"],
  ["Recycled Glass Aggregate", 1650, "tonne"],
  ["Crushed Brick Aggregate", 920, "tonne"],
  ["Recycled Ceramic Aggregate", 1180, "tonne"],
  ["Laterite Aggregate", 1050, "tonne"],

  // Masonry materials
  ["Burnt Clay Brick", 7, "piece"],
  ["Fly Ash Brick", 6.5, "piece"],
  ["Autoclaved Aerated Concrete Block (AAC)", 86, "piece"],
  ["Concrete Hollow Block", 44, "piece"],
  ["Concrete Solid Block", 50, "piece"],
  ["Compressed Stabilized Earth Block (CSEB)", 32, "piece"],
  ["Unstabilized Compressed Earth Block", 24, "piece"],
  ["Interlocking Earth Block", 29, "piece"],
  ["Laterite Stone Block", 78, "piece"],
  ["Lime-Sand Brick", 12, "piece"],
  ["Hempcrete Block", 185, "piece"],
  ["Recycled Plastic Masonry Block", 95, "piece"],
  ["Geopolymer Concrete Block", 68, "piece"],
  ["Recycled Aggregate Concrete Block", 53, "piece"],
  ["Straw-Clay Masonry Unit", 42, "piece"],

  // Reinforcement materials
  ["Mild Steel Reinforcement", 59, "kg"],
  ["High Strength Deformed Steel Bar", 60, "kg"],
  ["Thermo-Mechanically Treated (TMT) Bar", 61, "kg"],
  ["Corrosion-Resistant Reinforcement Steel", 92, "kg"],
  ["Stainless Steel Reinforcement", 285, "kg"],
  ["Galvanized Steel Reinforcement", 83, "kg"],
  ["Epoxy-Coated Reinforcement", 78, "kg"],
  ["Glass Fibre Reinforced Polymer (GFRP) Bar", 245, "kg"],
  ["Carbon Fibre Reinforced Polymer (CFRP) Bar", 1450, "kg"],
  ["Basalt Fibre Reinforced Polymer Bar", 310, "kg"],
  ["Fibre Reinforced Concrete Reinforcement", 125, "kg"],
  ["Recycled Steel Reinforcement", 57, "kg"],

  // Timber and natural materials
  ["Structural Timber", 1450, "cubic ft"],
  ["Bamboo Reinforcement", 85, "piece"],
  ["Engineered Bamboo", 210, "sq ft"],
  ["Cross Laminated Timber (CLT)", 480, "sq ft"],
  ["Laminated Veneer Lumber (LVL)", 390, "sq ft"],
  ["Glulam", 420, "sq ft"],
  ["Reclaimed Timber", 980, "cubic ft"],
  ["Coconut Timber", 760, "cubic ft"],
  ["Cork Insulation", 185, "sq ft"],
  ["Hemp Fibre Board", 145, "sq ft"],
  ["Straw Bale", 210, "bale"],
  ["Coir Fibre Composite", 95, "sq ft"],

  // Roofing and insulation
  ["Galvanized Iron Roofing Sheet", 82, "sq ft"],
  ["Colour-Coated Steel Roofing Sheet", 96, "sq ft"],
  ["Fibre Cement Roofing Sheet", 58, "sq ft"],
  ["Recycled Plastic Roofing Sheet", 72, "sq ft"],
  ["Recycled Tetra Pak Roofing Panel", 64, "sq ft"],
  ["Clay Roof Tile", 38, "piece"],
  ["Concrete Roof Tile", 46, "piece"],
  ["Green Roof System", 185, "sq ft"],
  ["Expanded Polystyrene (EPS) Insulation", 32, "sq ft"],
  ["Extruded Polystyrene (XPS) Insulation", 58, "sq ft"],
  ["Mineral Wool Insulation", 48, "sq ft"],
  ["Cellulose Fibre Insulation", 42, "sq ft"],

  // Finishes and flooring
  ["Ceramic Floor Tile", 39, "sq ft"],
  ["Vitrified Tile", 82, "sq ft"],
  ["Natural Stone Flooring", 115, "sq ft"],
  ["Terrazzo Flooring", 145, "sq ft"],
  ["Recycled Glass Terrazzo", 185, "sq ft"],
  ["Recycled Rubber Flooring", 125, "sq ft"],
  ["Bamboo Flooring", 165, "sq ft"],
  ["Cork Flooring", 195, "sq ft"],
  ["Linoleum Flooring", 155, "sq ft"],
  ["Polished Concrete Flooring", 78, "sq ft"],
  ["Lime Plaster", 18, "kg"],
  ["Clay Plaster", 22, "kg"],
  ["Gypsum Plaster", 16, "kg"],
  ["Recycled Plastic Composite Decking", 185, "sq ft"],
  ["Reclaimed Wood Finish", 135, "sq ft"],

  // Roads and pavements
  ["Dense Bituminous Macadam", 7800, "tonne"],
  ["Bituminous Concrete", 8650, "tonne"],
  ["Warm Mix Asphalt", 8350, "tonne"],
  ["Cold Mix Asphalt", 7200, "tonne"],
  ["Reclaimed Asphalt Pavement Mix", 6250, "tonne"],
  ["Plastic Waste Modified Bitumen Mix", 9100, "tonne"],
  ["Rubberized Bitumen Mix", 9400, "tonne"],
  ["Roller Compacted Concrete Pavement", 6900, "cubic metre"],
  ["Permeable Concrete Pavement", 7600, "cubic metre"],
  ["Interlocking Concrete Paver", 46, "sq ft"],
  ["Recycled Aggregate Sub-base", 890, "tonne"],
  ["Soil-Cement Stabilized Base", 1450, "cubic metre"],

  // Construction systems
  ["Conventional Cast-in-Situ RCC", 1850, "sq ft"],
  ["Precast Concrete Construction", 2150, "sq ft"],
  ["Precast Wall Panel System", 2450, "sq ft"],
  ["Modular Construction", 2650, "sq ft"],
  ["Light Gauge Steel Framing", 1950, "sq ft"],
  ["Structural Steel Framing", 2350, "sq ft"],
  ["Timber Frame Construction", 2850, "sq ft"],
  ["Bamboo Frame Construction", 1750, "sq ft"],
  ["Rammed Earth Construction", 1650, "sq ft"],
  ["Ferrocement Construction", 1550, "sq ft"],
  ["3D Concrete Printing", 3200, "sq ft"],
  ["Insulated Concrete Formwork (ICF)", 2550, "sq ft"],
];

export const materialPrices: Record<string, MaterialPrice> = Object.fromEntries(
  rows.map(([name, base, unit]) => [name, makePrice(base, unit)])
);

export function getMaterialPrice(materialName: string): MaterialPrice | undefined {
  return materialPrices[materialName];
}
