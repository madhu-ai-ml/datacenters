// AI datacenter & power grid build-out dataset.
// All figures are APPROXIMATE, rounded, and compiled from public reporting:
// LBNL (US Data Center Energy Usage Report, Dec 2024), IEA (Energy & AI, Apr 2025),
// EIA (annual capacity additions), LBNL "Queued Up", PJM auction results,
// company filings / announcements. Values from 2025 onward are estimates or
// projections and are flagged as such in the UI (PROJ_FROM).
// Fact-checked against public sources Nov 2026; see SOURCES.md.

const YEARS = { start: 2015, end: 2030 };
const PROJ_FROM = 2025; // values >= this year are estimates/projections

// ---- Time series ----------------------------------------------------------
const SERIES = {
  // US data center electricity use, TWh (LBNL). 2024+ central estimate, with band.
  usDC: {
    2015: 60, 2016: 62, 2017: 66, 2018: 76, 2019: 85, 2020: 100, 2021: 120,
    2022: 140, 2023: 176, 2024: 200, 2025: 235, 2026: 275, 2027: 330, 2028: 450,
  },
  usDCband: { // low / high projection envelope
    2024: [185, 215], 2025: [210, 265], 2026: [235, 330], 2027: [280, 450], 2028: [325, 580],
  },
  // Share of total US electricity consumed by data centers, %
  usShare: { 2015: 1.6, 2018: 1.9, 2020: 2.5, 2022: 3.4, 2023: 4.4, 2024: 4.9, 2025: 5.6, 2026: 6.4, 2027: 7.5, 2028: 9.0 },
  // Global data center electricity use, TWh (IEA base case)
  globalDC: {
    2015: 200, 2016: 210, 2017: 220, 2018: 240, 2019: 255, 2020: 270, 2021: 300,
    2022: 330, 2023: 370, 2024: 415, 2025: 460, 2026: 515, 2027: 590, 2028: 680,
    2029: 800, 2030: 945,
  },
  // Combined capex: Microsoft + Alphabet + Amazon + Meta, $B (calendar year)
  capex: {
    2015: 23, 2016: 32, 2017: 40, 2018: 64, 2019: 69, 2020: 93, 2021: 125,
    2022: 150, 2023: 151, 2024: 246, 2025: 400, 2026: 730, // 2026 = company guidance (~$720–745B)
  },
  // US utility-scale capacity additions, GW (EIA; 2025+ planned/estimated)
  additions: {
    2015: { gas: 6.0, wind: 8.6, solar: 7.5, nuclear: 0, battery: 0.1 },
    2016: { gas: 9.0, wind: 8.7, solar: 11.0, nuclear: 1.2, battery: 0.2 },
    2017: { gas: 9.0, wind: 7.0, solar: 8.0, nuclear: 0, battery: 0.1 },
    2018: { gas: 17.5, wind: 7.6, solar: 6.5, nuclear: 0, battery: 0.2 },
    2019: { gas: 8.0, wind: 9.1, solar: 7.0, nuclear: 0, battery: 0.2 },
    2020: { gas: 7.0, wind: 14.2, solar: 10.6, nuclear: 0, battery: 0.6 },
    2021: { gas: 7.4, wind: 14.0, solar: 13.4, nuclear: 0, battery: 3.1 },
    2022: { gas: 9.6, wind: 7.9, solar: 11.7, nuclear: 0, battery: 4.0 },
    2023: { gas: 8.6, wind: 6.6, solar: 18.4, nuclear: 1.1, battery: 6.4 },
    2024: { gas: 2.4, wind: 5.1, solar: 30.0, nuclear: 1.1, battery: 10.3 },
    2025: { gas: 4.4, wind: 6.2, solar: 27.2, nuclear: 0, battery: 15.0 },  // EIA: 53 GW total, most since 2002
    2026: { gas: 6.3, wind: 11.8, solar: 43.4, nuclear: 0, battery: 24.0 }, // EIA planned: record ~86 GW
  },
  // PJM capacity auction clearing price, $/MW-day (RTO), by delivery year start
  pjm: {
    2015: 136, 2016: 59, 2017: 120, 2018: 165, 2019: 100, 2020: 77, 2021: 140,
    2022: 50, 2023: 34, 2024: 29, 2025: 270, 2026: 329, 2027: 333, 2028: 325,
  },
  // US interconnection queue, active generation + storage, GW (LBNL Queued Up)
  // US average residential electricity price, cents/kWh (EIA)
  retail: {
    2015: 12.65, 2016: 12.55, 2017: 12.89, 2018: 12.87, 2019: 13.01, 2020: 13.15,
    2021: 13.66, 2022: 15.04, 2023: 16.00, 2024: 16.48, 2025: 17.30,
  },
  // Nvidia data center segment revenue, $B, by fiscal year mapped to the calendar
  // year it mostly covers (Nvidia FY2025 ended Jan 2025 → shown as 2024)
  nvidia: {
    2015: 0.34, 2016: 0.83, 2017: 1.93, 2018: 2.93, 2019: 2.98, 2020: 6.70,
    2021: 10.61, 2022: 15.01, 2023: 47.5, 2024: 115.2, 2025: 193.7,
  },
  // Grid Strategies: 5-year US peak-demand growth forecast, GW, by report year
  loadForecast: { 2022: 23, 2023: 38, 2024: 128, 2025: 166 },
  // Data centers' share of Ireland's metered electricity, % (CSO)
  irelandShare: { 2015: 5, 2021: 14, 2022: 18, 2023: 21, 2024: 22, 2025: 23 },
  // China data center electricity, TWh (IEA base case: ~100 TWh in 2024, +~175 TWh by 2030)
  chinaDC: { 2024: 100, 2025: 120, 2026: 145, 2027: 175, 2028: 205, 2029: 240, 2030: 277 },
  // Data centers' share of China's electricity, % (Rystad Energy)
  chinaShare: { 2024: 1.2, 2030: 2.3 },
  queue: {
    2020: 950, 2021: 1400, 2022: 2040, 2023: 2600, 2024: 2290, 2025: 2061,
  },
};

// Non-annual series (shown as categorical bars)
const TRANSMISSION = [ // miles of 345 kV+ lines completed per year (Grid Strategies / ACEG)
  { label: '2010–14 avg', v: 1700, y0: 2010, y1: 2014 },
  { label: '2015–19 avg', v: 645, y0: 2015, y1: 2019 },
  { label: '2020–23 avg', v: 350, y0: 2020, y1: 2023 },
  { label: '2024', v: 322, y0: 2024, y1: 2024, note: 'Original ACEG count; FERC data counting 500 kV lines too gives ~888 miles.' },
];
const TRANSMISSION_NEEDED = 5000; // DOE-based estimate of miles/year needed

const TURBINES = [ // GE Vernova gas equipment backlog + slot reservations, GW (company filings)
  { label: 'Q1 ’25', v: 50, y: 2025 }, { label: 'Q2 ’25', v: 55, y: 2025 },
  { label: 'Q3 ’25', v: 62, y: 2025 }, { label: 'Q4 ’25', v: 83, y: 2025 },
  { label: 'Q1 ’26', v: 100, y: 2026 }, { label: 'Q2 ’26', v: 116, y: 2026 },
  { label: 'Q3 ’26', v: 122, y: 2026 },
];
const GAS_COST = { // BloombergNEF combined-cycle cost & lead time
  cost2023: 1500, cost2025: 2157, lead2023: 3.5, lead2025: 5,
};
const WATER = { // LBNL 2024 report, US data centers, 2023
  directGal: 17, indirectGal: 211, growth2028: '2–4×',
};

const FUELS = [
  { key: 'gas', label: 'Natural gas', color: 'var(--f-gas)' },
  { key: 'wind', label: 'Wind', color: 'var(--f-wind)' },
  { key: 'solar', label: 'Solar', color: 'var(--f-solar)' },
  { key: 'nuclear', label: 'Nuclear', color: 'var(--f-nuclear)' },
  { key: 'battery', label: 'Battery storage', color: 'var(--f-battery)' },
];

// ---- Data center hubs: operating IT capacity over time (MW, rough) ---------
const HUBS = [
  { name: 'Northern Virginia (“Data Center Alley”)', lat: 39.0, lon: -77.49,
    mw: { 2015: 900, 2018: 1300, 2020: 1700, 2022: 2600, 2023: 3400, 2024: 4300, 2025: 5300, 2026: 6200, 2028: 8000, 2030: 10000 } },
  { name: 'Dallas–Fort Worth', lat: 32.85, lon: -96.95,
    mw: { 2015: 250, 2020: 450, 2022: 600, 2024: 900, 2026: 1500, 2030: 2800 } },
  { name: 'Phoenix', lat: 33.42, lon: -112.0,
    mw: { 2015: 150, 2020: 300, 2022: 500, 2024: 900, 2026: 1500, 2030: 3000 } },
  { name: 'Chicago', lat: 41.85, lon: -87.95,
    mw: { 2015: 250, 2020: 450, 2024: 800, 2026: 1100, 2030: 1800 } },
  { name: 'Atlanta', lat: 33.72, lon: -84.5,
    mw: { 2015: 120, 2020: 250, 2022: 350, 2024: 900, 2026: 1600, 2030: 3000 } },
  { name: 'Silicon Valley', lat: 37.37, lon: -121.95,
    mw: { 2015: 300, 2020: 400, 2024: 500, 2026: 550, 2030: 650 } },
  { name: 'Columbus, Ohio', lat: 40.0, lon: -82.85,
    mw: { 2015: 30, 2020: 150, 2024: 600, 2026: 1200, 2030: 2500 } },
  { name: 'Hillsboro / Portland', lat: 45.53, lon: -122.95,
    mw: { 2015: 100, 2020: 250, 2024: 500, 2026: 700, 2030: 1100 } },
  { name: 'Central Washington (Quincy)', lat: 47.23, lon: -119.85,
    mw: { 2015: 150, 2020: 250, 2024: 400, 2026: 550, 2030: 800 } },
  // International (shown in World view)
  { name: 'Dublin, Ireland', lat: 53.35, lon: -6.3, intl: true,
    note: 'Average load derived from CSO metered consumption (1.2 TWh in 2015 → 7.0 TWh in 2024).',
    mw: { 2015: 141, 2021: 480, 2023: 723, 2024: 796, 2025: 850 } },
  { name: 'Johor, Malaysia', lat: 1.55, lon: 103.65, intl: true,
    note: '~1.1 GW live in 1H 2026, third in Asia-Pacific; 0.7% vacancy (Knight Frank). Early years rough.',
    mw: { 2019: 30, 2021: 100, 2023: 300, 2025: 900, 2026: 1110 } },
  { name: 'Singapore', lat: 1.35, lon: 103.82, intl: true,
    note: 'Long-standing hub; new builds constrained by a 2019–2022 moratorium (approx. capacity).',
    mw: { 2015: 500, 2020: 900, 2024: 1000, 2026: 1100 } },
  { name: 'Tokyo, Japan', lat: 35.68, lon: 139.69, intl: true,
    note: 'Largest Asia-Pacific market by live capacity (approx.).',
    mw: { 2015: 600, 2020: 900, 2024: 1300, 2026: 1600 } },
  // China — "East Data, West Computing" national hubs (launched Feb 2022).
  // Ulanqab is the only hub with a published operating-capacity estimate; the rest
  // are shown as markers without size (nocap) because capacity isn't disclosed.
  { name: 'Ulanqab, Inner Mongolia (China)', lat: 41.0, lon: 113.1, intl: true,
    note: '~1.2 GW operational in 2025 (~800 MW used); 12.5 GW committed by mid-2026 (Goldman Sachs). Pre-2025 values rough.',
    mw: { 2016: 50, 2020: 300, 2023: 700, 2025: 1200, 2026: 1500 } },
  { name: 'Beijing–Tianjin–Hebei hub (Zhangjiakou)', lat: 40.77, lon: 114.88, intl: true, nocap: true, since: 2022,
    note: 'National computing hub serving Beijing; capacity not published.' },
  { name: 'Yangtze River Delta hub (Wuhu / Shanghai)', lat: 31.33, lon: 118.38, intl: true, nocap: true, since: 2022,
    note: 'National computing hub serving Shanghai and the Yangtze delta; capacity not published.' },
  { name: 'Greater Bay Area hub (Shaoguan)', lat: 24.8, lon: 113.6, intl: true, nocap: true, since: 2022,
    note: 'National computing hub serving Guangdong, Shenzhen and Hong Kong; capacity not published.' },
  { name: 'Chengdu–Chongqing hub', lat: 30.1, lon: 105.3, intl: true, nocap: true, since: 2022,
    note: 'National computing hub for southwest China; capacity not published.' },
  { name: 'Guizhou hub (Gui’an)', lat: 26.4, lon: 106.4, intl: true, nocap: true, since: 2022,
    note: 'Western hub; ~57 EFLOPS of compute at end-2024, >90% for AI (provincial data). MW not published.' },
  { name: 'Gansu hub (Qingyang)', lat: 35.7, lon: 107.64, intl: true, nocap: true, since: 2022,
    note: 'Western hub; described as still early-stage. Capacity not published.' },
  { name: 'Ningxia hub (Zhongwei)', lat: 37.5, lon: 105.19, intl: true, nocap: true, since: 2022,
    note: 'Western hub; described as still early-stage. Capacity not published.' },
];

// ---- Named projects ---------------------------------------------------------
// kind: 'dc' (AI campus) or a fuel key. ann = year announced / construction start,
// on = first power / operation. mw = headline planned capacity (approx).
const PROJECTS = [
  // AI data center campuses
  { kind: 'dc', power: 'mixed', powerNote: 'Utility grid (MLGW/TVA) plus on-site gas turbines.', name: 'xAI Colossus', place: 'Memphis, TN', lat: 35.06, lon: -90.04, mw: 300, ann: 2024, on: 2024,
    note: '~100k GPUs stood up in ~122 days; expanded to ~200k GPUs in 2025.' },
  { kind: 'dc', confirmed: true, power: 'gas', link: 'xAI Southaven gas plant', powerNote: 'No utility power as of mid-2026: ~59 temporary turbines; a ~1.2 GW gas plant permitted in Southaven, MS.', name: 'xAI Colossus 2', place: 'Memphis, TN area', lat: 34.99, lon: -89.88, mw: 1000, ann: 2025, on: 2026,
    note: 'Running since Jan 2026, mostly on on-site gas turbines; independent estimates put it near ~1 GW by mid-2026.' },
  { kind: 'dc', power: 'mixed', powerNote: 'ERCOT grid plus ~360 MW of on-site gas turbines (developer calls them backup).', name: 'Stargate – Abilene', place: 'Abilene, TX', lat: 32.45, lon: -99.73, mw: 1200, ann: 2024, on: 2025,
    note: 'OpenAI / Oracle / Crusoe flagship; first buildings live 2025, ~75% delivered by Sept 2026.' },
  { kind: 'dc', name: 'Stargate – Shackelford County', place: 'Shackelford Co., TX', lat: 32.72, lon: -99.35, mw: 1400, ann: 2025, on: 2027,
    note: 'Vantage campus tied to Oracle; one of five Stargate sites announced Sept 2025.' },
  { kind: 'dc', power: 'grid', powerNote: 'SB Energy (SoftBank) developing the power infrastructure.', name: 'Stargate – Milam County', place: 'Milam Co., TX', lat: 30.8, lon: -96.98, mw: 1000, ann: 2025, on: 2027,
    note: 'Announced Sept 2025 (approx. capacity).' },
  { kind: 'dc', name: 'Stargate – Doña Ana County', place: 'Doña Ana Co., NM', lat: 32.3, lon: -106.8, mw: 1000, ann: 2025, on: 2027,
    note: 'Announced Sept 2025 (approx. capacity).' },
  { kind: 'dc', name: 'Stargate – Lordstown', place: 'Lordstown, OH', lat: 41.17, lon: -80.86, mw: 600, ann: 2025, on: 2026,
    note: 'Announced Sept 2025 (approx. capacity).' },
  { kind: 'dc', name: 'Stargate – Saline Township', place: 'Saline Twp., MI', lat: 42.17, lon: -83.78, mw: 1000, ann: 2025, on: 2027,
    note: 'Announced Oct 2025 (approx. capacity).' },
  { kind: 'dc', confirmed: true, power: 'mixed', powerNote: 'Grid (AEP Ohio) plus on-site gas generation.', name: 'Meta Prometheus', place: 'New Albany, OH', lat: 40.08, lon: -82.8, mw: 1000, ann: 2025, on: 2026,
    note: 'Meta’s first ~1 GW AI training cluster.' },
  { kind: 'dc', power: 'gas', link: 'Entergy gas plants for Hyperion', powerNote: 'Three new Entergy gas plants (2.26 GW), plus a 500 kV line and up to 1.5 GW of solar.', name: 'Meta Hyperion', place: 'Richland Parish, LA', lat: 32.4, lon: -91.75, mw: 2000, ann: 2024, on: 2028,
    note: 'Planned to scale toward ~5 GW over time.' },
  { kind: 'dc', confirmed: true, power: 'grid', powerNote: 'We Energies grid; the utility is adding new gas and solar.', name: 'Microsoft Fairwater', place: 'Mount Pleasant, WI', lat: 42.7, lon: -87.92, mw: 1000, ann: 2024, on: 2026,
    note: 'On the former Foxconn site; first facility fully operational June 2026, second due 2028 (approx. capacity).' },
  { kind: 'dc', power: 'grid', powerNote: 'NIPSCO grid service.', name: 'Amazon Project Rainier', place: 'New Carlisle, IN', lat: 41.7, lon: -86.5, mw: 2200, ann: 2024, on: 2025,
    note: 'AWS Trainium2 cluster for Anthropic; opened Oct 2025 (2.2 GW is the full-build press estimate).' },
  { kind: 'dc', power: 'nuclear', link: 'Susquehanna nuclear plant', powerNote: 'Next to the Susquehanna nuclear plant; 1.92 GW Talen–Amazon power deal (2025) moved it to a grid-connected setup.', name: 'AWS Susquehanna campus', place: 'Salem Twp., PA', lat: 41.16, lon: -76.02, mw: 960, ann: 2024, on: 2024,
    note: 'Bought from Talen in 2024; co-located with the Susquehanna nuclear plant.' },

  // International AI campuses (World view)
  { kind: 'dc', name: 'Stargate UAE', place: 'Abu Dhabi, UAE', lat: 24.45, lon: 54.6, mw: 1000, ann: 2025, on: 2026, intl: true,
    note: '1 GW cluster (G42 / OpenAI / Oracle / Nvidia); first 200 MW slated for 2026.' },
  { kind: 'dc', name: 'Narvik AI campus (ex-Stargate Norway)', place: 'Narvik, Norway', lat: 68.44, lon: 17.43, mw: 230, ann: 2025, on: 2027, intl: true,
    note: 'Nscale / Aker hydro-powered site; announced as Stargate Norway (2025), taken over by Microsoft in 2026. Online date approx.' },
  { kind: 'dc', name: 'YTL Kulai campus', place: 'Johor, Malaysia', lat: 1.66, lon: 103.6, mw: 500, ann: 2024, on: 2026, intl: true,
    note: '215 MW due by end-2026; 500 MW committed by end-2027; campus planned to reach 1.2 GW.' },
  { kind: 'dc', name: 'Envision Galaxy AI campus', place: 'Ulanqab, Inner Mongolia', lat: 40.95, lon: 113.25, mw: 2000, ann: 2025, on: 2026, intl: true, confirmed: true,
    power: 'renewable', powerNote: 'Dedicated wind and storage; ~3 GW grid connection reported.',
    note: 'Planned >2 GW with room for up to ~1M AI accelerators; began operations Aug 2026.' },
  { kind: 'dc', name: 'VNET Ulanqab (Bayin) campus', place: 'Ulanqab, Inner Mongolia', lat: 41.08, lon: 112.95, mw: 700, ann: 2025, on: 2027, intl: true,
    note: 'Largest planned single campus in Epoch AI’s China tracker; tenant reportedly ByteDance (unconfirmed).' },
  { kind: 'dc', name: 'Huawei Wuhu campus', place: 'Wuhu, Anhui', lat: 31.25, lon: 118.5, mw: 457, ann: 2025, on: 2027, intl: true,
    note: 'Planned capacity per Epoch AI tracker; timing approximate.' },

  // Generation
  { kind: 'nuclear', name: 'Susquehanna nuclear plant', place: 'Salem Twp., PA', lat: 41.09, lon: -76.15, mw: 2500, ann: 1983, on: 1983, existing: true,
    note: 'Existing 2.5 GW plant (1983) now supplying an Amazon data center campus.' },
  { kind: 'gas', name: 'xAI Southaven gas plant', place: 'Southaven, MS', lat: 34.97, lon: -89.99, mw: 1200, ann: 2025, on: 2026,
    note: 'Temporary turbines powering Colossus 2; ~1.2 GW plant permitted March 2026.' },
  { kind: 'nuclear', name: 'Vogtle Units 3 & 4', place: 'Waynesboro, GA', lat: 33.14, lon: -81.76, mw: 2234, ann: 2013, on: 2023,
    note: 'First new US reactors built from scratch in decades (U3 2023, U4 2024).' },
  { kind: 'nuclear', name: 'Crane Clean Energy Center (TMI-1 restart)', place: 'Middletown, PA', lat: 40.15, lon: -76.72, mw: 835, ann: 2024, on: 2027,
    note: 'Backed by a 20-year Microsoft deal; 2027 target at risk from PJM transmission delays.' },
  { kind: 'nuclear', name: 'Palisades restart', place: 'Covert, MI', lat: 42.32, lon: -86.31, mw: 800, ann: 2023, on: 2026,
    note: 'Would be the first US reactor to restart after shutdown; slipped from 2025, still pending as of mid-2026.' },
  { kind: 'nuclear', name: 'Duane Arnold restart', place: 'Palo, IA', lat: 42.1, lon: -91.78, mw: 615, ann: 2025, on: 2029,
    note: 'NextEra restart backed by a 25-year Google deal and a $1.9B DOE loan; targeted by early 2029.' },
  { kind: 'nuclear', name: 'Kairos Hermes 2 (Google SMR)', place: 'Oak Ridge, TN', lat: 35.93, lon: -84.31, mw: 50, ann: 2024, on: 2030,
    note: 'First unit of Google’s 500 MW small modular reactor deal.' },
  { kind: 'nuclear', name: 'X-energy Cascade (Amazon SMR)', place: 'Richland, WA', lat: 46.47, lon: -119.33, mw: 320, ann: 2024, on: 2030,
    note: 'Amazon-backed Xe-100 SMRs with Energy Northwest.' },
  { kind: 'gas', name: 'Homer City Energy Campus', place: 'Homer City, PA', lat: 40.51, lon: -79.19, mw: 4400, ann: 2025, on: 2028,
    note: 'Former coal plant site; first GE Vernova turbines set Sept 2026, first power early 2028.' },
  { kind: 'gas', name: 'Entergy gas plants for Hyperion', place: 'Louisiana (approx. location)', lat: 32.1, lon: -91.3, mw: 2262, ann: 2025, on: 2029,
    note: 'Three 754 MW plants approved Aug 2025; online late 2028–2029.' },
  { kind: 'solar', name: 'Edwards & Sanborn', place: 'Kern County, CA', lat: 35.0, lon: -118.1, mw: 875, ann: 2021, on: 2023,
    note: 'Largest US solar+storage project at completion (~3.3 GWh battery).' },
  { kind: 'solar', name: 'Gemini Solar + Storage', place: 'Clark County, NV', lat: 36.6, lon: -114.8, mw: 690, ann: 2020, on: 2024,
    note: '690 MW solar with 380 MW battery storage.' },
  { kind: 'wind', confirmed: true, name: 'SunZia Wind', place: 'Central New Mexico', lat: 34.25, lon: -105.6, mw: 3500, ann: 2023, on: 2026,
    note: 'Largest wind project in the US; began commercial operation June 2026.' },
  { kind: 'battery', name: 'Moss Landing Energy Storage', place: 'Monterey County, CA', lat: 36.8, lon: -121.78, mw: 750, ann: 2019, on: 2021,
    note: 'Was the world’s largest battery; damaged by fire in Jan 2025.' },
];

// ---- Transmission lines -----------------------------------------------------
const LINES = [
  { name: 'SunZia Transmission (HVDC)', mw: 3000, ann: 2023, on: 2026,
    coords: [[-105.85, 34.3], [-108.5, 33.4], [-111.55, 32.9]],
    note: '~550 miles, New Mexico wind to Arizona / California; fully operational June 2026.' },
  { name: 'Champlain Hudson Power Express', mw: 1250, ann: 2022, on: 2026,
    coords: [[-73.4, 45.0], [-73.45, 43.5], [-73.9, 42.0], [-73.95, 40.75]],
    note: 'Buried HVDC line bringing Québec hydropower to NYC; in service May 2026.' },
  { name: 'Greenlink West', mw: 2000, ann: 2024, on: 2027,
    coords: [[-115.15, 36.2], [-117.5, 37.8], [-119.8, 39.5]],
    note: 'NV Energy 525 kV line, Las Vegas to Reno; delayed to May 2027.' },
  { name: 'TransWest Express', mw: 3000, ann: 2023, on: 2031,
    coords: [[-107.2, 41.6], [-112.6, 39.3], [-114.9, 36.1]],
    note: 'Wyoming wind to the Desert Southwest; construction began 2023, first elements 2031.' },
  { name: 'Grain Belt Express (planned)', mw: 5000, ann: 2026, on: 2031,
    coords: [[-99.9, 37.75], [-94.6, 39.0], [-91.5, 39.1], [-87.6, 39.5]],
    note: '~800-mile HVDC from Kansas; lost its $4.9B DOE loan guarantee in 2025; timeline uncertain.' },
];

// ---- Milestones -------------------------------------------------------------
const EVENTS = {
  2015: ['Hyperscale cloud build-out accelerates; US data centers use ~1.8% of US power.'],
  2016: ['Watts Bar 2 comes online — the last US reactor started in the 20th century.'],
  2017: ['“Attention Is All You Need” introduces the Transformer.'],
  2018: ['US data centers consume ~76 TWh, ~1.9% of US electricity (LBNL).',
         'Gas leads US capacity additions at ~17 GW.'],
  2019: ['Interconnection queues pass ~800 GW as renewables pile in.'],
  2020: ['GPT-3 trained; pandemic drives a surge in cloud demand.',
         'Wind additions peak at a record ~14 GW.'],
  2021: ['Moss Landing battery expands; US battery additions top 3 GW.'],
  2022: ['China launches “East Data, West Computing”: 8 national computing hubs, steering data centers to the power-rich west (Feb).',
         'Dominion warns it may not serve new data centers in eastern Loudoun County until ~2026.',
         'US export controls restrict sales of advanced AI chips to China (Oct).',
         'ChatGPT launches (Nov 30).'],
  2023: ['Nvidia H100 shipments ramp; AI training clusters scale to tens of thousands of GPUs.',
         'Vogtle Unit 3 enters service.',
         'US data centers reach ~176 TWh, ~4.4% of US electricity (LBNL).',
         'Interconnection queue peaks near ~2,600 GW.',
         'Data centers use 21% of Ireland’s electricity.',
         'Only ~55 miles of new 345 kV+ transmission reported built (later revised up).'],
  2024: ['Vogtle Unit 4 enters service.',
         'Amazon buys Talen’s Susquehanna data center campus next to a nuclear plant.',
         'xAI brings up Colossus in Memphis in ~4 months.',
         'Microsoft signs a deal to restart Three Mile Island Unit 1.',
         'Google (Kairos) and Amazon (X-energy) sign the first big SMR deals.',
         'PJM capacity price jumps ~9× to ~$270/MW-day for 2025/26.',
         'Solar adds a record ~30 GW in the US.'],
  2025: ['Stargate announced: up to $500B for OpenAI AI infrastructure (Jan).',
         'IEA projects global data center demand roughly doubling to ~945 TWh by 2030.',
         'PJM capacity auction clears at the ~$329/MW-day cap for 2026/27.',
         'Big-4 hyperscaler capex approaches ~$400B (est.).',
         'Five new Stargate sites announced in TX, NM, OH and the Midwest.',
         'US adds ~53 GW of capacity, the most since 2002 (EIA).',
         'Gas plant costs hit ~$2,157/kW and lead times ~5 years as turbines sell out (BNEF).',
         'China orders large new data centers to be built only inside its national hubs (Apr).',
         'Utilities’ 5-year load-growth forecast reaches 166 GW — 7× the 2022 figure.',
         'US residential power averages 17.3¢/kWh, up ~5% in a year.'],
  2026: ['xAI Colossus 2 runs as the first ~gigawatt-class training cluster (Jan).',
         'Champlain Hudson (May) and SunZia (June) enter service.',
         'Microsoft Fairwater Wisconsin fully operational (June).',
         'Big-4 2026 capex guidance climbs to ~$720–745B.',
         'EIA expects a record ~86 GW of new US capacity (planned).',
         'GE Vernova’s gas turbine backlog + reservations reaches 122 GW.',
         'Johor, Malaysia passes ~1.1 GW live; Stargate Norway handed to Microsoft.',
         'Ulanqab, Inner Mongolia reaches ~12.5 GW of committed data center capacity (Goldman Sachs).'],
  2027: ['Crane (TMI-1) restart targeted — at risk from transmission delays.',
         'Greenlink West targeted for May.',
         'PJM 2027/28 capacity clears at the cap (~$333/MW-day).'],
  2028: ['Homer City gas campus targets first power.',
         'Meta Hyperion ramping toward 2 GW by 2030.',
         'PJM 2028/29 clears at the cap again ($325/MW-day).',
         'LBNL projects US data centers at 6.7–12% of US electricity (325–580 TWh).'],
  2029: ['Duane Arnold restart targeted (early 2029).', 'Entergy’s Hyperion gas plants complete.'],
  2030: ['IEA base case: global data centers ~945 TWh — about Japan’s total consumption today.',
         'First Google/Amazon SMRs targeted.'],
};
