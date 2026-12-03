"use client";

import { useMemo, useState } from "react";
import { materials } from "../data/materials";

type Practice = { method: string; steps: string[]; checks: string[]; caution: string };

const practiceByCategory: Record<string, Practice> = {
  "Cementitious Materials": {
    method: "Recover clean mineral fines and use approved supplementary cementitious constituents where specifications permit.",
    steps: ["Keep cementitious powders dry and segregated by type.", "Return uncontaminated fresh concrete to an approved recovery process.", "Route hardened concrete to a permitted recycler for crushing; separate reinforcement.", "Record source, processing route and batch traceability."],
    checks: ["Chemical composition and consistency", "Contamination and chloride/sulphate checks where relevant", "Applicable product and concrete mix requirements"],
    caution: "Do not reintroduce hardened concrete fines or mixed powders into structural concrete without a validated specification, mix design and test evidence."
  },
  "Aggregates": {
    method: "Recover aggregates from clean concrete, masonry or asphalt streams through controlled sorting and crushing.",
    steps: ["Segregate concrete, brick, asphalt, soil and gypsum at source.", "Remove wood, plastics, metals, plaster and other contaminants.", "Crush, screen and grade the recovered material.", "Test and stockpile by source and grading; prevent cross-contamination."],
    checks: ["Gradation and particle shape", "Specific gravity and water absorption", "Deleterious constituents and source history", "Application-specific strength and durability tests"],
    caution: "Recycled aggregate suitability depends on source quality, processing and intended application; do not assume it can replace natural aggregate at any percentage."
  },
  "Masonry Materials": {
    method: "Prioritise careful deconstruction and direct reuse of intact units; crush suitable rejects for approved secondary uses.",
    steps: ["Dismantle reusable blocks/bricks before mechanical demolition where practicable.", "Clean mortar from reusable units and inspect for damage.", "Segregate clay, concrete, AAC, stone and gypsum-based products.", "Send non-reusable mineral masonry to a suitable recycler."],
    checks: ["Cracks, dimensions and unit integrity for reuse", "Compressive strength and water absorption where required", "Contamination, salts and mortar residues"],
    caution: "Do not reuse damaged or contaminated masonry in load-bearing work without assessment and applicable testing."
  },
  "Reinforcement Materials": {
    method: "Recover metal through source separation and authorised scrap recycling; protect reusable bars from damage and corrosion.",
    steps: ["Separate steel from concrete using controlled processing.", "Sort reinforcement by material type and keep coatings identified.", "Send scrap to an authorised metal recycler with weighment records.", "Reuse recovered bars only after engineer-led assessment and testing."],
    checks: ["Steel grade and traceability", "Section loss, corrosion, bends and weld/heat damage", "Mechanical properties and applicable product specification"],
    caution: "Recycled steel feedstock is not the same as reusing an extracted reinforcement bar. Never reuse embedded bars as structural reinforcement without documented engineering approval."
  },
  "Timber & Natural Materials": {
    method: "Prioritise direct reuse, repair and remanufacture before chipping or energy recovery.",
    steps: ["Deconstruct timber members carefully and remove fasteners.", "Grade by dimensions, condition and previous treatment.", "Reuse sound members or remanufacture into panels and components.", "Send untreated clean offcuts to suitable fibre recovery; keep treated timber separate."],
    checks: ["Moisture, decay, insect damage and section loss", "Previous preservative/paint treatment", "Structural grading and connection condition"],
    caution: "Treated, painted or chemically contaminated timber must not be mixed with clean biomass or compost streams."
  },
  "Roofing & Insulation": {
    method: "Separate metal, polymer, mineral-fibre and insulation products by composition; use take-back or specialist recovery routes where available.",
    steps: ["Remove sheets and insulation with minimal breakage.", "Identify coatings, membranes, fibres and composite layers.", "Recover clean metal sheets and metal fasteners separately.", "Send polymer or composite products to a recycler that accepts that exact stream."],
    checks: ["Material identification and contamination", "Coating or treatment residues", "Condition and performance for any proposed reuse"],
    caution: "Do not disturb or recycle suspected asbestos-containing products through ordinary demolition routes; use applicable regulated handling and disposal procedures."
  },
  "Finishes & Flooring": {
    method: "Recover intact tiles, stone and reusable fixtures first; segregate gypsum, glass, ceramics and mixed finishes.",
    steps: ["Remove reusable tiles and stone with careful deconstruction.", "Separate ceramic, glass, gypsum, timber and polymer finishes.", "Crush clean ceramic/mineral rejects only for a defined permitted use.", "Keep wet paint, adhesives and chemical residues out of inert waste."],
    checks: ["Adhesive and coating contamination", "Cracking, wear and surface condition", "Particle grading and absorption for recycled mineral use"],
    caution: "Mixed demolition fines and chemically contaminated finish waste should not be treated as clean recycled aggregate."
  },
  "Roads & Pavements": {
    method: "Mill and recover asphalt, reclaim granular layers and reuse suitable pavement materials under approved mix/design controls.",
    steps: ["Mill asphalt separately and record source pavement and layer.", "Screen reclaimed asphalt and determine binder content/gradation.", "Crush and grade suitable granular pavement layers.", "Use reclaimed materials only in a designed mix or approved road-layer application."],
    checks: ["RAP binder content and recovered binder properties", "Aggregate gradation and quality", "Moisture susceptibility, compaction and mix performance", "Project authority and MoRTH/IRC requirements"],
    caution: "Reclaimed asphalt and recycled road materials require application-specific mix design and project-authority approval."
  },
  "Construction Systems": {
    method: "Design for disassembly and recover components as whole units before recycling constituent materials.",
    steps: ["Prepare a component inventory before demolition or refurbishment.", "Disconnect bolted, dry-jointed and modular components carefully.", "Inspect, label and store reusable elements.", "Separate concrete, steel, timber, glass and insulation for suitable recovery."],
    checks: ["Connection condition and component history", "Dimensional tolerances and residual capacity", "Fire, durability and certification requirements for reuse"],
    caution: "A recovered component is not automatically fit for reuse; verify its history, condition and intended duty."
  }
};

const fallback: Practice = {
  method: "Use source segregation and prioritise reuse before recycling or disposal.",
  steps: ["Identify the material composition and any coatings or treatments.", "Separate clean material from mixed or contaminated waste.", "Assess direct reuse before sending material for processing.", "Use an authorised recycler that accepts the specific material stream.", "Keep quantity, destination and processing records."],
  checks: ["Material identity and contamination", "Condition and suitability for the proposed recovery route", "Applicable local waste-management and project requirements"],
  caution: "Recovery routes depend on the exact product composition and local recycler capability. Do not assume all products are recyclable."
};

export default function RecyclingPracticesModule() {
  const [selected, setSelected] = useState("All Materials");
  const selectedMaterial = materials.find((item) => item.name === selected);
  const practice = useMemo(() => selectedMaterial ? practiceByCategory[selectedMaterial.category] ?? fallback : null, [selectedMaterial]);

  return (
    <section className="space-y-6">
      <div>
        <p className="text-xs font-bold tracking-[2px] text-[#98502f]">CIRCULAR CONSTRUCTION</p>
        <h1 className="mt-2 text-2xl font-bold">Recycling Methods & Site Practices</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#77736d]">Explore practical reuse, segregation, recovery and recycling routes for construction materials. Guidance is category-level and must be checked against the actual product and local facilities.</p>
      </div>
      <div className="rounded-2xl border border-[#dcd6cb] bg-[#fffdf8] p-5">
        <label htmlFor="recycling-material" className="block text-sm font-semibold">Choose a catalogue material</label>
        <select id="recycling-material" value={selected} onChange={(event) => setSelected(event.target.value)} className="mt-2 w-full rounded-xl border border-[#d8d0c4] bg-white px-4 py-3 text-sm md:max-w-xl">
          <option>All Materials</option>
          {materials.map((item) => <option key={item.id} value={item.name}>{item.name}</option>)}
        </select>
        <p className="mt-3 text-xs text-[#77736d]">{selectedMaterial ? `Category: ${selectedMaterial.category}` : "Select a material to view its category-level recovery guidance."}</p>
      </div>
      {practice && (
        <div className="grid gap-5 lg:grid-cols-2">
          <article className="rounded-2xl border border-[#dcd6cb] bg-[#fffdf8] p-5">
            <h2 className="font-bold">Recommended recovery route</h2>
            <p className="mt-2 text-sm leading-6 text-[#5e625e]">{practice.method}</p>
            <h3 className="mt-5 text-sm font-semibold">Site workflow</h3>
            <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-[#5e625e]">{practice.steps.map((step, index) => <li key={index}>{step}</li>)}</ol>
          </article>
          <article className="rounded-2xl border border-[#dcd6cb] bg-[#fffdf8] p-5">
            <h2 className="font-bold">Checks before reuse or recycling</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#5e625e]">{practice.checks.map((check, index) => <li key={index}>{check}</li>)}</ul>
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4">
              <h3 className="text-sm font-bold text-amber-950">Important limitation</h3>
              <p className="mt-2 text-sm leading-6 text-amber-950">{practice.caution}</p>
            </div>
          </article>
        </div>
      )}
      {!practice && (
        <article className="rounded-2xl border border-[#dcd6cb] bg-[#fffdf8] p-5">
          <h2 className="font-bold">General site practices</h2>
          <p className="mt-2 text-sm leading-6 text-[#5e625e]">Select a material to see category-specific recovery guidance.</p>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#5e625e]">{fallback.steps.map((step) => <li key={step}>{step}</li>)}</ul>
        </article>
      )}
      <div className="rounded-xl border border-[#dcd6cb] bg-[#f4efe5] p-5">
        <h2 className="font-semibold">Construction and demolition waste hierarchy</h2>
        <p className="mt-2 text-sm leading-6 text-[#5e625e]">Prevent waste → retain and reuse components → repair or remanufacture → recycle material streams → recover energy where appropriate → dispose of residual waste safely.</p>
        <p className="mt-2 text-xs leading-5 text-[#77736d]">This is practical guidance, not a substitute for applicable local C&D waste rules, environmental permissions or project specifications.</p>
      </div>
    </section>
  );
}
