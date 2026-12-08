
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  materials,
  materialCategories,
  type Material,
} from "../data/materials";

import StandardsModule from "./StandardsModule";
import ProjectRecommendations from "./ProjectRecommendations";
import EvidenceModule from "./EvidenceModule";
import TechnicalReportsModule from "./TechnicalReportsModule";
import RecyclingPracticesModule from "./RecyclingPracticesModule";
import { getMaterialPrice } from "../data/material-prices";

type Section =
  | "Overview"
  | "Material Explorer"
  | "Project Recommendations"
  | "Compare Materials"
  | "IS Standards"
  | "Evidence & Verification"
  | "Technical Reports"
  | "Recycling Practices";

const navigation: {
  name: Section;
  icon: string;
  description: string;
}[] = [
  { name: "Overview", icon: "⌂", description: "Project dashboard" },
  { name: "Material Explorer", icon: "▦", description: "Construction material library" },
  {
    name: "Project Recommendations",
    icon: "✳",
    description: "Project brief & alternatives",
  },
  { name: "Compare Materials", icon: "⇄", description: "Shortlist & select materials" },
  { name: "IS Standards", icon: "▤", description: "Codes & specifications" },
  {
    name: "Evidence & Verification",
    icon: "✓",
    description: "Test reports & certificates",
  },
  { name: "Technical Reports", icon: "▧", description: "Project documentation" },
  { name: "Recycling Practices", icon: "♻", description: "Reuse & material recovery" },
];
const roleNavigation: Record<"Individual" | "Contractor" | "Laboratory" | "Student", Section[]> = {
  Individual: ["Overview", "Material Explorer", "Compare Materials", "Project Recommendations"],
  Contractor: ["Overview", "Project Recommendations", "Material Explorer", "Compare Materials", "IS Standards", "Technical Reports", "Recycling Practices"],
  Laboratory: ["Overview", "Material Explorer", "IS Standards", "Evidence & Verification", "Technical Reports"],
  Student: ["Overview", "Material Explorer", "Project Recommendations", "Compare Materials", "IS Standards", "Technical Reports", "Recycling Practices"],
};

const roleOverview: Record<"Individual" | "Contractor" | "Laboratory" | "Student", { eyebrow: string; title: string; description: string }> = {
  Individual: {
    eyebrow: "YOUR HOME & RENOVATION MATERIAL GUIDE",
    title: "Make confident choices for your home.",
    description: "Discover practical material options, compare indicative prices and understand the pros and cons before discussing your choices with a building professional.",
  },
  Contractor: {
    eyebrow: "YOUR CONSTRUCTION PROJECT WORKSPACE",
    title: "Plan projects. Compare materials. Build smarter.",
    description: "Prepare project briefs, explore sustainable alternatives, compare material options and review useful standards and project documentation.",
  },
  Laboratory: {
    eyebrow: "YOUR MATERIAL TESTING & QUALITY WORKSPACE",
    title: "Organise material knowledge and test evidence.",
    description: "Explore material specifications, review relevant Indian Standards references and maintain supporting test and quality documentation.",
  },
  Student: {
    eyebrow: "YOUR CONSTRUCTION LEARNING WORKSPACE",
    title: "Explore materials. Compare ideas. Learn by doing.",
    description: "Study conventional and sustainable materials, compare their properties and connect academic concepts with standards and technical reports.",
  },
};

const roleWorkflows: Record<"Individual" | "Contractor" | "Laboratory" | "Student", { number: string; title: string; text: string; section: Section; tag: string }[]> = {
  Individual: [
    { number: "01", title: "Choose a project area", text: "Start with walls, roofing, flooring, finishes or other home requirements.", section: "Project Recommendations", tag: "YOUR NEEDS" },
    { number: "02", title: "Explore materials", text: "Discover conventional and sustainable options in simple categories.", section: "Material Explorer", tag: "DISCOVER" },
    { number: "03", title: "Compare your options", text: "Review applications, advantages, limitations and indicative prices.", section: "Compare Materials", tag: "COMPARE" },
    { number: "04", title: "Prepare for a discussion", text: "Use your shortlist to discuss final suitability and specifications with your architect or engineer.", section: "Compare Materials", tag: "PLAN AHEAD" },
  ],
  Contractor: [
    { number: "01", title: "Define the project", text: "Enter project type, application, site exposure and budget priorities.", section: "Project Recommendations", tag: "PROJECT BRIEF" },
    { number: "02", title: "Find alternatives", text: "Identify material options relevant to the project application.", section: "Project Recommendations", tag: "DISCOVERY" },
    { number: "03", title: "Compare & shortlist", text: "Review indicative rates, properties, advantages and limitations.", section: "Compare Materials", tag: "SELECTION" },
    { number: "04", title: "Review standards", text: "Check relevant Indian Standards references before specification decisions.", section: "IS Standards", tag: "SPECIFICATION" },
    { number: "05", title: "Document decisions", text: "Prepare a technical material review for project discussions.", section: "Technical Reports", tag: "DOCUMENTATION" },
  ],
  Laboratory: [
    { number: "01", title: "Find the material", text: "Locate the material and review its recorded properties and intended applications.", section: "Material Explorer", tag: "MATERIAL" },
    { number: "02", title: "Review standards", text: "Identify relevant Indian Standards references and applicability notes.", section: "IS Standards", tag: "REFERENCE" },
    { number: "03", title: "Organise test evidence", text: "Record test reports and supporting documents for review.", section: "Evidence & Verification", tag: "QA / QC" },
    { number: "04", title: "Prepare documentation", text: "Compile material information and evidence records into a technical report.", section: "Technical Reports", tag: "REPORTING" },
  ],
  Student: [
    { number: "01", title: "Explore a material family", text: "Browse construction materials by category and application.", section: "Material Explorer", tag: "LEARN" },
    { number: "02", title: "Compare alternatives", text: "Study properties, uses, advantages and limitations side by side.", section: "Compare Materials", tag: "ANALYSE" },
    { number: "03", title: "Study standards", text: "Explore relevant Indian Standards references for your topic.", section: "IS Standards", tag: "RESEARCH" },
    { number: "04", title: "Prepare a project brief", text: "Use project recommendations to explore options for an academic case study.", section: "Project Recommendations", tag: "APPLY" },
    { number: "05", title: "Create a technical report", text: "Organise material findings for coursework and project documentation.", section: "Technical Reports", tag: "DOCUMENT" },
  ],
};

const roleQuickAccess: Record<"Individual" | "Contractor" | "Laboratory" | "Student", { title: string; description: string; icon: string; section: Section }[]> = {
  Individual: [
    { title: "Material Explorer", description: "Browse options for home construction and renovation.", icon: "◈", section: "Material Explorer" },
    { title: "Compare Materials", description: "Understand differences in use, properties and indicative price.", icon: "⇄", section: "Compare Materials" },
    { title: "Project Recommendations", description: "Explore options based on your project needs.", icon: "✳", section: "Project Recommendations" },
  ],
  Contractor: [
    { title: "Project Recommendations", description: "Build a project brief and discover candidate alternatives.", icon: "✳", section: "Project Recommendations" },
    { title: "Material Explorer", description: "Browse the full construction material catalogue.", icon: "◈", section: "Material Explorer" },
    { title: "Compare Materials", description: "Review properties and indicative planning rates.", icon: "⇄", section: "Compare Materials" },
    { title: "IS Standards", description: "Review standards references for project specifications.", icon: "▤", section: "IS Standards" },
  ],
  Laboratory: [
    { title: "Material Explorer", description: "Find materials and review recorded technical properties.", icon: "◈", section: "Material Explorer" },
    { title: "IS Standards", description: "Search Indian Standards references and applicability.", icon: "▤", section: "IS Standards" },
    { title: "Evidence & Verification", description: "Register and review material test documentation.", icon: "✓", section: "Evidence & Verification" },
    { title: "Technical Reports", description: "Compile material and evidence information.", icon: "▧", section: "Technical Reports" },
  ],
  Student: [
    { title: "Material Explorer", description: "Study conventional and sustainable materials.", icon: "◈", section: "Material Explorer" },
    { title: "Compare Materials", description: "Compare material characteristics for assignments and research.", icon: "⇄", section: "Compare Materials" },
    { title: "IS Standards", description: "Explore relevant standards references.", icon: "▤", section: "IS Standards" },
    { title: "Technical Reports", description: "Organise findings for academic documentation.", icon: "▧", section: "Technical Reports" },
  ],
};


function propertyText(value: unknown): string {
  if (value === null || value === undefined || value === "") {
    return "Not specified";
  }

  if (Array.isArray(value)) {
    return value.map(String).join(", ");
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

function getProperties(material: Material): [string, unknown][] {
  const properties = material.properties ?? [];

  // Current catalogue format: [{ property, value, unit, source? }]
  if (Array.isArray(properties)) {
    return properties.map((item) => [
      item.property || "Property",
      [item.value, item.unit].filter(Boolean).join(" ") || "Not specified",
    ]);
  }

  // Backward compatibility for key-value property objects.
  return Object.entries(properties as Record<string, unknown>);
}

function standardText(standard: unknown): string {
  if (typeof standard === "string") return standard;

  if (standard && typeof standard === "object") {
    const item = standard as {
      code?: string;
      description?: string;
      verified?: boolean;
    };

    return [
      item.code,
      item.description,
      item.verified === undefined
        ? ""
        : item.verified
          ? "Catalogue marked verified"
          : "Not verified",
    ]
      .filter(Boolean)
      .join(" — ");
  }

  return propertyText(standard);
}

function StatusBadge({ status }: { status: string }) {
  const normalized = (status || "").toLowerCase();

  if (normalized.includes("verified")) {
    return (
      <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-800">
        Verified
      </span>
    );
  }

  if (normalized.includes("pending")) {
    return (
      <span className="inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-800">
        Pending verification
      </span>
    );
  }

  return (
    <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
      {status || "Not specified"}
    </span>
  );
}

/* MATERIAL IMAGE
   Loads the supplied image directly inside the SustainAI page.
   No external image-opening link is used.
*/
function MaterialImage({
  material,
  className = "",
}: {
  material: Material;
  className?: string;
}) {
  const [imageError, setImageError] = useState(false);

  const imageUrl = material.image?.url;

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#eaf1e8] to-[#f7f5ed] ${className}`}
    >
      {imageUrl && !imageError ? (
        <img
          src={imageUrl}
          alt={`${material.name} reference`}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-[#64876a]">
          <span className="text-4xl">◈</span>
          <span className="mt-2 text-xs text-[#718474]">
            Image unavailable
          </span>
          <span className="mt-1 text-[10px] text-[#9aa69a]">
            {material.id}
          </span>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState<Section>("Overview");

  const [category, setCategory] = useState("All Categories");
  const [type, setType] = useState("All Types");
  const [search, setSearch] = useState("");

  const [selectedMaterial, setSelectedMaterial] =
    useState<Material | null>(null);

  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [selectedProfile, setSelectedProfile] = useState<"Individual" | "Contractor" | "Laboratory" | "Student">("Student");
  const [hasEnteredWorkspace, setHasEnteredWorkspace] = useState(false);
  const visibleNavigation = navigation.filter((item) => roleNavigation[selectedProfile].includes(item.name));
  const currentOverview = roleOverview[selectedProfile];
  const currentWorkflow = roleWorkflows[selectedProfile];
  const currentQuickAccess = roleQuickAccess[selectedProfile];

  // Receive material selections from Project Recommendations.
  useEffect(() => {
    function handleRecommendationCompare(event: Event) {
      const customEvent = event as CustomEvent<{ id?: string }>;
      const id = customEvent.detail?.id;

      if (!id || !materials.some((material) => material.id === id)) {
        return;
      }

      setCompareIds((previous) => {
        if (previous.includes(id) || previous.length >= 3) {
          return previous;
        }

        return [...previous, id];
      });

      setActive("Compare Materials");
      setSelectedMaterial(null);
    }

    window.addEventListener(
      "sustainai:add-to-comparison",
      handleRecommendationCompare
    );

    return () => {
      window.removeEventListener(
        "sustainai:add-to-comparison",
        handleRecommendationCompare
      );
    };
  }, []);

  const comparedMaterials = materials.filter((material) =>
    compareIds.includes(material.id)
  );

  const types = useMemo(
    () => [
      "All Types",
      ...Array.from(
        new Set(materials.map((material) => material.type).filter(Boolean))
      ),
    ],
    []
  );

  const filteredMaterials = useMemo(() => {
    const query = search.toLowerCase().trim();

    return materials.filter((material) => {
      const matchesCategory =
        category === "All Categories" || material.category === category;

      const matchesType = type === "All Types" || material.type === type;

      const searchableText = [
        material.id,
        material.name,
        material.category,
        material.type,
        material.description,
        ...(material.applications ?? []),
        ...(material.advantages ?? []),
        ...(material.limitations ?? []),
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        matchesType &&
        searchableText.includes(query)
      );
    });
  }, [category, type, search]);

  const totalMaterials = materials.length;
  const totalCategories = materialCategories.length;

  const pendingMaterials = materials.filter(
    (material) => material.verificationStatus === "pending"
  ).length;

  const comparisonProperties = Array.from(
    new Set(
      comparedMaterials.flatMap((material) =>
        getProperties(material).map(([key]) => key)
      )
    )
  );

  function toggleCompare(id: string) {
    setCompareIds((previous) => {
      if (previous.includes(id)) {
        return previous.filter((item) => item !== id);
      }

      if (previous.length >= 3) {
        return previous;
      }

      return [...previous, id];
    });
  }

  function navigateTo(section: Section) {
    setActive(section);
    setSelectedMaterial(null);
  }

  function MaterialCard({ material }: { material: Material }) {
    const isCompared = compareIds.includes(material.id);

    return (
      <article className="group overflow-hidden rounded-2xl border border-[#e5e9df] bg-white transition duration-200 hover:-translate-y-1 hover:border-[#9db9a0] hover:shadow-lg">
        <MaterialImage material={material} className="h-44 w-full" />

        <div className="p-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#edf4ec] px-3 py-1 text-[10px] font-semibold text-[#47734f]">
              {material.category}
            </span>

            <span className="text-[10px] text-[#9aa69a]">
              {material.id}
            </span>
          </div>

          <h3 className="mt-3 text-base font-semibold text-[#263b2e]">
            {material.name}
          </h3>

          <p className="mt-2 min-h-[60px] text-xs leading-5 text-[#829084]">
            {material.description}
          </p>

          <div className="mt-3 rounded-lg bg-[#f8f5ee] px-3 py-2">
            <p className="text-[10px] font-semibold uppercase tracking-wide text-[#77736d]">Indicative market price</p>
            {(() => {
              const price = getMaterialPrice(material.name);
              return price ? (
                <>
                  <p className="mt-1 text-sm font-bold text-[#354a5b]">
                    ₹{price.low.toLocaleString("en-IN")} – ₹{price.high.toLocaleString("en-IN")} <span className="text-[10px] font-medium">/ {price.unit}</span>
                  </p>
                  <p className="mt-1 text-[10px] text-[#77736d]">{price.region} · {price.effectiveDate}</p>
                  <a href={price.source} target="_blank" rel="noreferrer" className="mt-1 inline-block text-[10px] font-semibold text-[#47734f] underline underline-offset-2">{price.sourceLabel}</a>
                  <p className="mt-1 text-[10px] leading-4 text-[#77736d]">{price.note}</p>
                </>
              ) : (
                <p className="mt-1 text-[11px] text-[#77736d]">Price not yet verified · request a local quotation</p>
              );
            })()}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedMaterial(material)}
              className="flex-1 rounded-lg bg-[#174c37] px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-[#286448]"
            >
              View Details
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(material.id)}
              disabled={!isCompared && compareIds.length >= 3}
              className={`rounded-lg border px-3 py-2.5 text-xs font-semibold transition ${
                isCompared
                  ? "border-[#174c37] bg-[#edf4ec] text-[#174c37]"
                  : "border-[#dfe7dc] text-[#58725d] hover:bg-[#f2f6ef]"
              } disabled:cursor-not-allowed disabled:opacity-40`}
            >
              {isCompared ? "Added ✓" : "+ Compare"}
            </button>
          </div>
        </div>
      </article>
    );
  }

  if (!hasEnteredWorkspace) {
    const entryProfiles = [
      {
        id: "Individual" as const,
        icon: "⌂",
        title: "Homeowner / Individual",
        subtitle: "Planning a home, renovation or personal project",
        benefit: "Understand material options, compare indicative prices and prepare informed questions for your engineer or contractor.",
        tools: ["Explore materials", "Compare indicative prices", "Understand standards and evidence"],
      },
      {
        id: "Contractor" as const,
        icon: "▦",
        title: "Contractor / Builder",
        subtitle: "Managing construction and site decisions",
        benefit: "Explore project-specific material alternatives, compare properties and review indicative rates before finalising specifications.",
        tools: ["Prepare a project brief", "Discover material alternatives", "Review rates and technical references"],
      },
      {
        id: "Laboratory" as const,
        icon: "⚗",
        title: "Laboratory / QA-QC",
        subtitle: "Testing, inspection and quality assurance",
        benefit: "Use standards references and the evidence workspace to organise material review and test-related documentation.",
        tools: ["Review IS references", "Organise test evidence", "Prepare technical documentation"],
      },
      {
        id: "Student" as const,
        icon: "▤",
        title: "Student / Researcher",
        subtitle: "Academic learning, projects and research",
        benefit: "Connect classroom concepts with real construction materials, compare their properties and explore technical references.",
        tools: ["Explore 120 catalogue materials", "Compare applications and properties", "Study standards and reports"],
      },
    ];
    const chosenProfile = entryProfiles.find((profile) => profile.id === selectedProfile)!;

    return (
      <main className="min-h-screen bg-[#f5f7f1] text-[#263b2e]">
        <div className="relative min-h-screen overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(119,157,113,0.18),transparent_30%),radial-gradient(circle_at_5%_90%,rgba(196,177,139,0.18),transparent_28%)]" />
          <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-5 py-7 md:px-10">
            <header className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#dce8d8] bg-white p-1 shadow-sm">
                <img src="/sustainai-logo.svg" alt="SustainAI logo" className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="text-xl font-bold tracking-tight">SustainAI</p>
                <p className="text-[9px] font-semibold tracking-[2px] text-[#829084]">SUSTAINABLE CONSTRUCTION INTELLIGENCE</p>
              </div>
              <span className="ml-auto hidden rounded-full border border-[#dce8d8] bg-white px-4 py-2 text-[10px] font-semibold tracking-wide text-[#58725d] sm:inline-flex">EXPLORE · COMPARE · VERIFY</span>
            </header>

            <section className="mx-auto my-auto w-full max-w-5xl py-12">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-[10px] font-bold tracking-[3px] text-[#6e9272]">WELCOME TO SUSTAINAI</p>
                <h1 className="mt-4 text-3xl font-semibold leading-tight text-[#203b2c] md:text-5xl">
                  Smarter material decisions<br className="hidden sm:block" /> start with your role.
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#788579]">
                  Tell us how you are involved in construction. We’ll take you to a workspace with relevant tools, material information and practical benefits.
                </p>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {entryProfiles.map((profile) => {
                  const isSelected = selectedProfile === profile.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedProfile(profile.id)}
                      className={`rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:shadow-lg ${
                        isSelected
                          ? "border-[#47734f] bg-[#edf4ec] ring-2 ring-[#b8d1b8] shadow-md"
                          : "border-[#e2e9df] bg-white hover:border-[#a9c3a8]"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f1f6ee] text-2xl text-[#47734f]">{profile.icon}</span>
                        <span className={`rounded-full px-2.5 py-1 text-[9px] font-bold ${
                          isSelected ? "bg-[#174c37] text-white" : "bg-[#f2f5ef] text-[#829084]"
                        }`}>{isSelected ? "SELECTED" : "CHOOSE"}</span>
                      </div>
                      <h2 className="mt-5 text-sm font-semibold text-[#263b2e]">{profile.title}</h2>
                      <p className="mt-2 min-h-[40px] text-[11px] leading-5 text-[#8a988b]">{profile.subtitle}</p>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-6 rounded-3xl border border-[#dce8d8] bg-white p-6 shadow-sm md:grid-cols-[1.2fr_1fr] md:p-8">
                <div>
                  <p className="text-[10px] font-bold tracking-[2px] text-[#6e9272]">YOUR PERSONALIZED WORKSPACE</p>
                  <h2 className="mt-2 text-xl font-semibold text-[#263b2e]">{chosenProfile.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#788579]">{chosenProfile.benefit}</p>
                  <button
                    type="button"
                    onClick={() => { setActive("Overview"); setHasEnteredWorkspace(true); }}
                    className="mt-6 inline-flex items-center rounded-xl bg-[#174c37] px-6 py-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#286448]"
                  >
                    Continue to SustainAI <span className="ml-2">→</span>
                  </button>
                  <p className="mt-3 text-[10px] text-[#9aa69a]">Profile selection only · No account or password required</p>
                </div>
                <div className="rounded-2xl bg-[#f5f8f2] p-5">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-[#47734f]">What you can do</h3>
                  <ul className="mt-4 space-y-3">
                    {chosenProfile.tools.map((tool) => (
                      <li key={tool} className="flex gap-3 text-xs leading-5 text-[#667568]">
                        <span className="font-bold text-[#47734f]">✓</span><span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-7 text-center text-[10px] text-[#9aa69a]">
                SustainAI is a decision-support workspace. Final material selection and engineering approval require project-specific verification.
              </p>
            </section>

            <footer className="pt-5 text-center text-[10px] text-[#a0aaa0]">© 2026 SustainAI · Sustainable Construction Intelligence</footer>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f6f7f2] text-[#263b2e]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-[255px] shrink-0 border-r border-[#e4e9df] bg-[#fffefa] lg:flex lg:flex-col">
          <div className="border-b border-[#e8ece5] px-6 py-7">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf5e9] p-1 shadow-inner">
                <svg viewBox="0 0 100 100" role="img" aria-label="SustainAI green construction logo" className="h-full w-full">
                  <defs>
                    <linearGradient id="sustainLeaf" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#79b84a" />
                      <stop offset="1" stopColor="#17613e" />
                    </linearGradient>
                  </defs>
                  <path d="M12 78V42L36 27V78M39 78V16L61 29V78" fill="none" stroke="#174c37" strokeWidth="7" strokeLinejoin="round"/>
                  <path d="M56 38L78 24L91 31L91 39L56 55Z" fill="#c8bda6"/>
                  <path d="M69 22L90 9L98 13L77 27" fill="none" stroke="#174c37" strokeWidth="3" strokeLinecap="round"/>
                  <path d="M91 13V35M87 35H95" fill="none" stroke="#174c37" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M49 84C61 61 80 54 93 56C89 74 75 89 53 91C40 92 29 88 20 82C32 82 42 83 49 84Z" fill="url(#sustainLeaf)"/>
                  <path d="M48 86C61 78 73 69 86 60" fill="none" stroke="#f4f8ee" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M8 88C28 97 58 99 83 89" fill="none" stroke="#174c37" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-tight">
                  SustainAI
                </h1>
                <p className="text-[10px] tracking-[1.5px] text-[#91a091]">
                  SUSTAINABLE CONSTRUCTION
                </p>
              </div>
            </div>
          </div>

          <div className="px-4 py-6">
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[2px] text-[#9aa69a]">
              PROJECT WORKFLOW
            </p>

            <nav className="space-y-1">
              {visibleNavigation.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => navigateTo(item.name)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition ${
                    active === item.name
                      ? "bg-[#eaf2e9] text-[#174c37]"
                      : "text-[#7c8b7d] hover:bg-[#f3f6f0]"
                  }`}
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-lg">
                    {item.icon}
                  </span>

                  <span className="min-w-0">
                    <span className="block text-xs font-semibold">
                      {item.name}
                    </span>
                    <span className="mt-0.5 block text-[10px] text-[#9aa69a]">
                      {item.description}
                    </span>
                  </span>
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-5">
            <div className="rounded-2xl bg-[#edf3e9] p-4">
              <p className="text-xs font-semibold text-[#315e40]">
                Build sustainably.
              </p>
              <p className="mt-2 text-[11px] leading-5 text-[#758b77]">
                Better material decisions begin with reliable engineering
                information.
              </p>
              <p className="mt-4 text-[9px] tracking-wide text-[#91a091]">
                EXPLORE. COMPARE. VERIFY. BUILD.
              </p>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <div className="min-w-0 flex-1">
          {/* TOP BAR */}
          <header className="sticky top-0 z-30 border-b border-[#e5e9df] bg-[#fffefa]/95 px-5 py-4 backdrop-blur md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[2px] text-[#94a092]">
                  CONSTRUCTION MATERIALS & PROJECT PLANNING
                </p>

                <h2 className="mt-1 text-lg font-semibold">{active}</h2>
              </div>

              <div className="flex items-center gap-3">
                <div className="hidden rounded-full bg-[#edf3e9] px-4 py-2 text-[10px] font-medium text-[#47734f] sm:block">
                  Construction Project Workspace
                </div>

                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#dce8d8] bg-white p-1 shadow-sm">
                  <img src="/sustainai-logo.svg" alt="SustainAI logo" className="h-full w-full object-contain" />
                </div>
              </div>
            </div>

            {/* MOBILE NAVIGATION */}
            <nav aria-label="Mobile primary navigation" data-mobile-navigation="true" className="mt-4 flex gap-2 overflow-x-auto pb-2 lg:hidden">
              {visibleNavigation.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => navigateTo(item.name)}
                  className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium ${
                    active === item.name
                      ? "bg-[#174c37] text-white"
                      : "border border-[#e0e8dd] bg-white text-[#728174]"
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>
          </header>

          <div className="mx-auto max-w-[1500px] px-5 py-7 md:px-8 md:py-9">
            {/* OVERVIEW */}
            {active === "Overview" && (
              <div className="space-y-8">
                <section className="relative overflow-hidden rounded-3xl bg-[#174c37] p-7 text-white md:p-10">
                  <div className="relative z-10 max-w-2xl">
                    <p className="text-[10px] font-bold tracking-[3px] text-[#b7d3b7]">
                      {currentOverview.eyebrow}
                    </p>

                    <h1 className="mt-4 text-3xl font-semibold leading-tight md:text-5xl">
                      {currentOverview.title}
                    </h1>

                    <p className="mt-5 max-w-xl text-sm leading-7 text-[#d2e1d1]">
                      {currentOverview.description}
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => navigateTo("Material Explorer")}
                        className="rounded-xl bg-white px-5 py-3 text-xs font-semibold text-[#174c37] transition hover:bg-[#eaf2e9]"
                      >
                        Browse Material Library →
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo(selectedProfile === "Laboratory" ? "IS Standards" : "Compare Materials")}
                        className="rounded-xl border border-[#7eaa8b] px-5 py-3 text-xs font-semibold text-white transition hover:bg-[#286448]"
                      >
                        {selectedProfile === "Laboratory" ? "Review IS Standards" : selectedProfile === "Individual" ? "Compare Home Materials" : selectedProfile === "Contractor" ? "Build a Material Shortlist" : "Compare for Your Project"}
                      </button>
                    </div>
                  </div>

                  <div className="pointer-events-none absolute -right-16 -top-24 h-80 w-80 rounded-full border border-[#6e9c78]/30" />
                  <div className="pointer-events-none absolute -right-4 -top-12 h-60 w-60 rounded-full border border-[#6e9c78]/30" />
                  <div className="pointer-events-none absolute -bottom-32 right-32 h-72 w-72 rounded-full border border-[#6e9c78]/30" />
                </section>

                {/* CURRENT ROLE */}
                <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce8d8] bg-white p-5">
                  <div>
                    <p className="text-[10px] font-bold tracking-[2px] text-[#8a9b8b]">YOUR SELECTED WORKSPACE</p>
                    <h2 className="mt-1 text-lg font-semibold">{selectedProfile === "Individual" ? "Homeowner / Individual" : selectedProfile === "Contractor" ? "Contractor / Builder" : selectedProfile === "Laboratory" ? "Laboratory / QA-QC" : "Student / Researcher"}</h2>
                    <p className="mt-1 text-xs text-[#829084]">Your dashboard and navigation are tailored to this profile.</p>
                  </div>
                  <button type="button" onClick={() => { setActive("Overview"); setHasEnteredWorkspace(false); }} className="rounded-xl border border-[#dce8d8] px-4 py-2.5 text-xs font-semibold text-[#47734f] hover:bg-[#f2f6ef]">Change profile</button>
                </section>

                {/* DASHBOARD STATS */}
                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {[
                    {
                      label: "Material Catalogue",
                      value: totalMaterials,
                      note: "Catalogue records",
                      icon: "◈",
                    },
                    {
                      label: "Material Categories",
                      value: totalCategories,
                      note: "Construction domains",
                      icon: "▦",
                    },
                    {
                      label: "Selected for Comparison",
                      value: compareIds.length,
                      note: "Maximum 3 materials",
                      icon: "⇄",
                    },
                    {
                      label: "Pending Verification",
                      value: pendingMaterials,
                      note: "Evidence review required",
                      icon: "◷",
                    },
                  ].filter((stat) => {
                    if (selectedProfile === "Individual") return stat.label !== "Pending Verification";
                    if (selectedProfile === "Laboratory") return stat.label !== "Selected for Comparison";
                    return true;
                  }).map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl border border-[#e5e9df] bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-[#829084]">{stat.label}</p>
                        <span className="text-xl text-[#6c9572]">
                          {stat.icon}
                        </span>
                      </div>

                      <p className="mt-4 text-3xl font-semibold">
                        {stat.value}
                      </p>

                      <p className="mt-2 text-[10px] text-[#9aa69a]">
                        {stat.note}
                      </p>
                    </div>
                  ))}
                </section>

                {/* ROLE-SPECIFIC WORKFLOW */}
                <section>
                  <div className="mb-5">
                    <p className="text-[10px] font-bold tracking-[2px] text-[#8a9b8b]">
                      YOUR WORKFLOW
                    </p>
                    <h2 className="mt-2 text-xl font-semibold">
                      {selectedProfile === "Individual" ? "From home ideas to informed material choices" : selectedProfile === "Contractor" ? "From project brief to material specification" : selectedProfile === "Laboratory" ? "From material reference to quality documentation" : "From material exploration to academic reporting"}
                    </h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {currentWorkflow.map((step) => (
                      <button key={step.number} type="button" onClick={() => navigateTo(step.section)} className="group rounded-2xl border border-[#ded6ca] bg-[#fffdf8] p-5 text-left transition hover:-translate-y-1 hover:border-[#c47742] hover:shadow-lg">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-extrabold text-[#b65c32]">{step.number}</span>
                          <span className="rounded-full bg-[#eee8dc] px-2.5 py-1 text-[9px] font-bold tracking-wider text-[#6b6258]">{step.tag}</span>
                        </div>
                        <h3 className="mt-5 text-base font-bold text-[#292a2b] group-hover:text-[#a84e2a]">{step.title}</h3>
                        <p className="mt-2 text-xs leading-6 text-[#746f68]">{step.text}</p>
                        <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-[#a6532e]">Open step →</p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* ROLE-SPECIFIC QUICK ACCESS */}
                <section>
                  <div className="mb-5">
                    <p className="text-[10px] font-bold tracking-[2px] text-[#8a9b8b]">QUICK ACCESS</p>
                    <h2 className="mt-2 text-xl font-semibold">Tools for your work</h2>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {currentQuickAccess.map((item) => (
                      <button key={item.title} type="button" onClick={() => navigateTo(item.section)} className="rounded-2xl border border-[#e5e9df] bg-white p-5 text-left transition hover:-translate-y-1 hover:border-[#9db9a0] hover:shadow-md">
                        <span className="text-2xl text-[#6c9572]">{item.icon}</span>
                        <h3 className="mt-4 text-sm font-semibold">{item.title}</h3>
                        <p className="mt-2 text-xs leading-5 text-[#829084]">{item.description}</p>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {/* MATERIAL EXPLORER */}
            {active === "Material Explorer" && (
              <section>
                <div className="mb-7">
                  <p className="text-[10px] font-bold tracking-[2px] text-[#8a9b8b]">
                    CONSTRUCTION MATERIAL CATALOGUE
                  </p>
                  <h1 className="mt-2 text-2xl font-semibold">
                    Explore Materials
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#849184]">
                    Discover conventional, sustainable and alternative
                    construction materials for different project applications.
                  </p>
                </div>

                <div className="mb-6 rounded-2xl border border-[#e5e9df] bg-white p-5">
                  <div className="grid gap-4 md:grid-cols-3">
                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#647666]">
                        Search materials
                      </label>
                      <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search by material, use or property..."
                        className="w-full rounded-xl border border-[#e3e8df] px-4 py-3 text-sm outline-none focus:border-[#78a27d]"
                      />
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#647666]">
                        Category
                      </label>
                      <select
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                        className="w-full rounded-xl border border-[#e3e8df] bg-white px-4 py-3 text-sm outline-none focus:border-[#78a27d]"
                      >
                        <option>All Categories</option>
                        {materialCategories.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="mb-2 block text-xs font-semibold text-[#647666]">
                        Material type
                      </label>
                      <select
                        value={type}
                        onChange={(event) => setType(event.target.value)}
                        className="w-full rounded-xl border border-[#e3e8df] bg-white px-4 py-3 text-sm outline-none focus:border-[#78a27d]"
                      >
                        {types.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#829084]">
                      Showing {filteredMaterials.length} of {totalMaterials} materials
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setCategory("All Categories");
                        setType("All Types");
                      }}
                      className="text-xs font-semibold text-[#47734f] hover:underline"
                    >
                      Clear filters
                    </button>
                  </div>
                </div>

                {filteredMaterials.length > 0 ? (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filteredMaterials.map((material) => (
                      <MaterialCard key={material.id} material={material} />
                    ))}
                  </div>
                ) : (
                  <div className="rounded-2xl border border-dashed border-[#cbd8ca] bg-white p-12 text-center">
                    <div className="text-3xl text-[#80a184]">◈</div>
                    <h3 className="mt-3 font-semibold">No materials found</h3>
                    <p className="mt-2 text-xs text-[#829084]">
                      Try changing your search or category filters.
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* PROJECT RECOMMENDATIONS */}
            {(selectedProfile !== "Laboratory") && active === "Project Recommendations" && (
              <ProjectRecommendations />
            )}

            {/* COMPARE MATERIALS */}
            {active === "Compare Materials" && (
              <section>
                <div className="mb-7">
                  <p className="text-[10px] font-bold tracking-[2px] text-[#8a9b8b]">
                    MATERIAL ANALYSIS
                  </p>
                  <h1 className="mt-2 text-2xl font-semibold">
                    Compare Materials
                  </h1>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-[#849184]">
                    Compare catalogue information for up to three materials.
                    This is an initial screening aid, not a design approval.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#e5e9df] bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">Select materials</h3>
                      <p className="mt-1 text-xs text-[#829084]">
                        You can compare a maximum of three materials.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#edf4ec] px-3 py-1.5 text-xs font-semibold text-[#47734f]">
                      {compareIds.length} / 3 selected
                    </span>
                  </div>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {materials.map((material) => {
                      const selected = compareIds.includes(material.id);

                      return (
                        <button
                          key={material.id}
                          type="button"
                          onClick={() => toggleCompare(material.id)}
                          disabled={!selected && compareIds.length >= 3}
                          className={`rounded-xl border p-4 text-left transition ${
                            selected
                              ? "border-[#6d9b73] bg-[#edf4ec]"
                              : "border-[#e5e9df] bg-white hover:border-[#a7c4ae]"
                          } disabled:cursor-not-allowed disabled:opacity-40`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold">{material.name}</p>
                              <p className="mt-1 text-[10px] text-[#829084]">
                                {material.category} · {material.id}
                              </p>
                            </div>
                            <span className="font-bold text-[#47734f]">
                              {selected ? "✓" : "+"}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {comparedMaterials.length > 0 ? (
                  <div className="mt-6 rounded-2xl border border-[#e5e9df] bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e9df] p-5">
                      <div>
                        <h3 className="font-semibold">Material Comparison</h3>
                        <p className="mt-1 text-xs text-[#829084]">
                          Side-by-side engineering information
                        </p>
                      </div>

                      <span className="text-xs text-[#829084]">
                        {comparedMaterials.length} selected
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[750px] border-collapse text-left">
                        <thead>
                          <tr className="bg-[#f5f7f2]">
                            <th className="w-[190px] p-4 text-xs font-semibold text-[#607462]">
                              Comparison Parameter
                            </th>

                            {comparedMaterials.map((material) => (
                              <th
                                key={material.id}
                                className="min-w-[190px] p-4 text-xs font-semibold text-[#315e40]"
                              >
                                <div>{material.name}</div>

                                <button
                                  type="button"
                                  onClick={() => toggleCompare(material.id)}
                                  className="mt-2 text-[10px] font-medium text-red-600"
                                >
                                  Remove
                                </button>
                              </th>
                            ))}
                          </tr>
                        </thead>

                        <tbody>
                          {[
                            {
                              label: "Category",
                              getValue: (m: Material) => m.category,
                            },
                            {
                              label: "Material Type",
                              getValue: (m: Material) => m.type,
                            },
                            {
                              label: "Description",
                              getValue: (m: Material) => m.description,
                            },
                            {
                              label: "Applications",
                              getValue: (m: Material) => m.applications,
                            },
                            {
                              label: "Advantages",
                              getValue: (m: Material) => m.advantages,
                            },
                            {
                              label: "Limitations",
                              getValue: (m: Material) => m.limitations,
                            },
                            {
                              label: "Testing Requirements",
                              getValue: (m: Material) => m.testingRequirements,
                            },
                            {
                              label: "Relevant Standards",
                              getValue: (m: Material) => m.standards,
                            },
                            {
                              label: "Conventional Alternative",
                              getValue: (m: Material) =>
                                m.conventionalAlternative,
                            },
                            {
                              label: "Verification Status",
                              getValue: (m: Material) => m.verificationStatus,
                            },
                          ].map((row) => (
                            <tr
                              key={row.label}
                              className="border-t border-[#edf0ea] align-top"
                            >
                              <td className="bg-[#fafbf8] p-4 text-xs font-semibold text-[#647666]">
                                {row.label}
                              </td>

                              {comparedMaterials.map((material) => (
                                <td
                                  key={material.id}
                                  className="p-4 text-xs leading-6 text-[#788579]"
                                >
                                  {row.label === "Verification Status" ? (
                                    <StatusBadge
                                      status={propertyText(
                                        row.getValue(material)
                                      )}
                                    />
                                  ) : (
                                    row.label === "Relevant Standards" &&
                                    Array.isArray(row.getValue(material))
                                      ? (row.getValue(material) as unknown[])
                                          .map(standardText)
                                          .join("; ")
                                      : propertyText(row.getValue(material))
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="border-t border-[#e5e9df] p-5">
                      <h3 className="text-sm font-semibold">
                        Material Properties
                      </h3>

                      {comparisonProperties.length > 0 ? (
                        <div className="mt-4 overflow-x-auto">
                          <table className="w-full min-w-[600px] text-left">
                            <thead>
                              <tr className="bg-[#f5f7f2]">
                                <th className="p-3 text-xs">Property</th>
                                {comparedMaterials.map((material) => (
                                  <th key={material.id} className="p-3 text-xs">
                                    {material.name}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody>
                              {comparisonProperties.map((property) => (
                                <tr key={property} className="border-t border-[#edf0ea]">
                                  <td className="p-3 text-xs font-semibold text-[#647666]">
                                    {property}
                                  </td>
                                  {comparedMaterials.map((material) => {
                                    const value = getProperties(material).find(
                                      ([key]) => key === property
                                    )?.[1];

                                    return (
                                      <td
                                        key={material.id}
                                        className="p-3 text-xs text-[#788579]"
                                      >
                                        {value === undefined
                                          ? "Not recorded"
                                          : propertyText(value)}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : (
                        <p className="mt-3 text-xs text-[#9aa69a]">
                          No technical property values are currently recorded
                          for the selected materials.
                        </p>
                      )}

                      <p className="mt-5 text-[10px] leading-5 text-[#9aa69a]">
                        <strong>Engineering note:</strong> This comparison
                        presents catalogue information. It does not establish
                        equivalence, structural suitability or code compliance.
                        Actual project suitability requires relevant design
                        checks, current standards and supporting test evidence.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mt-6 rounded-2xl border border-dashed border-[#cbd8ca] bg-white p-12 text-center">
                    <div className="text-3xl text-[#80a184]">⇄</div>
                    <h3 className="mt-3 font-semibold">
                      Start your comparison
                    </h3>
                    <p className="mt-2 text-xs text-[#829084]">
                      Select at least one material above.
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* IS STANDARDS */}
            {(selectedProfile !== "Individual") && active === "IS Standards" && <StandardsModule />}

            {/* EVIDENCE AND VERIFICATION */}
            {(selectedProfile === "Laboratory") && active === "Evidence & Verification" && <EvidenceModule />}

            {/* TECHNICAL REPORTS */}
            {(selectedProfile !== "Individual") && active === "Technical Reports" && <TechnicalReportsModule />}

            {/* RECYCLING METHODS AND PRACTICES */}
            {(selectedProfile === "Contractor" || selectedProfile === "Student") && active === "Recycling Practices" && <RecyclingPracticesModule />}

            {/* FOOTER */}
            <footer className="mt-12 border-t border-[#e5e9df] pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[10px] text-[#9aa69a]">
                  © 2026 SustainAI · Sustainable Construction Intelligence
                </p>

                <p className="text-[10px] tracking-wide text-[#9aa69a]">
                  EXPLORE · COMPARE · VERIFY · BUILD
                </p>
                <p className="w-full text-[9px] text-[#8b857b]">
                  Green construction background image: <a href="https://www.immodurable.blog/chantiers-ecologiques-vers-une-construction-durable/" target="_blank" rel="noreferrer" className="underline">ImmoDurable — Eco-Friendly Urban Construction</a>.
                </p>
              </div>
            </footer>
          </div>
        </div>
      </div>

      {/* MATERIAL DETAILS MODAL */}
      {selectedMaterial && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14251c]/60 p-4"
          onClick={() => setSelectedMaterial(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="material-modal-title"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 text-[#263b2e] shadow-2xl md:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-bold tracking-[2px] text-[#709477]">
                  MATERIAL PROFILE · {selectedMaterial.id}
                </p>

                <h2
                  id="material-modal-title"
                  className="mt-2 text-2xl font-semibold"
                >
                  {selectedMaterial.name}
                </h2>

                <p className="mt-2 text-xs text-[#829084]">
                  {selectedMaterial.category} · {selectedMaterial.type}
                </p>
              </div>

              <button
                type="button"
                aria-label="Close material details"
                onClick={() => setSelectedMaterial(null)}
                className="rounded-lg bg-[#f0f4ef] px-4 py-2 text-sm"
              >
                ✕
              </button>
            </div>

            <MaterialImage
              material={selectedMaterial}
              className="mt-6 h-52 w-full rounded-2xl"
            />

            <div className="mt-6 rounded-xl bg-[#f5f7f2] p-5">
              <p className="text-xs font-semibold">Description</p>
              <p className="mt-2 text-sm leading-7 text-[#718174]">
                {selectedMaterial.description}
              </p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {[
                {
                  title: "Applications",
                  items: selectedMaterial.applications ?? [],
                },
                {
                  title: "Advantages",
                  items: selectedMaterial.advantages ?? [],
                },
                {
                  title: "Limitations",
                  items: selectedMaterial.limitations ?? [],
                },
                {
                  title: "Testing Requirements",
                  items: selectedMaterial.testingRequirements ?? [],
                },
                {
                  title: "Relevant Standards",
                  items: (selectedMaterial.standards ?? []).map(standardText),
                },
              ].map((group) => (
                <div
                  key={group.title}
                  className="rounded-xl border border-[#e7ebe3] p-5"
                >
                  <h3 className="text-sm font-semibold">{group.title}</h3>

                  {group.items.length > 0 ? (
                    <ul className="mt-3 space-y-2 text-xs leading-5 text-[#829084]">
                      {group.items.map((item, index) => (
                        <li key={`${group.title}-${index}`}>• {item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-xs text-[#9aa69a]">
                      Not specified in the current catalogue.
                    </p>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-[#e7ebe3] p-5">
              <h3 className="text-sm font-semibold">Material Properties</h3>

              {getProperties(selectedMaterial).length > 0 ? (
                <div className="mt-3 space-y-3">
                  {getProperties(selectedMaterial).map(([key, value]) => (
                    <div
                      key={key}
                      className="flex flex-wrap justify-between gap-3 border-b border-[#f0f2ed] pb-2 text-xs"
                    >
                      <span className="text-[#829084]">{key}</span>
                      <span className="font-medium">
                        {propertyText(value)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#9aa69a]">
                  No numerical or technical property values have been
                  recorded for this material yet.
                </p>
              )}
            </div>

            <div className="mt-5 rounded-xl bg-[#f5f7f2] p-5">
              <h3 className="text-sm font-semibold">
                Conventional Alternative
              </h3>

              <p className="mt-2 text-xs text-[#829084]">
                {selectedMaterial.conventionalAlternative || "Not specified"}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold">Verification Status</p>
                  <div className="mt-2">
                    <StatusBadge
                      status={selectedMaterial.verificationStatus}
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleCompare(selectedMaterial.id)}
                  disabled={
                    !compareIds.includes(selectedMaterial.id) &&
                    compareIds.length >= 3
                  }
                  className="rounded-lg bg-[#174c37] px-4 py-3 text-xs font-semibold text-white disabled:opacity-40"
                >
                  {compareIds.includes(selectedMaterial.id)
                    ? "Remove from Comparison"
                    : "Add to Comparison"}
                </button>
              </div>
            </div>

            <p className="mt-5 text-[10px] leading-5 text-[#9aa69a]">
              Catalogue information is preliminary. Verify material-specific
              technical specifications, applicable standards, test reports and
              project requirements before engineering approval.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
