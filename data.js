// ============================================================
// DATA.JS — Embedded Finance Data Visualization Portfolio
// All data extracted from: Bain & Company, Visa/VCA, Munich Re,
// Deloitte, PayPal Ventures / Sensing Report
// ============================================================

const DATA = {

  // ─── VIZ 1: "The $7 Trillion Shift" ─────────────────────────
  // Source: Bain & Company, "Embedded Finance: What It Takes to
  //         Prosper in the New Value Chain" (2022)
  trillionShift: {
    total2021: 2.6,   // $2.6 trillion in embedded finance transactions
    total2026: 7.0,   // $7+ trillion projected
    percentOfUS2021: 5,   // ~5% of total US financial transactions
    percentOfUS2026: 10,  // ~10% projected
    breakdown: [
      {
        segment: "Consumer Payments",
        value2021: 1.7,
        value2026: 3.5,
        unit: "T",
        color: "#4361ee"
      },
      {
        segment: "B2B Payments",
        value2021: 0.7,
        value2026: 2.6,
        unit: "T",
        color: "#4cc9f0"
      },
      {
        segment: "BNPL",
        value2021: 0.049,
        value2026: 0.265,
        unit: "T",
        color: "#f72585"
      },
      {
        segment: "PoS Lending",
        value2021: 0.043,
        value2026: 0.084,
        unit: "T",
        color: "#7209b7"
      },
      {
        segment: "B2B Lending",
        value2021: 0.012,
        value2026: 0.063,
        unit: "T",
        color: "#3a0ca3"
      },
      {
        segment: "Banking & Cards",
        value2021: 0.135,
        value2026: 0.75,
        unit: "T",
        color: "#06d6a0"
      }
    ],
    source: "Bain & Company / Bain Capital (2022)"
  },

  // ─── VIZ 2: "Revenue Explosion" ─────────────────────────────
  // Source: Bain & Company (2022) — Platform & enabler revenues
  revenueExplosion: {
    total2021: 22,  // $22 billion
    total2026: 51,  // $51 billion
    cagr: 19,       // 19% CAGR
    segments: [
      {
        name: "Consumer Payments",
        rev2021: 12,
        rev2026: 21,
        growth: 75,
        penetration2021: "15%",
        penetration2026: "29%",
        color: "#4361ee"
      },
      {
        name: "Banking & Cards",
        rev2021: 2,
        rev2026: 11,
        growth: 440,
        penetration2021: "2%",
        penetration2026: "9%",
        color: "#06d6a0"
      },
      {
        name: "PoS Lending",
        rev2021: 4.2,
        rev2026: 7.5,
        growth: 75,
        penetration2021: "<1%",
        penetration2026: "~1%",
        color: "#7209b7"
      },
      {
        name: "B2B Payments",
        rev2021: 1.9,
        rev2026: 6.7,
        growth: 252,
        penetration2021: "3%",
        penetration2026: "8%",
        color: "#4cc9f0"
      },
      {
        name: "BNPL",
        rev2021: 0.9,
        rev2026: 4.0,
        growth: 350,
        penetration2021: "3–4%",
        penetration2026: "10–12%",
        color: "#f72585"
      },
      {
        name: "B2B Lending",
        rev2021: 0.2,
        rev2026: 1.3,
        growth: 550,
        penetration2021: "3%",
        penetration2026: "15%",
        color: "#3a0ca3"
      }
    ],
    source: "Bain & Company / Bain Capital (2022)"
  },

  // ─── VIZ 3: "The Value Chain" ───────────────────────────────
  // Source: Bain & Company (2022) + Visa/VCA (2023)
  valueChain: {
    players: [
      {
        role: "Regulated Entity",
        aka: "Provider",
        description: "Licensed FI providing balance sheet, risk, and KYC",
        examples: ["Wells Fargo", "Goldman Sachs", "Jefferies", "BBVA"],
        color: "#4361ee",
        icon: "🏦"
      },
      {
        role: "Software Enabler",
        aka: "Enabler",
        description: "Tech + regulatory layer connecting providers to platforms",
        examples: ["Stripe", "Parafin", "Marqeta", "Galileo"],
        color: "#7209b7",
        icon: "⚙️"
      },
      {
        role: "Platform",
        aka: "Distributor",
        description: "Owns customer relationship, embeds finance into native journey",
        examples: ["Shopify", "Uber", "Toast", "Mindbody"],
        color: "#f72585",
        icon: "📱"
      },
      {
        role: "End Customer",
        aka: "User",
        description: "Consumer or business using embedded financial services",
        examples: ["SMBs", "Gig Workers", "Online Shoppers", "Restaurants"],
        color: "#06d6a0",
        icon: "👤"
      }
    ],
    flows: [
      { from: 0, to: 1, label: "APIs, Licensing, Balance Sheet" },
      { from: 1, to: 2, label: "Tech Integration, Compliance" },
      { from: 2, to: 3, label: "Seamless Financial Products" }
    ],
    useCases: [
      {
        name: "Shopify Balance",
        platform: "Shopify",
        enabler: "Stripe Treasury",
        provider: "Goldman Sachs",
        product: "Business bank account + debit card"
      },
      {
        name: "Uber Debit",
        platform: "Uber",
        enabler: "GoBank (Green Dot)",
        provider: "BBVA / Green Dot",
        product: "Driver debit account with cash back"
      },
      {
        name: "Mindbody Capital",
        platform: "Mindbody",
        enabler: "Parafin",
        provider: "Jefferies",
        product: "Cash advances for wellness businesses"
      },
      {
        name: "Apple Pay + Apple Card",
        platform: "Nike / Merchants",
        enabler: "Apple Pay",
        provider: "Goldman Sachs",
        product: "One-click checkout via Apple Card"
      }
    ],
    integrationModels: [
      { model: "Thin Stack", ownership: "Low", revenue: "0–30 bps", time: "<3 months", fte: "~1" },
      { model: "Hybrid", ownership: "Medium/High", revenue: "10–80 bps", time: "0–18+ months", fte: "3–20" },
      { model: "Full Stack", ownership: "High", revenue: "60–100 bps", time: "12–24+ months", fte: "20–30+" }
    ],
    source: "Bain & Company (2022), Visa Consulting & Analytics (2023)"
  },

  // ─── VIZ 4: "Embedded Insurance Timeline" ──────────────────
  // Source: Munich Re (2023)
  insuranceTimeline: {
    milestones: [
      {
        year: 1920,
        decade: "1920s",
        event: "First embedded car insurance",
        detail: "Chrysler partnered with Palmetto Fire Insurance to sell motor coverage at the point of car purchase.",
        color: "#4361ee"
      },
      {
        year: 1940,
        decade: "1940s",
        event: "First travel insurance over the counter",
        detail: "Travel insurance sold at New York International Airport — insurance at the point of departure.",
        color: "#4cc9f0"
      },
      {
        year: 1980,
        decade: "1980s",
        event: "Bancassurance emerges",
        detail: "First bancassurance product sold in France — banks begin distributing insurance products.",
        color: "#7209b7"
      },
      {
        year: 1990,
        decade: "1990s",
        event: "Models go online",
        detail: "Existing embedded insurance models migrate to digital channels as the internet expands.",
        color: "#f72585"
      },
      {
        year: 2010,
        decade: "2010s",
        event: "Retail embedded products multiply",
        detail: "Extended warranties, device protection, and e-commerce insurance products proliferate across online retail.",
        color: "#06d6a0"
      },
      {
        year: 2020,
        decade: "2020s+",
        event: "Digital-first, API-driven era",
        detail: "Over $500B GWP potential by 2030. Car-sharing coverage, gig worker insurance, parametric products — all embedded via APIs.",
        color: "#f8961e"
      }
    ],
    growthDrivers: [
      { driver: "Digitalization", category: "Technology" },
      { driver: "Advanced Pricing Methods", category: "Technology" },
      { driver: "External Data", category: "Technology" },
      { driver: "API Technology", category: "Technology" },
      { driver: "Consumer Preference", category: "Business" },
      { driver: "eCommerce Growth", category: "Business" },
      { driver: "Sharing Economy", category: "Business" },
      { driver: "Strategic Partnerships", category: "Business" }
    ],
    marketProjection: {
      potential2030: 500, // $500B+ GWP
      unit: "B",
      range: [
        { year: 2022, value: 60 },
        { year: 2023, value: 90 },
        { year: 2024, value: 130 },
        { year: 2025, value: 185 },
        { year: 2026, value: 250 },
        { year: 2027, value: 310 },
        { year: 2028, value: 370 },
        { year: 2029, value: 435 },
        { year: 2030, value: 500 }
      ]
    },
    source: "Munich Re — Insurance Solutions (November 2023)"
  },

  // ─── VIZ 5: "SaaS Revenue Transformation" ──────────────────
  // Source: Sensing Report / PayPal Ventures + SaaS Alliance
  saasTransformation: {
    companies: [
      {
        name: "Toast",
        fintechRevenue: 76,
        saasRevenue: 24,
        description: "Restaurant management platform where financial services drive 76% of total revenue.",
        color: "#f72585"
      },
      {
        name: "Shopify",
        fintechRevenue: 80,
        saasRevenue: 20,
        description: "E-commerce platform where embedded finance generates over 80% of total revenue.",
        color: "#06d6a0"
      }
    ],
    marketSize2030: 3.6, // $3.6 trillion (SaaS Alliance)
    globalEmbeddedFinance2029: 776, // $776 billion (VCA/Fintech Futures)
    globalCAGR: 23.9,
    consumerVsCommercialSplit: { consumer: 30, commercial: 70 },
    source: "PayPal Ventures / Sensing Report (2023), SaaS Alliance, Visa/VCA (2023)"
  }
};
