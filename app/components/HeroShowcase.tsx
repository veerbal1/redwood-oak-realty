"use client";

import { useState } from "react";

interface FeaturedHome {
  id: string;
  neighborhood: string;
  zip: string;
  address: string;
  price: string;
  shortPrice: string;
  beds: string;
  baths: string;
  sqft: string;
  hoa: string;
  school: string;
  openHouse: string;
  tag: string;
  tagline: string;
  palette: {
    skyFrom: string;
    skyTo: string;
    accent: string;
    ground: string;
  };
  architecture: "craftsman" | "townhome" | "family" | "hillcountry";
}

const FEATURED_HOMES: FeaturedHome[] = [
  {
    id: "zilker",
    neighborhood: "Zilker",
    zip: "78704",
    address: "2104 Kinney Ave",
    price: "$1,285,000",
    shortPrice: "$1.28M",
    beds: "4 Beds",
    baths: "3.5 Baths",
    sqft: "2,740 sq ft",
    hoa: "No HOA",
    school: "Austin ISD · Zilker Elem",
    openHouse: "Open House Sat 1–4 PM",
    tag: "Saltwater Plunge Pool",
    tagline: "Modern craftsman walkable to Barton Springs",
    palette: {
      skyFrom: "#1B342E",
      skyTo: "#3B6A5D",
      accent: "#E09774",
      ground: "#121F1C",
    },
    architecture: "craftsman",
  },
  {
    id: "mueller",
    neighborhood: "Mueller",
    zip: "78723",
    address: "4312 Berkman Dr",
    price: "$749,000",
    shortPrice: "$749K",
    beds: "3 Beds",
    baths: "2.5 Baths",
    sqft: "1,980 sq ft",
    hoa: "$185/mo HOA",
    school: "Austin ISD",
    openHouse: "Open House Sun 12–3 PM",
    tag: "$15K Builder Credit",
    tagline: "Corner townhome with rooftop deck & EV charger",
    palette: {
      skyFrom: "#232D38",
      skyTo: "#52687E",
      accent: "#E3A36F",
      ground: "#151C24",
    },
    architecture: "townhome",
  },
  {
    id: "cedar-park",
    neighborhood: "Cedar Park",
    zip: "78613",
    address: "1108 Cypress Creek Rd",
    price: "$565,000",
    shortPrice: "$565K",
    beds: "4 Beds",
    baths: "3 Baths",
    sqft: "2,420 sq ft",
    hoa: "$65/mo HOA",
    school: "Leander ISD",
    openHouse: "Private Tours Daily",
    tag: "Cul-de-Sac Lot",
    tagline: "Updated quartz kitchen & oversized oak backyard",
    palette: {
      skyFrom: "#344232",
      skyTo: "#677D60",
      accent: "#D3885E",
      ground: "#1F281D",
    },
    architecture: "family",
  },
  {
    id: "lakeway",
    neighborhood: "Lakeway",
    zip: "78734",
    address: "305 Bella Montagna Cir",
    price: "$1,640,000",
    shortPrice: "$1.64M",
    beds: "5 Beds",
    baths: "4.5 Baths",
    sqft: "3,890 sq ft",
    hoa: "$120/mo HOA",
    school: "Lake Travis ISD",
    openHouse: "By Appointment Only",
    tag: "Hill Country Views",
    tagline: "Chef's kitchen, executive office & 3-car garage",
    palette: {
      skyFrom: "#442C22",
      skyTo: "#855843",
      accent: "#E6B682",
      ground: "#261813",
    },
    architecture: "hillcountry",
  },
];

function HomeElevation({ home }: { home: FeaturedHome }) {
  const { skyFrom, skyTo, accent, ground } = home.palette;

  return (
    <div
      className="relative h-56 w-full overflow-hidden sm:h-64 lg:h-68"
      style={{
        background: `linear-gradient(155deg, ${skyFrom} 0%, ${skyTo} 66%, ${ground} 100%)`,
      }}
    >
      {/* Subtle architectural blueprint grid */}
      <svg
        className="absolute inset-0 h-full w-full opacity-15"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${home.id}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#ffffff"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${home.id})`} />
      </svg>

      {/* Warm Texas golden-hour glow */}
      <div
        className="absolute -top-10 -right-8 h-44 w-44 rounded-full opacity-45 blur-3xl"
        style={{ backgroundColor: accent }}
      />

      {/* Architectural elevation */}
      <svg
        viewBox="0 0 420 220"
        className="absolute bottom-0 left-0 h-full w-full"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden="true"
      >
        <path
          d="M0 168 Q 110 132 220 154 T 420 140 L 420 220 L 0 220 Z"
          fill={ground}
          fillOpacity="0.42"
        />

        {home.architecture === "craftsman" && (
          <g>
            <rect x="72" y="106" width="276" height="84" fill={ground} />
            <polygon points="56,108 210,54 364,108" fill="#0D1412" />
            <rect x="98" y="122" width="60" height="44" rx="2" fill={accent} fillOpacity="0.86" />
            <rect x="174" y="122" width="72" height="44" rx="2" fill={accent} fillOpacity="0.92" />
            <rect x="262" y="122" width="60" height="44" rx="2" fill={accent} fillOpacity="0.78" />
            <rect x="122" y="191" width="176" height="11" rx="5.5" fill="#82D6D1" fillOpacity="0.65" />
          </g>
        )}

        {home.architecture === "townhome" && (
          <g>
            <rect x="94" y="64" width="232" height="126" fill={ground} />
            <rect x="88" y="56" width="244" height="10" fill="#0F141A" />
            <line x1="102" y1="56" x2="102" y2="42" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="318" y1="56" x2="318" y2="42" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="102" y1="45" x2="318" y2="45" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="116" y="82" width="54" height="36" rx="2" fill={accent} fillOpacity="0.86" />
            <rect x="184" y="82" width="54" height="36" rx="2" fill={accent} fillOpacity="0.92" />
            <rect x="252" y="82" width="50" height="36" rx="2" fill={accent} fillOpacity="0.78" />
            <rect x="116" y="132" width="86" height="42" rx="2" fill={accent} fillOpacity="0.82" />
            <rect x="216" y="136" width="86" height="54" rx="2" fill="#2A3442" />
          </g>
        )}

        {home.architecture === "family" && (
          <g>
            <rect x="64" y="112" width="292" height="78" fill={ground} />
            <polygon points="50,114 158,68 266,114" fill="#171E16" />
            <polygon points="192,114 282,76 368,114" fill="#1B241A" />
            <rect x="92" y="128" width="46" height="38" rx="2" fill={accent} fillOpacity="0.86" />
            <rect x="152" y="128" width="46" height="38" rx="2" fill={accent} fillOpacity="0.92" />
            <rect x="238" y="128" width="50" height="38" rx="2" fill={accent} fillOpacity="0.82" />
            <circle cx="52" cy="148" r="28" fill="#1D2B1B" />
            <circle cx="368" cy="144" r="32" fill="#1D2B1B" />
          </g>
        )}

        {home.architecture === "hillcountry" && (
          <g>
            <rect x="48" y="96" width="324" height="94" fill={ground} />
            <rect x="38" y="88" width="216" height="12" fill="#19100C" />
            <rect x="168" y="64" width="202" height="34" fill="#231610" />
            <rect x="68" y="116" width="84" height="54" rx="2" fill={accent} fillOpacity="0.9" />
            <rect x="168" y="116" width="98" height="54" rx="2" fill={accent} fillOpacity="0.85" />
            <rect x="282" y="116" width="68" height="54" rx="2" fill={accent} fillOpacity="0.78" />
            <rect x="188" y="72" width="150" height="20" rx="2" fill={accent} fillOpacity="0.72" />
          </g>
        )}

        <rect x="0" y="190" width="420" height="30" fill={ground} />
      </svg>

      {/* Top pills */}
      <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
        <span className="rounded-full bg-[#FAF8F5]/95 px-3 py-1 text-xs font-semibold text-[#131A17] shadow-sm backdrop-blur">
          {home.tag}
        </span>
        <span className="rounded-full bg-black/45 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur">
          {home.neighborhood} · {home.zip}
        </span>
      </div>
    </div>
  );
}

export function HeroShowcase() {
  const [selectedId, setSelectedId] = useState<string>(FEATURED_HOMES[0].id);
  const activeHome =
    FEATURED_HOMES.find((h) => h.id === selectedId) ?? FEATURED_HOMES[0];

  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-x-hidden lg:h-dvh lg:overflow-hidden">
      {/* Subtle editorial ambient glow on the left */}
      <div className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#E8D9C5]/50 blur-3xl" />

      {/* Top Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pt-6 pb-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#131A17] text-[#FAF8F5]">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 10.5 12 3l9 7.5" />
              <path d="M5 9.5V20h14V9.5" />
              <path d="M9.5 20v-6h5v6" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="block font-serif text-xl font-semibold tracking-tight text-[#131A17]">
              Redwood &amp; Oak
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#6B746E]">
              Austin Realty
            </span>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-[#E5DDD1] bg-white/80 px-4 py-1.5 text-xs font-medium text-[#3E4742] shadow-2xs backdrop-blur sm:inline-flex">
          <span className="h-1.5 w-1.5 rounded-full bg-[#9E4A36]" />
          <span>
            This Month: Up to <strong className="text-[#131A17]">$15K</strong>{" "}
            Mueller closing credit + <strong className="text-[#131A17]">$650</strong>{" "}
            inspection credit
          </span>
        </div>

        <div className="hidden text-right text-xs text-[#5B655F] md:block">
          <p className="font-semibold text-[#131A17]">1408 S Congress Ave</p>
          <p>Austin, TX 78704</p>
        </div>
      </header>

      {/* Main Split Hero */}
      <main className="relative z-10 mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-6 py-4 lg:grid-cols-12 lg:gap-12">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#9E4A36]">
            <span>Austin, Texas</span>
            <span className="text-[#C8BFB2]">·</span>
            <span>Boutique Brokerage</span>
          </p>

          <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-[#131A17] sm:text-6xl lg:text-[4.1rem]">
            Modern Austin living, curated by locals.
          </h1>

          <p className="mt-5 max-w-lg text-base leading-relaxed text-[#525C56]">
            Explore hand-picked single-family homes, rooftop townhomes, and Hill
            Country estates across Zilker, Mueller, Cedar Park, and Lakeway—with
            private or live virtual tours 7 days a week.
          </p>

          {/* Interactive Neighborhood Selector */}
          <div className="mt-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#7A827D]">
              Active Portfolio — Select a neighborhood
            </p>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {FEATURED_HOMES.map((home) => {
                const isSelected = home.id === activeHome.id;
                return (
                  <button
                    key={home.id}
                    type="button"
                    onClick={() => setSelectedId(home.id)}
                    className={`cursor-pointer rounded-xl border px-3.5 py-2.5 text-left transition ${
                      isSelected
                        ? "border-[#131A17] bg-[#131A17] text-[#FAF8F5] shadow-sm"
                        : "border-[#E5DDD1] bg-white text-[#131A17] hover:border-[#9E4A36]/60"
                    }`}
                  >
                    <span className="block text-xs font-semibold">
                      {home.neighborhood}
                    </span>
                    <span
                      className={`mt-0.5 block text-[11px] ${
                        isSelected ? "text-[#D4D9D5]" : "text-[#6B746E]"
                      }`}
                    >
                      {home.shortPrice}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Minimal Trust Stats */}
          <div className="mt-8 grid max-w-md grid-cols-3 gap-6 border-t border-[#E8E2D9] pt-6">
            <div>
              <p className="font-serif text-3xl font-semibold text-[#131A17]">
                $420M+
              </p>
              <p className="mt-0.5 text-xs text-[#6B746E]">
                Austin volume closed
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-[#131A17]">
                24 hr
              </p>
              <p className="mt-0.5 text-xs text-[#6B746E]">
                Lender pre-approval
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl font-semibold text-[#131A17]">
                25–30d
              </p>
              <p className="mt-0.5 text-xs text-[#6B746E]">Typical closing</p>
            </div>
          </div>
        </div>

        {/* Right Spotlight Property Card — lifted slightly so bottom-right stays open for the voice widget */}
        <div className="lg:col-span-6 lg:pb-12">
          <div className="overflow-hidden rounded-3xl border border-[#E5DDD1] bg-white shadow-[0_24px_60px_-24px_rgba(19,26,23,0.18)]">
            <HomeElevation home={activeHome} />

            <div className="p-6">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="font-serif text-3xl font-semibold text-[#131A17]">
                    {activeHome.address}
                  </h2>
                  <p className="mt-0.5 text-sm text-[#5B655F]">
                    {activeHome.tagline}
                  </p>
                </div>
                <p className="shrink-0 font-serif text-3xl font-semibold text-[#9E4A36]">
                  {activeHome.price}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#EFEAE2] py-3.5 text-xs font-semibold text-[#2A332E]">
                <span>{activeHome.beds}</span>
                <span className="text-[#D4CBC0]">·</span>
                <span>{activeHome.baths}</span>
                <span className="text-[#D4CBC0]">·</span>
                <span>{activeHome.sqft}</span>
                <span className="text-[#D4CBC0]">·</span>
                <span className="text-[#6B746E]">{activeHome.hoa}</span>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[#5B655F]">
                <span>{activeHome.school}</span>
                <span className="font-semibold text-[#131A17]">
                  {activeHome.openHouse}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Bottom Strip — left-aligned only so bottom-right stays open for the Voice Agent */}
      <footer className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pb-6 pt-2 text-xs text-[#6B746E]">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span>
            <strong className="text-[#131A17]">Hours:</strong> Mon–Fri 9 AM – 7
            PM · Sat–Sun 10 AM – 5 PM CST
          </span>
          <span className="hidden text-[#D4CBC0] sm:inline">|</span>
          <span>
            Senior Advisor:{" "}
            <strong className="text-[#131A17]">Sarah Mitchell</strong> ·
            sarah@redwoodoakrealty.com
          </span>
        </div>
        {/* Right side intentionally left open for the floating voice widget & "Talk to us" callout */}
        <div className="hidden w-52 shrink-0 sm:block" aria-hidden="true" />
      </footer>
    </div>
  );
}
