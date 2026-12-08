/* =========================================================================
   SKILLS RADAR, SHARED DATA

   Every page on the site reads from this one file. Edit here and all
   pages update at once. Keep the commas between entries.
   ========================================================================= */

/* ---------- 0. DATA STAMP ----------------------------------------------
   When the data in THIS FILE was last reviewed or changed. The site shows
   this, not today's date, so a stale site looks stale.

   Update it by hand when you edit anything below. The sync job updates it
   automatically when it commits a change.
   ----------------------------------------------------------------------- */

const DATA_UPDATED = "2026-12-08";
const DATA_SOURCE  = "hand";   // "hand" or "sync"

/* ---------- 1. OCCUPATIONAL ROUTES -------------------------------------
   The 15 Skills England routes. "terms" are the words people actually
   type when they mean that route, add to them freely to improve search.
   ----------------------------------------------------------------------- */

const ROUTES = {
  "agriculture": {
    label: "Agriculture, environmental and animal care",
    terms: ["agriculture","farming","farm","horticulture","landscaping","forestry","arboriculture","trees","animal","animal care","veterinary","vet","equine","land","environmental","conservation","countryside","gamekeeping","floristry","fishing"],
    tlevels: ["Agriculture, Land Management and Production (in development)"]
  },
  "business-administration": {
    label: "Business and administration",
    terms: ["business","business admin","business administration","admin","administration","administrator","office","pa","personal assistant","executive assistant","hr","human resources","people","payroll","governance","team leader","operations","operations manager","business improvement","improvement practitioner","project management","management","manager","coaching","secretarial","clerical","reception"],
    tlevels: ["Management and Administration"]
  },
  "care-services": {
    label: "Care services",
    terms: ["care","adult care","social care","care worker","support worker","children","young people","youth","residential","domiciliary","housing","community","safeguarding","family","lead practitioner"],
    tlevels: ["Social Care (from September 2028)","Care Services (announced)"]
  },
  "catering-hospitality": {
    label: "Catering and hospitality",
    terms: ["catering","hospitality","chef","cook","kitchen","food","beverage","bakery","baker","pastry","hotel","restaurant","bar","barista","events","food and beverage","cleaning","hygiene"],
    tlevels: []
  },
  "construction": {
    label: "Construction and the built environment",
    terms: ["construction","building","built environment","bricklaying","bricklayer","carpentry","carpenter","joiner","plastering","plasterer","plumbing","plumber","electrician","electrical install","heating","heat pump","low carbon heating","retrofit","insulation","roofing","scaffolding","surveying","surveyor","quantity surveyor","civil engineering","groundwork","painter","decorator","flooring","steeplejack","stonemason","thatcher","site","architecture","building services","facilities management","facilities"],
    tlevels: ["Design, Surveying and Planning for Construction","Building Services Engineering for Construction","Onsite Construction"]
  },
  "creative-design": {
    label: "Creative and design",
    terms: ["creative","design","designer","media","broadcast","production","film","tv","television","games","vfx","visual effects","animation","fashion","textiles","furniture","craft","jewellery","interior","interior design","journalism","journalist","publishing","photography","photographer","advertising","scenic","costume","theatre","music","print"],
    tlevels: ["Craft and Design","Media, Broadcast and Production"]
  },
  "digital": {
    label: "Digital",
    terms: ["digital","it","tech","technology","software","developer","development","coding","programmer","data","data analyst","data engineer","database","cyber","cyber security","security","network","networking","infrastructure","support technician","service desk","ai","artificial intelligence","machine learning","automation","cloud","devops","product manager","ux","accessibility","forensics","digital marketer"],
    tlevels: ["Digital Data Analytics","Digital Software Development","Digital Support and Security"]
  },
  "education-early-years": {
    label: "Education and early years",
    terms: ["education","teaching","teacher","teaching assistant","classroom","school","early years","childcare","nursery","learning","learning support","skills mentor","learning and skills","assessor","tutor","trainer","further education","sen","send","learning designer","playworker","outdoor learning"],
    tlevels: ["Education and Early Years"]
  },
  "engineering-manufacturing": {
    label: "Engineering and manufacturing",
    terms: ["engineering","engineer","manufacturing","mechanical","electrical engineering","maintenance","maintenance technician","fitter","welding","welder","fabrication","machining","machinist","cnc","aerospace","aircraft","automotive","marine","maritime","rail engineering","nuclear","battery","polymer","robotics","mechatronics","toolmaking","metrology","process","production","quality","assembly","technician","space"],
    tlevels: ["Design and Development for Engineering and Manufacturing","Maintenance, Installation and Repair for Engineering and Manufacturing","Engineering, Manufacturing, Processing and Control"]
  },
  "hair-beauty": {
    label: "Hair and beauty",
    terms: ["hair","hairdressing","hairdresser","barbering","barber","beauty","beautician","salon","nails","aesthetics","spa","holistic","wellbeing therapy","make-up","makeup"],
    tlevels: []
  },
  "health-science": {
    label: "Health and science",
    terms: ["health","healthcare","nhs","nursing","nurse","nursing associate","midwife","midwifery","doctor","dental","dentist","dental nurse","hygienist","pharmacy","pharmacist","paramedic","ambulance","therapy","physiotherapy","occupational therapy","optical","optician","orthoptist","science","laboratory","lab","biomedical","clinical","mortuary","psychology","psychotherapy","allied health","public health"],
    tlevels: ["Health","Science","Healthcare Science (enrolments ceased)"]
  },
  "legal-finance-accounting": {
    label: "Legal, finance and accounting",
    terms: ["legal","law","solicitor","barrister","paralegal","conveyancing","probate","costs lawyer","finance","financial","accounting","accountant","accountancy","tax","taxation","audit","auditor","insurance","banking","actuarial","compliance","credit","investment","financial planner"],
    tlevels: ["Accounting","Finance (last enrolments September 2026)","Legal Services"]
  },
  "protective-services": {
    label: "Protective services",
    terms: ["police","policing","fire","firefighter","security","protective security","security operative","armed forces","military","prison","custody","detention","probation","emergency","resilience","anti-social behaviour","community safety","intelligence","border","investigator"],
    tlevels: []
  },
  "sales-marketing-procurement": {
    label: "Sales, marketing and procurement",
    terms: ["sales","selling","marketing","marketer","multi-channel marketer","digital marketing","procurement","buying","buyer","supply chain","purchasing","retail","customer service","advertising","communications","market research","merchandising","estate agent"],
    tlevels: ["Marketing"]
  },
  "transport-logistics": {
    label: "Transport and logistics",
    terms: ["transport","logistics","driving","driver","hgv","lgv","bus","coach","van","urban driver","warehouse","warehousing","distribution","rail","railway","train","aviation","airport","flight","maritime","port","shipping","traffic","removals","delivery","fleet"],
    tlevels: []
  }
};

/* ---------- 2. THE FEED ------------------------------------------------
   category : "funding-rules" | "levy" | "t-levels" | "standard"
   status   : "updated" | "upcoming" | "in-review"
   urgency  : "high" (red) | "medium" (amber) | "low" (green)
   pinned   : true keeps it in the Priority group
   route    : a key from ROUTES, or "" if it applies to every route
   article  : an id from ARTICLES below, or "" if there's no article yet
   ----------------------------------------------------------------------- */

const UPDATES = [
  {
    date: "2026-12-07",
    title: "Customer Service Practitioner revised, funding band still to be set",
    tag: { label: "Band pending", tone: "money" },
    category: "standard", route: "business-administration",
    standard: "Customer Service Practitioner, Level 2 (ST0072)", article: "customer-service-revision",
    status: "in-review", urgency: "medium", pinned: false,
    summary: "A revised standard and assessment plan are published for information only. There is no funding band and no start date yet, and AELP says the band is waiting on ministers as part of the review commissioned in June. Keep starting on version 1.1 at £3,500 until a switchover date is published.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/st0072-in-revision"
  },
  {
    date: "2026-12-07",
    title: "Customer Service Specialist revised, funding band still to be set",
    tag: { label: "Band pending", tone: "money" },
    category: "standard", route: "sales-marketing-procurement",
    standard: "Customer Service Specialist, Level 3 (ST0071)", article: "customer-service-revision",
    status: "in-review", urgency: "medium", pinned: false,
    summary: "Same position as the Level 2. A revised standard and assessment plan are published for information only, with no funding band or start date set. Version 1.3 at £4,000 stays open for new starts until a switchover date is published.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/st0071-in-revision"
  },
  {
    date: "2026-11-17",
    title: "Milburn review puts apprenticeships at the centre of the NEET plan",
    tag: { label: "Review", tone: "new" },
    category: "funding-rules", route: "", standard: "", article: "milburn-review",
    status: "updated", urgency: "high", pinned: true,
    summary: "Alan Milburn's final review wants the NEET rate down from about 1 in 8 to around 5% by 2036, and names apprenticeships the biggest education and skills priority. Under-25 starts would rise from about 172,000 to 270,000 a year by 2036/37. These are recommendations to government, so no funding rule changes today.",
    url: "https://www.gov.uk/government/publications/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation"
  },
  {
    date: "2026-11-17",
    title: "Proposed: every pound of Levy on apprenticeships, over-25s cut by a quarter",
    tag: { label: "Proposal", tone: "warn" },
    category: "levy", route: "", standard: "", article: "milburn-review",
    status: "in-review", urgency: "high", pinned: false,
    summary: "Milburn wants the apprenticeship budget set at the full value of Levy receipts, with the Treasury topslice of about £460m removed. Under-25s would be fully funded from the Levy whatever the employer size. Government funding for apprentices aged 25 and over would be cut by 25%, possibly to a 50% contribution by 2031/32.",
    url: "https://www.gov.uk/government/publications/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation"
  },
  {
    date: "2026-11-17",
    title: "Proposed: £2,500 hiring payment, open to levy payers",
    tag: { label: "Proposal", tone: "money" },
    category: "funding-rules", route: "", standard: "", article: "milburn-review",
    status: "in-review", urgency: "medium", pinned: false,
    summary: "The £2,000 payment for hiring a 16 to 24 year-old apprentice would rise to £2,500 and open to levy payers, with a new £2,000 incentive for providers. A separate £3,000 is proposed for hiring a young person NEET for six months. None of it is confirmed, so the current £2,000 rules still apply.",
    url: "https://www.gov.uk/government/publications/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation"
  },
  {
    date: "2026-10-19",
    title: "Industry commits to tens of thousands of apprenticeships a year",
    tag: { label: "New commitments", tone: "new" },
    category: "funding-rules", route: "", standard: "", article: "jobs-plans",
    status: "updated", urgency: "medium", pinned: true,
    summary: "Four sector jobs plans landed in three days. Professional and business services committed to 22,400 new apprenticeships a year for under-25s over five years. Construction committed to 40,000 placements a year. Defence will take apprenticeships to at least 14,000 a year by 2035. The digital and technologies plan followed on 21 October. Advanced manufacturing and creative industries are still to come.",
    url: "https://www.gov.uk/government/news/over-100000-job-and-training-opportunities-a-year-to-give-young-people-a-route-into-britains-growth-industries-as-part-of-industrial-strategy"
  },
  {
    date: "2026-10-22",
    title: "Skills England misses its own deadline on assessment reform",
    tag: { label: "Reform delayed", tone: "warn" },
    category: "funding-rules", route: "", standard: "", article: "assessment-reform-slips",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Skills England set itself August 2026 to review all 700 or so apprenticeship standards. Around 270 reformed assessment plans have been published. The agency says it has adapted the pace of change, which awarding organisations and employers heard about after the deadline rather than before it.",
    url: "https://feweek.co.uk/frustration-at-skills-englands-apprenticeship-review-slowdown/"
  },
  {
    date: "2026-06-30",
    title: "£3,000 Youth Jobs Grant, and it is not the apprenticeship one",
    tag: { label: "New payment", tone: "money" },
    category: "funding-rules", route: "", standard: "", article: "youth-jobs-grant",
    status: "updated", urgency: "medium", pinned: false,
    summary: "A separate DWP grant of £3,000 for hiring an 18 to 24 year old who has been out of work and on Universal Credit for six months. Different department, different eligibility, Great Britain rather than England, and nothing to do with the apprenticeship hiring payment. It runs to October 2028 and the caps on how many you can claim catch smaller employers out.",
    url: "https://www.gov.uk/government/publications/youth-jobs-grant/youth-jobs-grant-grant-guidance"
  },
  {
    date: "2026-10-28",
    title: "Apprentices to be required on large government projects",
    tag: { label: "New requirement", tone: "new" },
    category: "funding-rules", route: "", standard: "", article: "apprentices-public-projects",
    status: "upcoming", urgency: "medium", pinned: false,
    summary: "Reported in the Budget: at least 3% of the workforce on large government construction and infrastructure projects must be apprentices. A National Procurement Policy Statement is to be laid before Parliament in March 2027 prioritising high quality jobs, fair pay and skills. It stacks with the social value weighting on contracts over \u00a35m, which already rose from 10% to 20%. Single-sourced at the time of writing, so check the Budget document before acting on the number.",
    url: "https://www.fenews.co.uk/fe-voices/budget-2026-what-the-chancellor-announced-for-skills-apprenticeships-and-young-people/"
  },
  {
    date: "2026-10-28",
    title: "Budget 2026: no new funding rules, one real change",
    tag: { label: "Budget", tone: "money" },
    category: "funding-rules", route: "", standard: "", article: "budget-2026",
    status: "updated", urgency: "medium", pinned: true,
    summary: "Nothing in the Budget changes what you can claim. The \u00a3100m for mayoral apprenticeship brokerage was confirmed rather than announced, spread across 2027/28 and 2028/29 and taking the pilots from 7 areas to all 14. The Union Learning Fund returns at \u00a315m a year from 2027/28 and the Jobs Guarantee extends to 22 to 24 year olds. T-Levels were not mentioned at all, and the DfE capital budget falls from \u00a38.1bn to \u00a37.5bn from 2027/28.",
    url: "https://www.fenews.co.uk/fe-voices/budget-2026-what-the-chancellor-announced-for-skills-apprenticeships-and-young-people/"
  },
  {
    date: "2026-09-17",
    title: "V Levels confirmed for September 2027, three subjects first",
    tag: { label: "New qualification", tone: "new" },
    category: "t-levels", route: "", standard: "", article: "v-levels",
    status: "updated", urgency: "high", pinned: true,
    summary: "The post-16 pathways implementation plan was updated on 17 September and V Levels now have dates. First teaching is September 2027 in education, accounting and finance, and digital systems and data, with further subjects in 2028, 2029 and 2030. They are 360 guided learning hours, the same scale as an A Level, and carry matching UCAS tariff points for grades A* to E from September 2026.",
    url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan"
  },
  {
    date: "2026-09-17",
    title: "T Level roadmap reshuffled, four subject areas pushed back",
    tag: { label: "Dates moved", tone: "warn" },
    category: "t-levels", route: "", standard: "", article: "t-level-roadmap",
    status: "updated", urgency: "medium", pinned: false,
    summary: "The final finance T Level cohort started this September. Social care and sport, physical activity and health arrive in 2028. Catering and hospitality moves to 2029, hair and beauty to 2030, and creative and design from 2029 to 2030. Digital T Levels gain AI content with revised specifications before 2027/28.",
    url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan"
  },
  {
    date: "2026-09-17",
    title: "Level 2 rebuilt around Foundation and Occupational Certificates",
    tag: { label: "Level 2 reform", tone: "info" },
    category: "t-levels", route: "", standard: "", article: "level-2-certificates",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Two new level 2 routes are confirmed for first teaching in September 2027. Foundation Certificates run one year at 240 to 300 guided learning hours for progression to level 3. Occupational Certificates run two years at 540 to 720 hours, with up to half the content shared across a sector, aimed at level 2 jobs and level 2 apprenticeships. Four occupational areas have been dropped from planned delivery altogether.",
    url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan"
  },
  {
    date: "2027-07-01",
    title: "Large legacy level 3 qualifications start losing funding",
    tag: { label: "Funding withdrawn", tone: "stop" },
    category: "t-levels", route: "", standard: "", article: "legacy-defunding",
    status: "upcoming", urgency: "high", pinned: false,
    summary: "From July 2027 large legacy qualifications in T Level subject areas lose funding, with health and social care an exception, followed by further waves on 1 August 2028, 2029 and 2030 as each subject area rolls out. Only three V Levels exist in September 2027, so there is a gap in most subjects between the old qualifications going and the replacements arriving. Funding removal affects new learners only.",
    url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan"
  },
  {
    date: "2026-10-07",
    title: "£100 million more for mayoral apprenticeship brokerage",
    tag: { label: "New funding", tone: "money" },
    category: "levy", route: "", standard: "", article: "mayoral-brokerage",
    status: "updated", urgency: "medium", pinned: false,
    summary: "The Mayoral Strategic Authority Apprenticeship Brokerage Pilots expand to all 14 areas with directly elected mayors, with an extra £100 million behind them. The job is matching 16 to 24 year olds, particularly those not in education, employment or training, to apprenticeship vacancies. First wave is early 2027 in seven areas, with the rest from spring 2027.",
    url: "https://www.gov.uk/government/publications/dfe-update-7-october-2026/dfe-update-further-education-7-october-2026"
  },
  {
    date: "2026-07-16",
    title: "Starts up 8.7%, but under-19s are the only age group falling",
    tag: { label: "New data", tone: "info" },
    category: "funding-rules", route: "", standard: "", article: "starts-data-2526",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Provisional 2025/26 figures to April 2026 show 308,770 starts, up 8.7%, and achievements up 14%. Underneath that, starts among the under 19s fell 5.4% while starts among the 25s and over rose 17.5%, and level 5 starts rose 20.6%. More than half of all apprenticeship starts are now aged 25 or over. The full year release lands in November.",
    url: "https://explore-education-statistics.service.gov.uk/find-statistics/apprenticeships/2025-26"
  },
  {
    date: "2026-10-01",
    title: "£2,000 hiring payment opens for non-levy employers",
    tag: { label: "New payment", tone: "new" },
    category: "funding-rules", route: "", standard: "", article: "hiring-payment",
    status: "updated", urgency: "high", pinned: false,
    summary: "Non-levy employers can claim up to £2,000 for an apprentice aged 16 to 24 whose practical period starts on or after 1 October 2026, where the apprentice joined them in the previous 90 days. Paid in two parts: the first once the apprentice completes 90 days, the second at 365 days, with the apprentice still in learning each time. It is on top of training already fully funded for under-25s at non-levy employers, and it is tied to levy status rather than company size.",
    url: "https://find-employer-schemes.education.gov.uk/interim/growth-and-skills-levy"
  },
  {
    date: "2026-09-01",
    title: "Sixteen apprenticeship standards lose funding",
    tag: { label: "Funding withdrawn", tone: "stop" },
    category: "funding-rules", route: "", standard: "", article: "defunding-16",
    status: "upcoming", urgency: "high", pinned: true,
    summary: "Funding is withdrawn from 16 standards including Team Leader Level 3, Operations Manager Level 5 and Coaching Professional Level 5. Existing learners continue and stay funded; no new starts after the cut-off.",
    url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships"
  },
  {
    date: "2026-08-01",
    title: "Growth and Skills Levy replaces the Apprenticeship Levy",
    tag: { label: "Levy rules changed", tone: "money" },
    category: "levy", route: "", standard: "", article: "growth-skills-levy",
    status: "updated", urgency: "high", pinned: true,
    summary: "Levy funds now expire after 12 months instead of 24, the 10% government top-up is removed on new funds, and co-investment rises from 5% to 25% for levy payers who exhaust their balance.",
    url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/31398346955154-Budget-2025-Growth-and-Skills-Levy"
  },
  {
    date: "2026-01-01",
    title: "Level 7 funding withdrawn for new starters aged 22 and over",
    tag: { label: "Funding withdrawn", tone: "stop" },
    category: "funding-rules", route: "", standard: "", article: "level-7",
    status: "updated", urgency: "high", pinned: true,
    summary: "Master's-level apprenticeships are now funded only for those aged 16 to 21, or 22 to 24 with an EHC plan or care experience. The transitional wording has been removed from the 2026/27 rules, making this the baseline.",
    url: "https://www.gov.uk/guidance/apprenticeship-funding-rules"
  },
  {
    date: "2025-02-11",
    title: "English and maths exit requirement made optional for apprentices aged 19+",
    tag: { label: "Requirement removed", tone: "new" },
    category: "funding-rules", route: "", standard: "", article: "english-maths",
    status: "updated", urgency: "high", pinned: false,
    summary: "Apprentices aged 19 or over at the start of training no longer have to pass English and maths to complete, except where it is an essential part of a mandatory qualification within the standard.",
    url: "https://assets.publishing.service.gov.uk/media/67b32312b56d8b0856c2fd60/Apprenticeship_funding_rules_2024_to_2025_summary_of_changes.pdf"
  },
  {
    date: "2025-08-28",
    title: "Minimum apprenticeship duration cut from 12 months to 8 months",
    tag: { label: "Duration reduced", tone: "warn" },
    category: "funding-rules", route: "", standard: "", article: "min-duration",
    status: "updated", urgency: "high", pinned: false,
    summary: "For new starts from 1 August 2025 the minimum programme duration fell to 8 months. This supersedes 12-month references in existing end-point assessment plans. Earlier starters stay on 12 months.",
    url: "https://www.gov.uk/guidance/apprenticeship-funding-rules"
  },
  {
    date: "2026-08-01",
    title: "Full funding for under-25s at non-levy employers",
    tag: { label: "Co-investment removed", tone: "new" },
    category: "levy", route: "", standard: "", article: "sme-funding",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Small and medium employers who do not pay the levy now get 100% government funding for apprentices under 25, removing the 5% co-investment. This substantially reduces the need for levy transfers.",
    url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/31398346955154-Budget-2025-Growth-and-Skills-Levy"
  },
  {
    date: "2026-04-01",
    title: "Apprenticeship units and foundation apprenticeships go live",
    tag: { label: "New products", tone: "new" },
    category: "levy", route: "", standard: "", article: "units-foundation",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Short modular units and 8-month foundation apprenticeships are now fundable through the levy. The first units target digital, AI and engineering priorities, with funding from £750 to £3,200 per unit.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2027-04-01",
    title: "Transition to reformed assessment plans completes",
    tag: { label: "Assessment plan revised", tone: "warn" },
    category: "funding-rules", route: "", standard: "", article: "epa-reform",
    status: "upcoming", urgency: "medium", pinned: false,
    summary: "Revised assessment plans are rolling out in phases from October 2025 across a 12 to 18 month transition. Over 100 reformed plans are complete and 328 standards are in development.",
    url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-2025-to-2026/changes-to-apprenticeship-assessment-2025-to-2026"
  },
  {
    date: "2026-06-15",
    title: "New delivery framework for T-Level industry placements",
    tag: { label: "Guidance rewritten", tone: "warn" },
    category: "t-levels", route: "", standard: "", article: "tlevel-placements",
    status: "updated", urgency: "high", pinned: false,
    summary: "Updated provider guidance gives more scope to structure placements around local context and student needs. Core principles have been added and the previous annex on delivery approaches removed.",
    url: "https://www.gov.uk/government/publications/t-level-industry-placements-guidance-for-providers"
  },
  {
    date: "2026-08-01",
    title: "Administration Assistant restricted to ages 16 to 24",
    tag: { label: "Age restriction added", tone: "warn" },
    category: "standard", route: "business-administration",
    standard: "Administration Assistant, Level 2 (ST1472)", article: "admin-assistant",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Version 2.0 is approved for delivery, but the 2026/27 rules add an age restriction: apprentices are only eligible if aged 16 to 24 at the start. 12 months, £4,000 funding band.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-09-01",
    title: "Low Carbon Heating Engineering specialism added to Building Services T-Level",
    tag: { label: "Specialism added", tone: "new" },
    category: "t-levels", route: "construction", standard: "", article: "low-carbon-heating",
    status: "updated", urgency: "medium", pinned: false,
    summary: "A new occupational specialism joins the T-Level in Building Services Engineering for Construction, ready for delivery this September, aligning with the Low Carbon Heating Technician apprenticeship on the same pathway.",
    url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026"
  },
  {
    date: "2026-04-22",
    title: "2026 to 2027 apprenticeship funding rules published",
    tag: { label: "New rules published", tone: "warn" },
    category: "funding-rules", route: "", standard: "", article: "rules-2627",
    status: "updated", urgency: "high", pinned: false,
    summary: "The next funding year's rules are published separately. Which set applies depends on each apprentice's start date, so the 2024/25, 2025/26 and 2026/27 rules are all live at once.",
    url: "https://www.gov.uk/guidance/apprenticeship-funding-rules"
  },
  {
    date: "2027-09-01",
    title: "T-Level Foundation Year to be renamed 'Foundation Year'",
    tag: { label: "Renamed", tone: "info" },
    category: "t-levels", route: "", standard: "", article: "foundation-year",
    status: "upcoming", urgency: "medium", pinned: false,
    summary: "From 2027 the Foundation Year is renamed to reflect a broader role feeding into Level 3 generally, not only T-Levels. New Further Study and Occupational pathways will gradually replace it.",
    url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026"
  },
  {
    date: "2026-08-05",
    title: "Bus, coach and HGV maintenance standard updated to version 2.0",
    tag: { label: "New version", tone: "info" },
    category: "standard", route: "transport-logistics",
    standard: "Bus, Coach and HGV Service and Maintenance Technician, Level 2 (ST1422)", article: "route-transport",
    status: "updated", urgency: "medium", pinned: false,
    summary: "A revised version approved for delivery from August 2026, covering servicing and maintenance of buses, coaches and heavy goods vehicles. 24 months, £14,000 funding band.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-08-15",
    title: "Data Engineer standard revision underway",
    tag: { label: "In revision", tone: "info" },
    category: "standard", route: "digital",
    standard: "Data Engineer, Level 5 (ST1386)", article: "route-digital",
    status: "in-review", urgency: "low", pinned: false,
    summary: "An approved version sits alongside a new version in development. Learners progressing from the Digital Data Analytics T-Level commonly feed into this standard.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-08-15",
    title: "Applications Support Lead standard in development",
    tag: { label: "In revision", tone: "info" },
    category: "standard", route: "digital",
    standard: "Applications Support Lead, Level 4 (ST0949)", article: "standards-in-review",
    status: "in-review", urgency: "low", pinned: false,
    summary: "Moving through proposal, standard, assessment plan and funding stages rather than being approved for delivery. 24 months, £17,000 funding band.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-04-21",
    title: "Three AI leadership apprenticeship units approved",
    tag: { label: "Newly approved", tone: "new" },
    category: "standard", route: "digital",
    standard: "AI Leadership units, Level 5 (AU0009, AU0010, AU0011)", article: "route-digital",
    status: "updated", urgency: "low", pinned: false,
    summary: "Level 5 units covering AI strategy and opportunity, AI adoption, procurement and governance, and AI delivery and organisational transformation. £750 per unit.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-04-14",
    title: "Journalist and Junior Journalist standards restructured",
    tag: { label: "Replaced", tone: "warn" },
    category: "standard", route: "creative-design",
    standard: "Journalist, Level 6 (ST1490) and Junior Journalist, Level 5 (ST1516)", article: "route-creative",
    status: "updated", urgency: "low", pinned: false,
    summary: "The Level 5 Journalist standard has retired, replaced by a Level 6 Journalist and a new Level 5 Junior Journalist, changing the progression ladder on this pathway.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-04-01",
    title: "Two new foundation apprenticeships approved for delivery",
    tag: { label: "Newly approved", tone: "new" },
    category: "standard", route: "catering-hospitality",
    standard: "Catering and Hospitality (FA0008) and Retail Service, Supply and Administration (FA0009), Level 2", article: "route-hospitality-retail",
    status: "updated", urgency: "medium", pinned: false,
    summary: "Both are 8-month Level 2 foundation apprenticeships funded at £3,500, giving an entry route for learners not yet ready for a full standard.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    date: "2026-01-01",
    title: "2025 to 2026 funding rules updated to version 3",
    tag: { label: "New version", tone: "info" },
    category: "funding-rules", route: "", standard: "", article: "rules-2627",
    status: "updated", urgency: "medium", pinned: false,
    summary: "References to the former Education and Skills Funding Agency removed following the move of its functions into the Department for Education. A new annex sets out minimum off-the-job training by standard.",
    url: "https://assets.publishing.service.gov.uk/media/6936acd76a167b6884b7360e/Funding_Rules_2025_to_2026.pdf"
  },
  {
    date: "2026-03-10",
    title: "Employer Support Fund continues into 2026/27",
    tag: { label: "Funding continues", tone: "new" },
    category: "levy", route: "", standard: "", article: "tlevel-placements",
    status: "updated", urgency: "low", pinned: false,
    summary: "The fund continues for 2026/27, helping employers delivering the Health T-Level, and small and medium employers delivering all T-Levels, meet the essential costs of industry placements.",
    url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026"
  },
  {
    date: "2026-05-21",
    title: "Interior Designer standard updated to version 2.0",
    tag: { label: "New version", tone: "info" },
    category: "standard", route: "creative-design",
    standard: "Interior Designer, Level 6 (ST1361)", article: "route-creative",
    status: "updated", urgency: "low", pinned: false,
    summary: "A revised version approved for delivery from May 2026. 36 months, £26,000 funding band.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  }
];

/* ---------- 3. ARTICLES ------------------------------------------------
   Each article explains one change in 200 to 300 words: what it changed
   from, what it changed to, and what follows from it.
   ----------------------------------------------------------------------- */

const ARTICLES = [
  {
    id: "customer-service-revision",
    icon: "handshake",
    summary: "New versions of the Level 2 practitioner and Level 3 specialist are published for information. No band, no start date, and nothing changes for starts today.",
    title: "Customer service apprenticeships revised: what to do before the band is set",
    date: "2026-12-07",
    route: "",
    tag: "Standard",
    urgency: "medium",
    standfirst: "Two high volume standards are being rewritten. The money comes last.",
    body: [
      "Skills England has published revised versions of Customer Service Practitioner at Level 2 (ST0072) and Customer Service Specialist at Level 3 (ST0071). Both cover a revised occupational standard and a new assessment plan, and both appeared on the register as version 2.0 in development on 7 December. <b>Neither has a funding band or a start date yet</b>, so nothing changes for anyone you start today.",

      "<b class=\"psub\">What is set and what is not</b>The new versions keep the same level, typical duration and off-the-job minimum as the ones they replace: 12 months and 278 hours at Level 2, 15 months and 348 hours at Level 3. What is missing is the band. The register lists none for either new version, and Skills England's own pages say a lead-in period of up to six months starts only once the apprenticeship is approved for delivery with a funding band. So the switchover cannot happen before the band is agreed, and it could come up to six months after.",

      "<b class=\"psub\">Why the band is the part to watch</b>In June the skills minister asked Skills England to advise which standards may not be funded at a sufficient level, starting with those most used by under-25s, with priority standards identified by July and recommended rates by October. The Level 2 band has been £3,500 since 2018 and the Level 3 has sat at £4,000 since it launched. AELP's Simon Ashworth has said the band decision for these two is waiting on final ministerial approval. Until it is published an uplift is plausible but not confirmed, so do not price on it.",

      "<b class=\"psub\">What to do now</b>Providers: read the new assessment plans and start mapping your curriculum to them, because the lead-in can be short once the band lands. Assessment organisations: the same, plus a view on capacity, since every cohort will need to be on the right plan. Employers: nothing to change on current starts, and the band in force at an apprentice's start date is the one that applies for the whole programme.",

      "<b class=\"psub\">The compliance point</b>When a switchover date is published, starts either side of it sit on different assessment plans and cannot be moved between them later. Record the version against each learner's start date, not against whatever the standard page says on the day you look.",

      "This page will be updated when the register carries a band and a start date for either standard."
    ],
    sources: [
      { label: "Skills England, Customer service practitioner (ST0072), revised version", url: "https://skillsengland.education.gov.uk/apprenticeships/st0072-in-revision" },
      { label: "Skills England, Customer service specialist (ST0071), revised version", url: "https://skillsengland.education.gov.uk/apprenticeships/st0071-in-revision" },
      { label: "DWP, Apprenticeship funding bands reviews, letter from the Minister for Skills, June 2026", url: "https://www.gov.uk/government/publications/apprenticeship-funding-bands-reviews" },
      { label: "FE Week, Apprenticeship funding band review ordered by skills minister, 22 June 2026", url: "https://feweek.co.uk/apprenticeship-funding-band-review-ordered-by-skills-minister/" }
    ]
  },
  {
    id: "milburn-review",
    icon: "signpost",
    summary: "Every pound of Levy spent on apprenticeships, under-25s fully funded, over-25s cut by a quarter, and a £2,500 hiring payment open to levy payers.",
    title: "Milburn review: what it proposes for apprenticeships and the Levy",
    date: "2026-11-17",
    route: "",
    tag: "Levy",
    urgency: "high",
    standfirst: "Recommendations, not rules. But they set the direction for the White Paper due early next year.",
    body: [
      "Alan Milburn's final review into young people not in education, employment or training was published by DWP on 17 November. It wants the NEET rate down from about 1 in 8 to around 5% by 2036, and it names apprenticeships as the largest education and skills priority in the whole report. <b>Nothing in it changes a funding rule today.</b> It is an independent review, and government decides what to take forward.",

      "<b class=\"psub\">Why apprenticeships</b>Under-19 starts fell from around 130,000 in 2014/15 to about 75,000 in 2024/25, and the review says the Levy system is partly driving that fall. Its answer is to double the number of young people achieving an apprenticeship over the decade. Under-25 starts would rise from about 172,000 to 270,000 a year by 2036/37, and achievement rates from about 65% to 80%.",

      "<b class=\"psub\">Where the money comes from</b>The apprenticeship budget would be set at the full value of Levy receipts, with the HM Treasury topslice removed. The review puts that gap at about £460m in 2026/27. Youth apprenticeships would be funded 100% from Levy proceeds whatever the size of the employer, and notional Levy balances and transfers would be replaced over time by a direct funding model.",

      "Under-25 training is already fully funded in most cases, so the headline changes less on day one than it sounds. The real shift is the plumbing. If balances and transfers go, the way levy payers budget and the way transfers reach smaller employers both change with them.",

      "<b class=\"psub\">The catch for over-25s</b>To pay for it, government funding for apprentices aged 25 and over would be cut by 25%. The review says government should be ready to take its contribution down to 50% by 2031/32, depending on progress. It would be phased, with regulated and priority occupations such as health and care protected first. Coming on top of the 25% employer co-investment for over-25s introduced in August, this is the proposal most likely to change what adult upskilling programmes cost.",

      "<b class=\"psub\">Payments</b>The <a class=\"stdlink\" href=\"/a/hiring-payment\">hiring payment</a> for 16 to 24 year-old apprentices would rise from £2,000 to £2,500 and, for the first time, open to levy payers. Providers would get a new £2,000 incentive of their own.",

      "Separately, employers would get £3,000 for hiring a young person who has been NEET for six months, plus £2,000 for firms under 50 staff and £2,000 more where the young person faces bigger barriers. That sounds a lot like the existing <a class=\"stdlink\" href=\"/a/youth-jobs-grant\">£3,000 Youth Jobs Grant</a>, which needs six months on Universal Credit. Whether the new payment replaces it, extends it or sits beside it is not yet clear, so do not promise it to anyone.",

      "<b class=\"psub\">Pre-apprenticeships, English and maths, local control</b>The review wants 25,000 pre-apprenticeship places to start, built on level 1 provision and the new <a class=\"stdlink\" href=\"/a/level-2-certificates\">level 2 Occupational Certificates</a>, with colleges as the main provider for 16 to 18 year-olds. Young apprentices without level 2 English and maths would keep studying them, but passing would stop being an exit requirement, in line with the <a class=\"stdlink\" href=\"/a/english-maths\">change made for adults in February 2025</a>. An initial 10% of the apprenticeship budget would go each year to mayoral and strategic authorities, building on the <a class=\"stdlink\" href=\"/a/mayoral-brokerage\">brokerage pilots</a>.",

      "Foundation Apprenticeships get a nod, but the review calls them modest because they do not fix employer demand or training capacity.",

      "<b class=\"psub\">Employers and public contracts</b>First Chance is the employer pledge: more first jobs, youth apprenticeships and work experience. Large employers would publish their contribution, ideally with 10% of entry-level vacancies going to young people who are NEET or at risk. It is voluntary, and the review rules out a private sector quota on apprenticeships.",

      "Procurement is where it gets teeth. Youth employment would become a mandatory social value criterion on central government projects over £5m. Youth hiring commitments would be mandatory over £50m and on major defence, energy and infrastructure contracts. That stacks on the <a class=\"stdlink\" href=\"/a/apprentices-public-projects\">3% apprentice requirement</a> announced at the Budget.",

      "<b class=\"psub\">Schools and colleges</b>Work experience would become a statutory duty on schools, with a ready-for-work standard and new destination measures from 2028. Careers guidance would sit under a new Youth Opportunity Service, in every part of England by 2029, with Careers Hubs brokering placements. Colleges would take an extra 150,000 18 to 24 year-olds a year.",

      "<b class=\"psub\">What follows</b>Government has said it will respond to the review before the end of the year, with a White Paper early in 2027. The review's own timeline puts £500m of first money in 2027/28 and the apprenticeship and FE funding reforms in 2028. Nothing to action in your compliance position today.",

      "Two things worth doing now. If you use Levy funding for staff aged 25 and over, model what a 25% cut would do to next year's programme. If you bid for public contracts, start recording youth hiring numbers before someone asks for them under time pressure.",

      "<b class=\"psub\">A note on the Equality Act</b>The youth hiring targets here are policy proposals. If you act on them, frame commitments around widening access, such as guaranteed interviews for NEET applicants who meet essential criteria, and check any age-based targeting against the Equality Act 2010 before you advertise."
    ],
    sources: [
      { label: "From a Welfare State to a Working State: a new settlement for the next generation, DWP, 17 November 2026", url: "https://www.gov.uk/government/publications/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation" },
      { label: "Full report (HTML), apprenticeships at paragraphs 460 to 477", url: "https://www.gov.uk/government/publications/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation/from-a-welfare-state-to-a-working-state-a-new-settlement-for-the-next-generation" }
    ]
  },
  {
    id: "jobs-plans",
    icon: "handshake",
    summary: "Four sector plans in three days, with numbers attached, and a procurement change that matters more than the headlines.",
    title: "What the sector jobs plans actually commit to",
    date: "2026-10-19",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "Pledges rather than rules, but one of them changes how public contracts are scored.",
    body: [
      "Between 19 and 21 October the government and industry published a run of sector jobs plans under the industrial strategy. Four landed, two more are promised, and the numbers are worth separating from the press release language.",
      "<b class=\"psub\">Professional and business services</b>22,400 new apprenticeships a year for under-25s, sustained over five years, plus a 20% increase in work experience places. The roles named are accountancy, business, law, artificial intelligence, cyber security and data analytics. This is the largest single apprenticeship commitment in the set, and the age restriction is part of it rather than incidental.",
      "<b class=\"psub\">Construction</b>40,000 placements a year, inside a wider ambition of 100,000 job opportunities a year. It covers skilled trades and professional roles, bricklaying through to surveying and planning. It is backed by the Construction Skills Mission Board and the Construction Leadership Council, and a new Construction Apprenticeship Network aimed specifically at smaller firms, which is the part worth watching if your employers are SMEs.",
      "<b class=\"psub\">Defence</b>A 25% increase in work experience and pathways aimed at young people not in education, employment or training, and apprenticeships rising to at least 14,000 a year by 2035. The longest timescale of the four and the only one framed around NEET recruitment rather than volume.",
      "<b class=\"psub\">Digital and technologies</b>Published separately on 21 October. 800,000 roles over ten years including 200,000 entry level, and more than 10,000 work experience, placement and learning opportunities from TechFirst partners including Microsoft, Cisco, IBM, Cognizant, Arm, Kainos, QinetiQ and AtkinsRéalis. No apprenticeship volume target, which stands out against the other three.",
      "Two details in the digital plan will do more work than any of the headline figures. On public contracts of £5 million or more, the social value weighting rises from 10% to 20%, with apprenticeships, T Level placements and work experience named as ways to deliver it. That is a procurement lever rather than a pledge, and it gives anyone bidding for public work a direct commercial reason to take apprentices. And from April 2027 the BCS will give free professional recognition to anyone completing a digital T Level, V Level or apprenticeship.",
      "<b class=\"psub\">What to be careful about</b>The surrounding £2.5 billion youth employment package is described as including a new incentive of up to £2,000 for small and medium employers taking on a 16 to 24 year old apprentice. That is not a new scheme. It is the apprenticeship hiring payment that opened on 1 October, restated. Anyone treating it as a second £2,000 will be disappointed.",
      "<b class=\"psub\">What follows</b>None of this changes a funding rule, so there is nothing to action in your compliance position. What it changes is the conversation with large employers, who now have public numbers against their sector and a reason to want providers who can fill them. Advanced manufacturing and creative industries plans are still to come, and the whole set lands ahead of the final Milburn review into young people and employment, which reports after the Budget."
    ],
    sources: [
      { label: "Over 100,000 job and training opportunities a year, GOV.UK, 19 October 2026", url: "https://www.gov.uk/government/news/over-100000-job-and-training-opportunities-a-year-to-give-young-people-a-route-into-britains-growth-industries-as-part-of-industrial-strategy" },
      { label: "Digital and Technologies Jobs Plan, 21 October 2026", url: "https://wired-gov.net/wg/news.nsf/articles/Digital+and+Technologies+Jobs+Plan+21102026162500?open=" }
    ]
  },
  {
    id: "assessment-reform-slips",
    icon: "clock",
    summary: "August 2026 was the deadline to review every standard. About 270 reformed plans are published out of roughly 700.",
    title: "Assessment reform has slipped, and nobody was told",
    date: "2026-10-22",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "The reform is still happening. The timetable you planned against is not.",
    body: [
      "Skills England set itself a deadline of August 2026 to review all 700 or so apprenticeship standards and publish reformed apprenticeship assessment plans for them. That deadline has passed with around 270 published.",
      "The agency has said it has adapted the pace of change after a year of pushing the sector to meet an ambitious timetable. Awarding organisations and employers largely found that out after the deadline rather than before it, and the complaint being made is about communication rather than the slip itself.",
      "<b class=\"psub\">What it changed from</b>A published timetable that providers, awarding organisations and employers built delivery plans around, with group deadlines running through 2026. What it changed to: a rolling programme with no restated end date.",
      "The progress figures tell the story on their own. In March the count was 210 standards in revision with 32 plans complete. By April that was 41 complete. By July, 328 standards in development and more than 100 plans complete. Now around 270 published against roughly 700 standards, so somewhere under half the register, more than a year in.",
      "<b class=\"psub\">What follows</b>If you built a curriculum or assessment plan around a standard being reformed by a particular date, check it rather than assume it. The practical risk is not that reform stops, it is that you prepare for a revised plan that does not arrive, or get one at short notice for a standard you were not watching.",
      "Standards currently showing as in revision on the register include Early years educator ST0135 and Early years practitioner ST0888, both high volume and both moving at the same time, along with Professional accounting technician ST0003, Improvement technician ST0193, Applications support lead ST0949, and Dental technician ST1432 with Clinical dental technician ST1433.",
      "The register is the only reliable source for where an individual standard has got to, because the published progress figures are summaries and lag. Check the standard itself before you plan around it."
    ],
    sources: [
      { label: "Frustration at Skills England's apprenticeship review slowdown, FE Week, 22 October 2026", url: "https://feweek.co.uk/frustration-at-skills-englands-apprenticeship-review-slowdown/" },
      { label: "Apprenticeship reform updates, NCFE", url: "https://www.ncfe.org.uk/epa-and-apprenticeship-assessment/apprenticeship-assessment-reforms/apprenticeship-reform-updates/" },
      { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
    ]
  },
  {
    id: "youth-jobs-grant",
    icon: "coin",
    summary: "£3,000 from DWP for hiring an 18 to 24 year old on Universal Credit. Separate from the apprenticeship hiring payment.",
    title: "The £3,000 Youth Jobs Grant is not the £2,000 one",
    date: "2026-06-30",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "Two payments, two departments, two sets of rules, and they are being confused constantly.",
    body: [
      "The Youth Jobs Grant launched on 30 June 2026 and pays an employer £3,000 for hiring an eligible young person. It is run by the Department for Work and Pensions, it covers Great Britain rather than England, and it has nothing to do with apprenticeship funding. It is being mixed up with the £2,000 apprenticeship hiring payment constantly, and the two have almost no eligibility criteria in common.",
      "<b class=\"psub\">Who counts as eligible</b>The young person must be 18 to 24, out of work, and on Universal Credit for six months, and must not be eligible for the Jobs Guarantee, which is normally reached at 18 months. So it sits in a specific window of unemployment, not simply any young hire.",
      "<b class=\"psub\">What the employer has to be</b>Any size and any sector, sole traders included, trading for at least six months, registered with HMRC with an active PAYE scheme, and holding a D-U-N-S number. Central government departments, executive agencies and non-departmental public bodies are excluded. Local authorities are eligible.",
      "<b class=\"psub\">What the job has to be</b>At least 25 hours a week, lasting at least 16 weeks, paid at or above the minimum or living wage, not displacing existing staff, and no more than half of it online training. The vacancy also must not displace an existing apprentice.",
      "<b class=\"psub\">How it pays</b>£1,800 after about six weeks and £1,200 after about eighteen, so not an even split. The first payment needs at least 50 hours worked by week six, rechecked at week ten for 100 hours. The second needs 300 hours by week eighteen, rechecked at week twenty-two. Earnings are verified through HMRC Real Time Information, and payslips are not accepted as evidence.",
      "<b class=\"psub\">The cap that catches people</b>One funded hire for an employer with nought to three employees, two for four to nine, and up to 20% of staff for anyone with ten or more. A small employer planning several of these will hit the ceiling quickly.",
      "<b class=\"psub\">Can you claim both?</b>This is the question worth getting a written answer to. The grant guidance does not address the apprenticeship hiring payment at all. FE Week has reported an understanding that an eligible business could claim both for the same person, but that is not confirmed in the guidance, and the two schemes sit in different departments. If it matters to a case you are working on, ring the Employer Services Line on 0800 169 0178 and get the answer in writing rather than relying on either of us.",
      "<b class=\"psub\">What follows</b>Apply through Find a Grant on GOV.UK, which needs a One Login, then submit vacancies and send a pre-start form before the young person starts. The scheme aims at roughly 60,000 opportunities over three years and closes to new vacancies in October 2028."
    ],
    sources: [
      { label: "Youth Jobs Grant: grant guidance, GOV.UK", url: "https://www.gov.uk/government/publications/youth-jobs-grant/youth-jobs-grant-grant-guidance" },
      { label: "Employers offered £3,000 sweeteners to hire unemployed young people, FE Week", url: "https://feweek.co.uk/employers-offered-3000-sweeteners-to-hire-unemployed-young-people/" }
    ]
  },
  {
    id: "budget-2026",
    icon: "coin",
    summary: "Nothing you can claim changed. One genuinely new requirement, one confirmation, and a conspicuous silence on T-Levels.",
    title: "Budget 2026: what actually landed for skills",
    date: "2026-10-28",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "No new funding rules. Read it for what it signals rather than what it changes.",
    body: [
      "Start with the practical answer, because it is short. <b>Nothing in this Budget changes what you can claim, for whom, or when.</b> The funding rules are unchanged, co-investment is unchanged, the \u00a32,000 hiring payment is unchanged, and the twelve month expiry on levy funds survives its first year untouched. If you were waiting to see whether to re-model 2027/28, you can stop waiting.",

      "<b class=\"psub\">The one genuinely new thing</b>A requirement that at least 3% of the workforce on large government construction and infrastructure projects must be apprentices, with a National Procurement Policy Statement to be laid before Parliament in March 2027 prioritising high quality jobs, fair pay and skills. That has its own entry here, because for anyone bidding for public work it is the most commercially significant apprenticeship measure in years.",

      "<b class=\"psub\">What was confirmed rather than announced</b>The \u00a3100m for mayoral apprenticeship brokerage, trailed on 28 September and again in the October departmental update, is now funded: spread across 2027/28 and 2028/29, taking the pilots from 7 areas to all 14 Mayoral Strategic Authorities, with local apprenticeship services running across England from spring 2027. The government says it wants strategic authorities everywhere by the end of 2028. The money comes from savings found inside the Department for Work and Pensions.",

      "The wider youth employment package was also confirmed rather than extended. The \u00a33,000 Youth Jobs Grant, the \u00a32,000 hiring payment for non-levy employers, and the Jobs Guarantee, which now reaches 22 to 24 year olds, all keep the terms they already had.",

      "<b class=\"psub\">Two things worth noticing</b>The Union Learning Fund returns in England at \u00a315m a year from 2027/28, which is a small number attached to a notable change of direction. And the DfE capital budget falls from \u00a38.1bn in 2026/27 to \u00a37.5bn from 2027/28, which is the kind of line that shows up three years later as a college that did not get rebuilt.",

      "<b class=\"psub\">The silence</b>T-Levels were not mentioned. Given that V Levels start in September 2027, Level 2 is being rebuilt around two new certificates from the same date, and large legacy qualifications start losing funding in July 2027, a Budget that says nothing about any of it is worth noting. The post-16 transition is the largest change to this sector in a decade and it got no money and no mention.",

      "<b class=\"psub\">What follows</b>The government has said it will respond to Alan Milburn\u2019s final report on young people and work, and to the Timms Review, before the end of the year, with a White Paper early in 2027. On recent form that is where the actual rule changes will surface, three to six months after the direction is set. Nothing to action today; the White Paper is the date to hold."
    ],
    sources: [
      { label: "Budget 2026: what the Chancellor announced for skills, apprenticeships and young people, FE News, 28 October 2026", url: "https://www.fenews.co.uk/fe-voices/budget-2026-what-the-chancellor-announced-for-skills-apprenticeships-and-young-people/" },
      { label: "Chancellor backs young people into work by supporting jobs, HM Treasury, 28 September 2026", url: "https://www.gov.uk/government/news/chancellor-backs-young-people-into-work-by-supporting-jobs" },
      { label: "Autumn Budget 2026, House of Commons Library", url: "https://commonslibrary.parliament.uk/autumn-budget-2026/" }
    ]
  },
  {
    id: "apprentices-public-projects",
    icon: "handshake",
    summary: "At least 3% of the workforce on large government construction and infrastructure projects to be apprentices.",
    title: "Apprentices become a condition of public work",
    date: "2026-10-28",
    route: "construction",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "Not a funding rule. A procurement rule, which in this sector tends to bite harder.",
    body: [
      "The Budget introduced a requirement that at least 3% of the workforce on large government construction and infrastructure projects must be apprentices, alongside a National Procurement Policy Statement to be laid before Parliament in March 2027 prioritising high quality jobs, fair pay and skills, including pathways for young people.",

      "<b class=\"psub\">Check this one before you act on it</b>At the time of writing this is reported by FE News from the Budget documents and has not yet appeared in a second source, and the House of Commons Library summary is not published until this evening. The direction is not in doubt. The precise figure and which projects count as large are, so read the Budget document before you put 3% in a bid.",

      "<b class=\"psub\">Why it matters more than a funding change</b>A funding rule changes what a programme costs. A procurement rule changes whether you win the work. This sits on top of the social value weighting on public contracts over \u00a35m, which rose from 10% to 20% earlier this year with apprenticeships, T-Level placements and work experience named as ways to deliver it. Together they turn an apprenticeship programme from a cost centre into a bid requirement.",

      "<b class=\"psub\">Who should care</b>Any employer bidding for government construction or infrastructure work, and any training provider whose employers do. The practical question is not whether you support apprenticeships, it is whether you can evidence a given headcount on a given site at a given time, which is a workforce planning problem rather than a compliance one.",

      "<b class=\"psub\">What to do about it</b>If you bid for public work, find out now who in your organisation owns social value in bids, because this will land on them and they will come looking for apprenticeship numbers they do not currently hold. Get your current apprentice headcount as a percentage of site workforce, by project, before someone asks for it under time pressure. If you are a provider, this is the strongest commercial argument you will have in construction for some years, and it is worth a conversation with every employer bidding for public contracts.",

      "March 2027 is the date for the procurement statement. That is one bidding cycle away, not three."
    ],
    sources: [
      { label: "Budget 2026: what the Chancellor announced for skills, apprenticeships and young people, FE News, 28 October 2026", url: "https://www.fenews.co.uk/fe-voices/budget-2026-what-the-chancellor-announced-for-skills-apprenticeships-and-young-people/" },
      { label: "Government puts jobs and skills at heart of public procurement, Construction Management", url: "https://constructionmanagement.co.uk/government-puts-jobs-and-skills-at-heart-of-public-procurement/" }
    ]
  },
  {
    id: "v-levels",
    icon: "layers",
    summary: "First teaching September 2027 in three subjects only, at 360 hours, with A Level equivalent UCAS points.",
    title: "V Levels are now dated: three subjects from September 2027",
    date: "2026-09-17",
    route: "",
    tag: "T-Levels",
    urgency: "high",
    standfirst: "The qualification is settled. The transition around it is the part that will hurt.",
    body: [
      "The post-16 pathways implementation plan was updated on 17 September and V Levels now have firm dates. Ofqual published the regulations and the funding approval information in September. First teaching is September 2027, in three subjects: education, accounting and finance, and digital systems and data. Further subjects follow in September 2028, 2029 and 2030, with the full rollout taking four years and running route by route.",
      "What they are: a level 3 vocational qualification sitting alongside A Levels and T Levels, regulated by Ofqual in much the same way as an A Level, with awarding organisation branding banned from the title. They run at roughly 360 guided learning hours, the same scale as an A Level, which is the design decision that matters most. It means a student can combine a V Level with A Levels rather than choosing between them. Rules of combination are not being implemented, so a V Level can sit alongside existing funded qualifications without a prescribed package.",
      "UCAS tariff points for grades A* to E match A Level points from September 2026, which removes the progression argument before the first cohort starts.",
      "What it changed from: a level 3 applied general market with six different grading scales and wide variation in assessment, content and grading between awarding organisations. What it changed to: one regulated qualification per subject with consistent rules. That is the stated case for the reform and it is a reasonable one.",
      "The dates underneath are where the problem sits. Three subjects in September 2027 means the overwhelming majority of students entering level 3 in 2027 are still on legacy qualifications, while the first wave of funding removal has already begun. The real transition is 2028 to 2030, and in most subject areas there is a period with the old qualification gone and the replacement not yet available.",
      "What follows, if you recruit school leavers: the applicant pool from 2028 holds a messier mix of qualifications than usual, for several years. Entry criteria written around specific BTEC grades will need rewriting, and probably more than once. The sequencing to track is which subjects get a V Level in which year, because that is what determines when your own entry requirements have to change. Content consultation for the 2028 subjects runs from November 2026 to January 2027, so the subject list for the second wave is decided this winter."
    ],
    sources: [
      { label: "Post-16 pathways implementation plan", url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan" },
      { label: "New V Levels and post-16 qualifications explained, DfE", url: "https://educationhub.blog.gov.uk/2026/03/new-v-levels-and-post-16-qualifications-explained/" }
    ]
  },
  {
    id: "t-level-roadmap",
    icon: "signpost",
    summary: "Finance has run its last cohort, social care and sport arrive in 2028, and catering, hair and beauty and creative have all slipped.",
    title: "The T Level roadmap has moved again",
    date: "2026-09-17",
    route: "",
    tag: "T-Levels",
    urgency: "medium",
    standfirst: "If you plan industry placements three years out, the subject list you are planning against is out of date.",
    body: [
      "The September implementation plan rewrote the T Level subject timetable, and the changes are mostly delays.",
      "The final finance T Level cohort started this September, so that subject is now closing rather than expanding. Two new T Levels are confirmed for 2028: social care, and sport, physical activity and health. Final subject content for both is due in autumn 2026, and Ofqual begins awarding organisation recognition for the 2028 subjects in October 2026.",
      "Four subject areas have moved back. Catering and hospitality goes to 2029. Hair and beauty goes to 2030. Creative and design, previously 2029, is now 2030. Against the earlier published dates that is a two to three year slip in provision for sectors that employ large numbers of young people and that have persistent recruitment problems.",
      "Existing T Levels are also being revised rather than left alone. Digital T Levels gain artificial intelligence content, with revised specifications before 2027/28. Revised specifications for accounting, management and administration, and engineering and manufacturing are due in early 2027 for teaching from September 2027. Ofqual's proposal to allow separate resits of individual core exam papers is being implemented, with a timing update due in autumn 2026, which is a meaningful change for retention: a student who fails one core paper no longer has to retake the whole core.",
      "The employer support fund for industry placements continues through 2026/27, so there is no change to the placement funding position this year.",
      "What follows: placement capacity planning is the practical consequence. An employer committing to a placement pipeline for 2028 onwards should be planning for social care and sport arriving, and should not be building capacity for catering, hair and beauty or creative placements on the old dates. For providers, the finance closure means a subject coming off the offer with no direct replacement, since accounting and finance moves into the V Level route instead.",
      "What it changed from: a published roadmap that most curriculum plans were written against. What it changed to: a roadmap that has now moved twice. The reasonable planning assumption is that dates three or more years out are indicative, and that anything within eighteen months is firm."
    ],
    sources: [
      { label: "Post-16 pathways implementation plan", url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan" },
      { label: "What we know about V Levels, new T Levels and the end of the T Level foundation year, FE Week", url: "https://feweek.co.uk/what-we-know-about-v-levels-new-t-levels-and-the-end-of-the-t-level-foundation-year/" }
    ]
  },
  {
    id: "level-2-certificates",
    icon: "blocks",
    summary: "A one year Foundation Certificate for progression and a two year Occupational Certificate for work, both from September 2027.",
    title: "Level 2 is being rebuilt around two new certificates",
    date: "2026-09-17",
    route: "",
    tag: "T-Levels",
    urgency: "medium",
    standfirst: "The two year occupational route is the one that changes who applies for your level 2 apprenticeships.",
    body: [
      "Level 2 reform is confirmed, with two new qualification types first taught in September 2027.",
      "Foundation Certificates are the further study route: one year, 240 to 300 guided learning hours, combined with English or maths where the student needs it, plus enrichment. They are linked to T Level and V Level subjects and lead to level 3 study, whether that is an apprenticeship, A Levels, a V Level or a T Level. Subjects roll out through to 2030.",
      "Occupational Certificates are the employment route: two years, 540 to 720 guided learning hours, with a core of up to half the content shared across a sector and a technical qualification linked to an occupational standard. They lead to level 2 jobs and level 2 apprenticeships. The two year length is deliberate, and the stated reasons are keeping students in education until 18 and giving more time to pass GCSE English and maths.",
      "That second point is the one worth sitting with if you recruit at level 2. The profile of a seventeen or eighteen year old applying for a level 2 apprenticeship in 2029 is intended to be different from today: more occupational content behind them, a sector core rather than a narrow qualification, and more likely to hold the GCSEs. Whether it works out that way is another matter, but it is what the design is aiming at, and it changes what a sensible entry requirement looks like.",
      "Some areas have already moved or gone. Hair and beauty Occupational Certificates go to 2030. Domestic plumber is deferred to 2029. Stonemasonry, furniture making operative, healthcare science assistant and pharmacy services assistant have been removed from planned delivery altogether, with funding for the current qualifications kept until 2029 or 2030. For employers in those four areas that means legacy provision for a few more years and nothing confirmed after it.",
      "The T Level foundation year runs in its current form for 2026/27, is renamed simply Foundation Year from September 2027, and is then phased out subject by subject as Foundation Certificates arrive, with full replacement by 2030/31. Delivery guidance is due before 2027/28. A response on level 1 English and maths is due later this year.",
      "What follows: if you take level 2 apprentices, the planning question is which sector cores exist in your area by 2029, because the Occupational Certificate core is what your applicants will have in common. If you run foundation year provision, the order in which Foundation Certificates arrive by subject is what determines when your own offer has to change."
    ],
    sources: [
      { label: "Post-16 pathways implementation plan", url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan" }
    ]
  },
  {
    id: "legacy-defunding",
    icon: "stop",
    summary: "Four waves of funding removal from July 2027 to August 2030, and a gap in most subjects before replacements arrive.",
    title: "When legacy level 3 qualifications actually lose funding",
    date: "2027-07-01",
    route: "",
    tag: "T-Levels",
    urgency: "high",
    standfirst: "The dates are now firm, and the first one is inside most providers' current planning cycle.",
    body: [
      "Funding removal from legacy level 3 qualifications now has published dates, and it runs in four waves.",
      "July 2027 is the first. Large legacy qualifications in T Level subject areas lose funding, with health and social care an exception. Legacy digital, accounting and finance, and education qualifications also lose funding at that point, except those of 720 guided learning hours or more in V Level subject areas, which are kept until 2028.",
      "1 August 2028 removes funding from legacy qualifications in the subject areas rolling out that September, including qualifications of 1,080 hours or more in health and social care. 1 August 2029 and 1 August 2030 repeat the pattern for their own rollout years, with 2030 also covering subject areas that are not aligned to any new qualification. Catering legacy qualifications keep funding until at least 2029/30.",
      "Some qualifications are being kept rather than replaced. Access to HE diplomas stay for students aged 18 and over. The International Baccalaureate, Core maths, extended project qualifications, advanced extension awards and performing arts graded examinations all continue. Criminology and applied psychology legacy qualifications keep funding until replacements are decided, with more detail due in early 2027.",
      "One detail does a lot of work: funding removal affects new learners only. Anyone already on a qualification when its funding goes continues and is funded through. The cliff is at recruitment, not mid-programme, which is the same shape as apprenticeship defunding and the same trap, because the practical deadline for a provider is a recruitment cycle earlier than the formal one.",
      "The gap is the real story. In September 2027 exactly three V Levels exist. In most subject areas the large legacy qualification has gone, or is about to, and the replacement does not arrive until 2028, 2029 or 2030. The Sixth Form Colleges Association has warned about precisely this, and it is not a rounding error: it is a multi-year hole in level 3 vocational provision in several sectors.",
      "What follows: providers have strategic transition plans due in July 2027, 2028, 2029 and 2030, so the sequencing has to be written down whether or not it is resolved. If you are an employer recruiting at level 3, the thing to do is stop writing entry criteria that name a specific qualification and grade. Criteria expressed as a level and a subject area will survive this. Criteria that say BTEC Extended Diploma, Merit, will not."
    ],
    sources: [
      { label: "Post-16 pathways implementation plan", url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan" },
      { label: "Government to keep BTECs until V Levels come online, Sixth Form Colleges Association", url: "https://www.sixthformcolleges.org/380/news-and-comment/post/83/government-to-keep-btecs-until-v-levels-come-online-sfca-response" }
    ]
  },
  {
    id: "mayoral-brokerage",
    icon: "handshake",
    summary: "All 14 mayoral areas, an extra £100 million, seven areas live in early 2027 and the rest from spring.",
    title: "£100 million more for mayoral apprenticeship brokerage",
    date: "2026-10-07",
    route: "",
    tag: "Levy",
    urgency: "medium",
    standfirst: "A free recruitment channel for 16 to 24 roles, if your employers happen to sit in the right place.",
    body: [
      "The Mayoral Strategic Authority Apprenticeship Brokerage Pilots are expanding to all 14 areas with directly elected mayors, with an extra £100 million behind them. The job is matching 16 to 24 year olds, with a particular focus on those not in education, employment or training, to live apprenticeship vacancies.",
      "The first wave starts in early 2027 in Greater London, Greater Manchester, Liverpool City Region, South Yorkshire, Tees Valley, West Midlands and West of England. Further areas join from spring 2027, and the department has said more detail follows at the Budget.",
      "What it changed from: a small set of pilots. What it changed to: national coverage of mayoral areas with real money behind it, which makes it the largest piece of apprenticeship recruitment infrastructure outside the apprenticeship service itself.",
      "For an employer in one of the seven first wave areas this is worth treating as a recruitment channel from early 2027, and it stacks with the £2,000 hiring payment if you do not pay the levy. A non-levy employer in Greater Manchester taking on a nineteen year old next year is looking at free training, free assessment, £2,000 towards employing them, and somebody else doing the candidate sourcing.",
      "For providers the position is less comfortable, and it depends on a design detail that has not been published: whether a broker routes a matched candidate to a training provider or straight to the employer. If the former, brokerage is a lead source. If the latter, it is competing with your own employer engagement. That is the thing to find out locally before early 2027 rather than after it.",
      "The limitation is geographic and worth saying plainly. This covers mayoral areas only, which leaves a large share of the country, including much of the south and east outside London, with no equivalent provision. If your employers sit outside a mayoral area, the practical answer is the hiring payment and your own pipeline, and it is reasonable to ask your local authority and careers hub what the plan is for areas the pilots do not reach."
    ],
    sources: [
      { label: "DfE update, further education, 7 October 2026", url: "https://www.gov.uk/government/publications/dfe-update-7-october-2026/dfe-update-further-education-7-october-2026" }
    ]
  },
  {
    id: "starts-data-2526",
    icon: "cap",
    summary: "Starts up 8.7% and achievements up 14%, but under-19 starts fell 5.4% while the 25s and over rose 17.5%.",
    title: "Starts are up, and under-19s are the only age group falling",
    date: "2026-07-16",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "Every lever pulled in the last two years points at young people. The data points the other way.",
    body: [
      "Provisional figures published on 16 July cover the first three quarters of 2025/26, August 2025 to April 2026. The headline is good. Starts reached 308,770, up 8.7% on 284,190. Participation reached 735,500, up 4.6%. Achievements reached 146,210, up 14%, which is the strongest of the three numbers and the one least often quoted.",
      "The age breakdown is where it gets awkward. Starts among the under 19s fell 5.4% to 63,530. Starts among 19 to 24 year olds rose 5.1% to 83,570. Starts among those aged 25 and over rose 17.5% to 161,670. More than half of all apprenticeship starts in England are now aged 25 or over, and the only age group going backwards is the one every recent policy decision has been aimed at.",
      "The level breakdown tells the same story from a different angle. Higher level starts reached 126,660, up 13.6%. Level 4 rose 15.7%, level 5 rose 20.6%, level 6 rose 4.9% and level 7 rose 11.6% to 28,800.",
      "That level 7 figure needs reading carefully. Funding for level 7 was withdrawn for new starters aged 22 and over from January 2026, part way through the period these figures cover, and starts still rose. That is the pre-deadline rush rather than growth, and it will not repeat.",
      "What it changed from: a decade in which starts among 16 to 24 year olds fell roughly 40% while spend concentrated in older, higher and more expensive provision. That is the pattern the sixteen defunded standards, the level 7 restriction, the age-based co-investment and the hiring payment were all designed to break. What it changed to, on this evidence: not much yet. The interventions landed from January 2026 onwards and most of this period predates them.",
      "What follows: the full year release lands in November, and it is the first set of figures that will partly reflect the new policy. If it repeats this pattern, it is the strongest available argument for further intervention, and on recent form the most likely shape that takes is more defunding at the top of the system rather than more money at the bottom. If you deliver level 5 provision, that 20.6% is a number worth knowing someone is looking at."
    ],
    sources: [
      { label: "Apprenticeships, academic year 2025/26, Explore Education Statistics", url: "https://explore-education-statistics.service.gov.uk/find-statistics/apprenticeships/2025-26" }
    ]
  },
  {
    id: "hiring-payment",
    date: "2026-10-01",
    title: "The £2,000 hiring payment: who can actually claim it",
    standfirst: "It is tied to levy status, not company size, and the ninety-day rule catches people out.",
    tag: { label: "New payment", tone: "new" },
    category: "funding-rules", urgency: "high",
    summary: "Non-levy employers can claim up to £2,000 for an apprentice aged 16 to 24 starting from 1 October 2026. The eligibility test is narrower than it first appears.",
    body: [
      "From 1 October 2026 a non-levy-paying employer can claim £2,000 when they take on an apprentice aged 16 to 24 at the start of training. It is paid as two instalments of £1,000, the first ninety days after the apprenticeship starts and the second a year later, or after 242 days on a foundation apprenticeship. The employer is paid only if the apprentice is still employed when each one falls due, and the provider has thirty working days to pass the money on once government has released it.",

      "The condition people miss is at the other end. The apprentice must have joined the employer within the ninety days before the apprenticeship starts. It is a hiring payment in the literal sense, for recruiting someone new, and it does not apply to an existing member of staff being put through an apprenticeship however recently they joined the team.",

      "One edge case is worth knowing because it will come up once a year: a fifteen year old qualifies if their sixteenth birthday falls between the last Friday of June and 31 August, which covers school leavers who start before they turn sixteen.",

      "The second thing worth being precise about is who qualifies. This is tied to levy status, not to company size. An employer with a pay bill under £3 million does not pay the levy and can claim; a larger employer cannot, regardless of how few apprentices they run. The apprenticeship service account checks this against PAYE data, so an account with out-of-date PAYE details can fail the check for an employer who is genuinely eligible.",

      "A non-levy employer using gifted levy funds from another organisation remains eligible, which is not obvious and is worth knowing if you are brokering transfers.",

      "This sits on top of training that is already fully funded for under-25s at non-levy employers since 1 August. For a small employer taking on a nineteen-year-old, the position from October is free training, free assessment, and £2,000 towards the cost of employing them. That is a materially different proposition from a year ago, and it is the strongest recruitment argument providers have had in some time.",

      "For providers the practical action is to check which of your employers are genuinely non-levy, make sure their apprenticeship service accounts have current PAYE information, and get the ninety-day window into your conversations early. An employer who hires in July and starts the apprenticeship in November has missed it by a fortnight, and nobody finds that out until the claim fails."
    ],
    sources: [
      { label: "Growth and Skills Levy, Department for Education", url: "https://find-employer-schemes.education.gov.uk/interim/growth-and-skills-levy" },
      { label: "Apprenticeship funding rules 2026 to 2027", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
    ]
  },
  {
    id: "defunding-16",
    icon: "stop",
    summary: "Sixteen standards including Team Leader and Operations Manager lose funding, existing learners are safe, new starts are not.",
    title: "Sixteen standards lose funding from September 2026",
    date: "2026-09-01",
    route: "",
    tag: "Funding rules",
    urgency: "high",
    standfirst: "The largest single removal of funded standards since the levy began, aimed at redirecting spend towards younger apprentices.",
    body: [
      "Funding is being withdrawn from 16 apprenticeship standards from no earlier than 1 September 2026. The list includes several of the most heavily delivered management programmes in the country: Team Leader Level 3, Operations Manager Level 5, Coaching Professional Level 5, Improvement Practitioner Level 4 and Improvement Leader Level 6. It also covers Chartered Manager Degree Level 6, Cleaning Hygiene Operative Level 2, Custody and Detention Professional Level 3, Facilities Management Supervisor Level 3, Lead Practitioner in Adult Care Level 4, Learning and Skills Assessor Level 3, Learning and Skills Mentor Level 4, Outdoor Learning Specialist Level 5, Professional Security Operative Level 2, Public Sector Compliance Investigator and Officer Level 3, and Security First Line Manager Level 3.",
      "What it changed from: all 16 were fully funded standards available to any eligible employer, with several among the highest-volume programmes in the system. Team Leader and Operations Manager in particular functioned as the default progression route into management across almost every sector.",
      "The stated reason is budget pressure combined with a policy shift. Skills England notes the offer has grown beyond 700 standards while starts among 16 to 24 year olds have fallen roughly 40% over a decade, with growth concentrated in older, higher-level and more expensive provision.",
      "What follows: existing learners are unaffected and remain funded to completion. But no new starts can be funded after the cut-off, and the practical deadline is earlier than the formal one, because eligibility checks, contracting and onboarding typically take six to eight weeks. Providers with these standards in their portfolio face a real revenue question. Employers using them as a management pipeline need an alternative, and for most of the 16 no replacement standard has been announced."
    ],
    sources: [
      { label: "Skills England, Streamlining apprenticeships", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships" }
    ]
  },
  {
    id: "growth-skills-levy",
    icon: "coin",
    summary: "Funds now expire in 12 months, the 10% top-up is gone, and co-investment jumps from 5% to 25%.",
    title: "The Growth and Skills Levy: three financial changes that matter",
    date: "2026-08-01",
    route: "",
    tag: "Levy",
    urgency: "high",
    standfirst: "The rebrand is cosmetic. The changes underneath it are not.",
    body: [
      "The Apprenticeship Levy has been reworked as the Growth and Skills Levy, and three mechanical changes arrive with it that directly affect what employers can spend.",
      "First, expiry. Levy funds used to sit in an account for 24 months before expiring. New funds now expire after 12 months. Funds already in an account before the change run on the old 24-month clock, so most employers are temporarily managing two expiry timetables at once.",
      "Second, the top-up. Government previously added 10% to monthly levy contributions. That top-up has been removed on new funds, so employers now access only the value of what they actually paid in.",
      "Third, co-investment. When a levy payer exhausted their balance, they previously contributed 5% of further training costs with government paying 95%. That employer share rises to 25%, with government at 75%.",
      "What it changed from: a system where unspent levy was common and the cost of over-committing was low. What it changed to: one where underspending destroys money faster and overspending costs five times what it did.",
      "What follows: levy forecasting stops being an annual exercise and becomes a rolling one. Employers who historically let funds lapse now lose them within a year. Employers who routinely exceed their balance face a materially larger bill and should model 2026/27 spend before committing to new cohorts. There is a partial offset, the wider Growth and Skills Levy allows shorter units and non-apprenticeship training to be funded, giving more ways to use a balance before it expires."
    ],
    sources: [
      { label: "Apprenticeship Service, Budget 2025, Growth and Skills Levy", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/31398346955154-Budget-2025-Growth-and-Skills-Levy" }
    ]
  },
  {
    id: "level-7",
    icon: "cap",
    summary: "Master's-level apprenticeships are now funded only for under-22s, with two narrow exceptions.",
    title: "Level 7 funding withdrawn for new starters aged 22 and over",
    date: "2026-01-01",
    route: "",
    tag: "Funding rules",
    urgency: "high",
    standfirst: "Master's-level apprenticeships are now a young person's route, with two narrow exceptions.",
    body: [
      "From 1 January 2026, government funding for new starts on Level 7 apprenticeships was withdrawn for anyone aged 22 or over. Level 7 remains funded for apprentices aged 16 to 21, and for those aged 22 to 24 who have an Education, Health and Care plan or have been in local authority care.",
      "What it changed from: Level 7 was open to any eligible apprentice regardless of age, and had become one of the fastest-growing parts of the system. Senior Leader, Solicitor, Accountancy and Taxation Professional and Advanced Clinical Practitioner programmes were widely used by employers to develop existing senior staff.",
      "Apprentices who started before January 2026 continue to be funded through to completion, so this is a restriction on new starts only.",
      "The 2026/27 funding rules removed the transitional language around this change, which matters more than it sounds. It signals the restriction is now the settled baseline rather than a temporary measure that might be revisited.",
      "What follows: employers who used Level 7 to develop mid-career and senior staff have lost that funding route almost entirely and must either self-fund, use the wider Growth and Skills Levy flexibilities for shorter training, or redirect development spend. Providers with Level 7 portfolios have seen a demand cliff. There was a visible surge in Level 7 starts in late 2025 as employers enrolled ahead of the deadline, which contributed to the budget pressure now driving further streamlining decisions."
    ],
    sources: [
      { label: "GOV.UK, Apprenticeship funding rules", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
    ]
  },
  {
    id: "english-maths",
    icon: "book",
    summary: "Adults aged 19+ no longer need Level 2 English and maths to complete, unless the standard makes it mandatory.",
    title: "English and maths exit requirement made optional for apprentices aged 19+",
    date: "2025-02-11",
    route: "",
    tag: "Funding rules",
    urgency: "high",
    standfirst: "One of the largest single removals of a completion barrier in the history of the standard.",
    body: [
      "Since 11 February 2025, apprentices aged 19 or over at the start of their training no longer have to achieve Level 2 English and maths in order to complete their apprenticeship. The requirement became optional rather than mandatory.",
      "What it changed from: every apprentice had to hold or achieve English and maths at the relevant level before they could pass through gateway and complete. For adult apprentices returning to education after a long gap, functional skills was frequently the single reason a programme stalled or a learner withdrew.",
      "There is an important exception. Where English or maths forms an essential component of a mandatory qualification within the standard itself, it still has to be completed and evidenced before completion. That determination sits with the awarding organisation, so it must be confirmed standard by standard rather than assumed.",
      "The change applies to apprentices already on programme as well as new starts, and where content is removed from a training plan, the plan must be re-signed by the employer at the earliest opportunity and no later than the next progress review.",
      "What follows: achievement rates on adult programmes should improve, and the delivery cost of long functional skills provision falls. The trade-off is genuine and has been raised by sector bodies including the CIPD, adults completing an apprenticeship may now do so without demonstrating Level 2 literacy and numeracy, which affects transferability. Learners who opt out can still access these qualifications separately through Adult Skills Funding."
    ],
    sources: [
      { label: "GOV.UK, Apprenticeship funding rules 2024 to 2025 (the rules themselves)", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-2024-to-2025" },
      { label: "GOV.UK, Summary of changes, version 2, February 2025", url: "https://assets.publishing.service.gov.uk/media/67b32312b56d8b0856c2fd60/Apprenticeship_funding_rules_2024_to_2025_summary_of_changes.pdf" }
    ]
  },
  {
    id: "min-duration",
    icon: "clock",
    summary: "Programmes can now run to 8 months instead of 12, and this overrides the wording in your assessment plans.",
    title: "Minimum duration cut from 12 months to 8 months",
    date: "2025-08-28",
    route: "",
    tag: "Funding rules",
    urgency: "high",
    standfirst: "A structural change to what an apprenticeship is, and it overrides your assessment plans.",
    body: [
      "For apprenticeships starting on or after 1 August 2025, the minimum duration fell from 12 months to 8 months. Apprentices who started before that date remain on the 12-month minimum.",
      "The detail that catches providers out is the override. Many end-point assessment plans still contain wording specifying a 12-month minimum duration. The policy change supersedes those references. You do not need to wait for an assessment plan to be revised before delivering to the shorter minimum.",
      "What it changed from: a fixed 12-month floor that had been in place since the standards system began, originally introduced to prevent very short programmes being badged as apprenticeships.",
      "What follows: shorter programmes are viable where the occupational competence can genuinely be reached in the time. This suits standards with tighter occupational scope and employers who need faster responses to skills gaps. It sits alongside the new 8-month foundation apprenticeships, which were designed around this floor.",
      "The risks are practical. Off-the-job training requirements did not shrink proportionally, so a compressed programme concentrates the same hours into fewer months, which is harder on both employer release and learner workload. Providers should be careful that a shorter duration is a genuine judgement about occupational competence rather than a commercial reflex, because inspection and audit will look at whether the duration was justified for the individual apprentice."
    ],
    sources: [
      { label: "GOV.UK, Apprenticeship funding rules 2024 to 2025 (the rules themselves)", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-2024-to-2025" },
      { label: "GOV.UK, Summary of changes, version 2, February 2025", url: "https://assets.publishing.service.gov.uk/media/67b32312b56d8b0856c2fd60/Apprenticeship_funding_rules_2024_to_2025_summary_of_changes.pdf" }
    ]
  },
  {
    id: "sme-funding",
    icon: "shop",
    summary: "Under-25s at smaller employers are now fully funded, which quietly removes most of the case for levy transfers.",
    title: "Full funding for under-25s at non-levy employers",
    date: "2026-08-01",
    route: "",
    tag: "Levy",
    urgency: "medium",
    standfirst: "Co-investment disappears for younger apprentices at smaller employers, and takes much of the case for levy transfers with it.",
    body: [
      "From the 2026/27 academic year, small and medium employers who do not pay the levy receive 100% government funding for apprentices aged under 25. The 5% employer co-investment contribution is removed for that group.",
      "What it changed from: non-levy employers paid 5% of training costs up to the funding band maximum, with government covering 95%. Full funding was previously available only in narrower circumstances, typically for apprentices under 21 at employers with fewer than 50 staff.",
      "What follows, and this is the part most people miss: it substantially undercuts the rationale for levy transfers. Large employers have been able to transfer levy funds to SMEs, charities and flexi-job agencies, and many built social value and supply chain programmes around doing so. If an SME can now access full funding directly for anyone under 25, the transfer adds little for that cohort.",
      "Organisations that report levy transfer as a social value metric should revisit what they are actually claiming. The transfer mechanism still matters for apprentices aged 25 and over at non-levy employers, and for cases where an SME wants a specific provider relationship, but the headline case has weakened.",
      "For SMEs the practical effect is that an apprentice under 25 carries no direct training cost. That is worth knowing when you build a training budget or make the case for an apprenticeship programme internally. It is not a reason to prefer younger candidates: age is a protected characteristic under the Equality Act 2010, and selecting on it is unlawful regardless of the funding position."
    ],
    sources: [
      { label: "Apprenticeship Service, Budget 2025, Growth and Skills Levy", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/31398346955154-Budget-2025-Growth-and-Skills-Levy" }
    ]
  },
  {
    id: "units-foundation",
    icon: "blocks",
    summary: "Levy money can finally buy something shorter than a full apprenticeship.",
    title: "Apprenticeship units and foundation apprenticeships go live",
    date: "2026-04-01",
    route: "",
    tag: "Levy",
    urgency: "medium",
    standfirst: "Levy money can now buy something shorter than an apprenticeship.",
    body: [
      "From April 2026, two new products became fundable: short modular apprenticeship units, and foundation apprenticeships.",
      "Units are standalone blocks of training rather than full standards. The first wave targets nationally critical priorities. Approved examples include three Level 5 AI Leadership units at £750 each covering AI strategy, AI adoption and governance, and AI-led organisational transformation; Solar PV Installation and Maintenance and EV Charging Point Installation at £950 each; Welding, mechanised at £2,100; Battery Manufacturing and Electrical Fitting and Assembly at £1,650; and Permanent Modular Building Assembly at £3,200. They appear on the Skills England register filtered by programme type.",
      "Foundation apprenticeships are 8-month Level 2 programmes aimed at 16 to 21 year olds, and some 22 to 24 year olds with an EHC plan or care experience. Approved routes now include Building Services Engineering, Engineering and Manufacturing, Finishing Trades, Hardware Network and Infrastructure, Onsite Trades, Software and Data, Health and Social Care, Catering and Hospitality, and Retail Service, Supply and Administration, funded between £3,000 and £4,500.",
      "What it changed from: levy funds could only be spent on full apprenticeship standards. Employers with rapid skills-change needs, project-based workforces or staff who could not commit to a year-plus programme had no fundable option.",
      "What follows: more ways to use a levy balance before the new 12-month expiry bites. It also adds real complexity for providers, who now manage three product types with different rules, durations and funding arrangements running in parallel."
    ],
    sources: [
      { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
      { label: "GOV.UK, Funding rules for apprenticeships collection", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" }
    ]
  },
  {
    id: "epa-reform",
    icon: "check",
    summary: "Every assessment plan is being rewritten one group at a time, so two regimes run side by side for a year or more.",
    title: "Assessment reform: what the transition actually means",
    date: "2027-04-01",
    route: "",
    tag: "Funding rules",
    urgency: "medium",
    standfirst: "Every assessment plan is being rewritten, one group at a time, and both old and new rules are live simultaneously.",
    body: [
      "Skills England is revising all apprenticeship assessment plans. The rollout began in October 2025 and runs in phases across a 12 to 18 month transition, prioritising Group 1, standards aligned with the Industrial Strategy.",
      "The direction is towards proportionality. Assessment should match the competency being tested and remove duplication; where appropriate it can take place throughout the apprenticeship rather than only at the end; and providers will be able to deliver and mark elements of assessment. Assessment organisations, previously called end-point assessment organisations, continue to design assessments and assure the validity of outcomes. There is also more scope for remote assessment. Employers will be required to confirm behaviours before gateway.",
      "What it changed from: a uniform end-point assessment model where all assessment sat at the end, was delivered entirely by an independent EPAO, and followed a fixed plan per standard.",
      "Progress as of mid-2026: more than 100 reformed assessment plans are complete, and 328 standards are in development, with 108 having entered development in a single month. Draft plans are being published for public consultation.",
      "What follows, and this is the operational headache: until a given standard's revised plan is approved and available for starts, the existing EPA rules still apply to it. That means providers are running two assessment regimes side by side, sometimes within the same curriculum area, for a year or more. Track which of your standards have moved and which have not, because assuming either way will cause problems."
    ],
    sources: [
      { label: "GOV.UK, Changes to apprenticeship assessment 2025 to 2026", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-2025-to-2026/changes-to-apprenticeship-assessment-2025-to-2026" }
    ]
  },
  {
    id: "tlevel-placements",
    icon: "handshake",
    summary: "Providers get real latitude to design placements locally, but judgement moves onto you.",
    title: "A new delivery framework for T-Level industry placements",
    date: "2026-06-15",
    route: "",
    tag: "T-Levels",
    urgency: "high",
    standfirst: "Providers get more latitude to design placements around their students and their local employers.",
    body: [
      "Updated guidance for providers, published in June 2026, introduces a new delivery framework for T-Level industry placements. It gives providers more scope to determine the structure of a placement in a way that works for their students and local context.",
      "What it changed from: a more prescriptive model set out in the previous guidance, which included an annex on delivery approaches. That annex has been removed and replaced with a set of core principles for industry placements. Example industry placement objective templates for the hair and beauty and catering and hospitality routes were also removed.",
      "The placement itself remains a substantial commitment, around 45 days with an employer, and remains the element providers most often report as the constraint on scaling T-Level delivery.",
      "Supporting funding continues. For 2025/26, T-Level funding included a 5% uplift plus £550 per student towards industry placement costs. The Employer Support Fund continues into 2026/27, helping employers delivering the Health T-Level and SMEs delivering all T-Levels with essential placement costs. T-Levels benefit from nearly £800 million of additional investment in the 2026/27 financial year.",
      "What follows: if your placement model was built around the old annex, it needs revisiting against the core principles instead. The flexibility is real, but it moves judgement onto the provider, which means placement quality and the evidence for it now rest more heavily on local decision-making. DfE is also procuring new T-Level Industry Placement Support Services from September 2026."
    ],
    sources: [
      { label: "GOV.UK, T-Level industry placements: guidance for providers", url: "https://www.gov.uk/government/publications/t-level-industry-placements-guidance-for-providers" }
    ]
  },
  {
    id: "admin-assistant",
    icon: "desk",
    summary: "A brand new Level 2 entry point into business administration, already restricted to under-25s.",
    title: "Administration Assistant Level 2 restricted to ages 16 to 24",
    date: "2026-08-01",
    route: "business-administration",
    tag: "Standard",
    urgency: "medium",
    standfirst: "A brand new standard arrives already narrowed to young people.",
    body: [
      "The Level 2 Administration Assistant standard (ST1472) has been approved with a £4,000 funding band and a 12-month duration, and version 2.0 is approved for delivery from 1 August 2026. Alongside approval, the 2026/27 funding rules introduce an age restriction: apprentices are eligible only if aged 16 to 24 at the start of the apprenticeship.",
      "What it changed from: there was no funded Level 2 entry point in business administration. The Business Administrator standard sits at Level 3, which left a gap for genuine entry-level administrative roles and for learners not ready to start at Level 3.",
      "The age restriction is notable because it applies from the outset rather than being retrofitted, and it fits the wider pattern across the 2026/27 rules of directing funding towards younger apprentices.",
      "On the pathway, this standard now forms the bottom rung of the business and administration route. Above it sit Business Administrator at Level 3 and, until September 2026, Team Leader at Level 3, though Team Leader is one of the 16 standards losing funding, which removes the natural next step and leaves the route's progression ladder with a gap.",
      "What follows: providers can offer a funded Level 2 administrative programme for the first time, but only to under-25s, so adult career-changers into administration have no funded entry route at Level 2. Employers should map their administrative pipeline against both this restriction and the Team Leader defunding before planning 2026/27 cohorts."
    ],
    sources: [
      { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
      { label: "GOV.UK, Funding rules for apprenticeships collection", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
      { label: "GOV.UK, Apprenticeship funding rules", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
    ]
  },
  {
    id: "low-carbon-heating",
    icon: "flame",
    summary: "The construction route finally has a joined-up net zero ladder from 16 through to technician.",
    title: "Low Carbon Heating Engineering joins the Building Services T-Level",
    date: "2026-09-01",
    route: "construction",
    tag: "T-Levels",
    urgency: "medium",
    standfirst: "The construction pathway gets a joined-up net zero route from 16 through to technician.",
    body: [
      "A new occupational specialism in Low Carbon Heating Engineering has been added to the T-Level in Building Services Engineering for Construction, ready for delivery from September 2026.",
      "What it changed from: the Building Services Engineering T-Level covered electrical, plumbing, heating and ventilation systems, but had no specialism dedicated to heat pumps and low carbon heating specifically, despite this being one of the sharpest skills shortages in the sector.",
      "The pathway effect is the interesting part. On the construction route there is now a visible progression line: the Building Services Engineering foundation apprenticeship at Level 2 (FA0001, 8 months, £4,000); this T-Level specialism at Level 3; and the Low Carbon Heating Technician apprenticeship at Level 3 (ST1020, 36 months, £22,000), described as a skilled heat pump installer. There are also new Level 3 apprenticeship units in Solar PV Installation and Maintenance and EV Charging Point Installation at £950 each, giving employers a way to upskill existing staff without a full programme.",
      "What follows: providers on the construction route can now offer a coherent 16-to-technician offer in low carbon heating rather than isolated qualifications. For employers in heating and renewables, this is the first year the full ladder exists, which matters for workforce planning against heat pump installation targets. Check local employer demand before committing, placement capacity in this specialism is untested."
    ],
    sources: [
      { label: "T-Levels update, 10 March 2026", url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026" }
    ]
  },
  {
    id: "rules-2627",
    icon: "layers",
    summary: "Three rulebooks are live at once and which applies depends on the learner, not the date.",
    title: "The 2026 to 2027 funding rules, and why three rulebooks are live at once",
    date: "2026-04-22",
    route: "",
    tag: "Funding rules",
    urgency: "high",
    standfirst: "Which rules apply depends on when each apprentice started, not on today's date.",
    body: [
      "The 2026 to 2027 apprenticeship funding rules have been published as a separate document. This is routine, but the consequence is not always handled well.",
      "Funding rules apply according to each apprentice's start date. Apprenticeships starting between 1 August 2024 and 31 July 2025 follow the 2024/25 rules. Starts between 1 August 2025 and 31 July 2026 follow the 2025/26 rules, now at version 3. Starts from 1 August 2026 follow the 2026/27 rules. All three are live simultaneously and providers must follow the correct set per apprentice.",
      "There are exceptions that cut across start dates. Some rules apply to all learners regardless of when they began, changes tied to a new version of a standard are one example, and the English and maths change from February 2025 was applied to existing learners too. These are set out explicitly in the rules and should not be assumed either way.",
      "What is new for 2026/27: the Level 7 age restriction is now baseline rather than transitional; the Administration Assistant Level 2 age restriction is added; the Skills Bootcamp exclusion is made explicit, so an individual on a government-funded Skills Bootcamp cannot receive apprenticeship funding at the same time; and the Growth and Skills Levy financial changes take effect.",
      "What follows: a single compliance question now has three possible correct answers depending on the learner. Audit exposure sits in assuming the current rulebook applies to everyone on programme."
    ],
    sources: [
      { label: "GOV.UK, Apprenticeship funding rules", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
    ]
  },
  {
    id: "foundation-year",
    icon: "signpost",
    summary: "A rename that signals a wider role, ahead of Level 2 reform replacing it entirely.",
    title: "The T-Level Foundation Year becomes the Foundation Year",
    date: "2027-09-01",
    route: "",
    tag: "T-Levels",
    urgency: "medium",
    standfirst: "A rename that signals a wider role, ahead of Level 2 reform replacing it entirely.",
    body: [
      "From 2027 the T-Level Foundation Year will be renamed the Foundation Year, reflecting its role in supporting progression to a broader range of Level 3 options rather than only T-Levels. It remains unchanged for 2026.",
      "What it changed from: the Foundation Year was explicitly framed as a pre-T-Level programme, for students who were not yet ready to start a T-Level. In practice many students used it to progress to other Level 3 routes, so the name understated what it did.",
      "The larger context is Level 2 reform. Two new qualifications arrive in September 2027: Foundation Certificates on a one year further study pathway, leading to Level 3 study including T-Levels, and Occupational Certificates on a two year occupational pathway, leading to employment and Level 2 apprenticeships. As Foundation Certificates are introduced subject by subject, they gradually replace the Foundation Year, with full replacement by 2030/31.",
      "Alongside this sits a reworked T-Level timetable. The September 2026 implementation plan confirms new T-Levels in social care and in sport, physical activity and health for 2028, with several other subjects pushed back. Existing T-Levels are being revised rather than left alone, and Ofqual's proposal to allow learners to resit individual core exam papers is now being implemented rather than consulted on.",
      "What follows: curriculum planning for 2027 entry needs to account for a programme that is being renamed and then progressively withdrawn. Providers running Foundation Year provision should track which subjects get a Foundation Certificate first, as that determines the order in which their own offer needs to change. Delivery guidance for the renamed programme is due before 2027/28."
    ],
    sources: [
      { label: "Post-16 pathways implementation plan", url: "https://www.gov.uk/government/publications/post-16-pathways-implementation-plan/post-16-pathways-implementation-plan" },
      { label: "T-Levels update, 10 March 2026", url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026" }
    ]
  }
];

/* ---------- 4. HORIZON -------------------------------------------------
   Forward look. What is coming, what is uncertain, and what could bite.
   confidence : "confirmed" | "signalled" | "speculative"
   ----------------------------------------------------------------------- */

const HORIZON = [
  {
    window: "Winter 2026/27",
    title: "Funding band decisions from the June review",
    confidence: "signalled",
    risk: "medium",
    detail: "In June the skills minister asked Skills England which standards used by young people are underfunded, with recommended rates due by October. Customer Service Practitioner (Level 2) and Customer Service Specialist (Level 3) now have revised versions on the register with no band set, and AELP says the decision is waiting on ministers. A lead-in of up to six months starts once a band is approved.",
    watch: "The band each revised standard is approved with, and the switchover date that follows. Until then the current £3,500 and £4,000 bands apply."
  },
  {
    window: "December 2026 to early 2027",
    title: "Government response to the Milburn review",
    confidence: "signalled",
    risk: "high",
    detail: "Government has said it will respond to the review before the end of the year, with a White Paper early in 2027. The review proposes spending every pound of Levy on apprenticeships, full funding for under-25s through a direct funding model, and a 25% cut to government funding for over-25s, with apprenticeship and FE funding reforms timed for 2028.",
    watch: "Which funding proposals the response accepts, and whether the 25% cut for over-25s survives. That is the one that changes what adult upskilling programmes cost."
  },
  {
    window: "Now to September 2026",
    title: "Enrolment cliff on the 16 defunded standards",
    confidence: "confirmed",
    risk: "high",
    detail: "No new funded starts on Team Leader, Operations Manager, Coaching Professional and 13 others after the cut-off. The real deadline is earlier than the formal one, eligibility checks and contracting typically take six to eight weeks, so June was the practical last call for a clean start.",
    watch: "Whether any replacement standards are announced. For most of the 16, none has been."
  },
  {
    window: "2026/27 academic year",
    title: "Further streamlining of the standards suite",
    confidence: "signalled",
    risk: "high",
    detail: "Skills England and DWP have held employer meetings on reviewing the 700-plus standards. Ministers have said nothing is decided 'yet'. Sector bodies including the CBI have publicly objected. FE Week reporting suggests attendees left with a fear that further management and progression standards could go.",
    watch: "Any second defunding list. Employers relying on a single standard for a whole progression route are the most exposed."
  },
  {
    window: "From August 2026, rolling",
    title: "Levy balances expiring twelve months earlier",
    confidence: "confirmed",
    risk: "high",
    detail: "New funds expire after 12 months rather than 24, while older funds still run on the 24-month clock. Most employers are managing two expiry timetables at once for the first year, which is exactly when errors happen.",
    watch: "Your first month where funds expire unspent. Model it now rather than discovering it in a statement."
  },
  {
    window: "September 2026 onwards",
    title: "The 25% co-investment rate needs confirming",
    confidence: "signalled",
    risk: "medium",
    detail: "Co-investment for levy payers who exhaust their balance rises from 5% to 25%. Sector commentary indicates further guidance on the operation of this rate was still expected, and sector bodies continue to press for relief for under-25s, though no change has been confirmed.",
    watch: "Updated guidance on how the rate is applied in practice, particularly for part-year balances."
  },
  {
    window: "Through 2026 and 2027",
    title: "Two assessment regimes running side by side",
    confidence: "confirmed",
    risk: "medium",
    detail: "Reformed assessment plans arrive standard by standard across a 12 to 18 month transition. Over 100 are complete and 328 standards are in development. Until a standard's revised plan is approved, the old EPA rules still apply to it.",
    watch: "Which of your specific standards have moved. Assuming either regime applies across your portfolio will cause a compliance problem."
  },
  {
    window: "During 2026",
    title: "Detailed Growth and Skills Levy offer still to land",
    confidence: "signalled",
    risk: "medium",
    detail: "The CIPD notes that further detail is expected through additional guidance and a fuller Growth and Skills Levy offer during 2026, and that many implementation aspects have not yet been set out in full.",
    watch: "What non-apprenticeship training becomes fundable, and on what terms. This determines whether the flexibility is real or nominal."
  },
  {
    window: "September 2026 and 2027",
    title: "T-Level expansion and Level 2 reform",
    confidence: "confirmed",
    risk: "medium",
    detail: "The largest expansion of T-Level subjects since launch, including Care Services and Sports, Fitness and Exercise Science. Level 2 reform introduces Further Study and Occupational pathways which will gradually replace the Foundation Year from 2027. Finance T-Level takes its last enrolments in September 2026.",
    watch: "The order in which subjects get a Further Study pathway, it sets the sequence your own offer has to change in."
  },
  {
    window: "Ongoing",
    title: "Budget pressure is the underlying driver",
    confidence: "confirmed",
    risk: "high",
    detail: "DfE is expected to overspend its apprenticeships budget, driven by growth in older, higher-level and more expensive provision. Most recent restrictions, Level 7, defunding, age limits, the top-up removal, trace back to this. An additional £725m is being invested in the Growth and Skills Levy to support 50,000 more young people.",
    watch: "Treat any programme concentrated on older or higher-level apprentices as carrying policy risk, not just delivery risk."
  }
];

/* ---------- 5. COMPLIANCE CALENDAR ------------------------------------
   type : "deadline" | "change" | "window" | "watch"
   ----------------------------------------------------------------------- */

const MILESTONES = [
  {
    date: "2026-09-01",
    title: "Funding withdrawn from 16 standards",
    scope:"standards", standards:["Team Leader","Operations Manager","Coaching Professional","Improvement Practitioner","Improvement Leader","Chartered Manager (degree)","Cleaning Hygiene Operative","Custody and Detention Professional","Facilities Management Supervisor","Lead Practitioner in Adult Care","Learning and Skills Assessor","Learning and Skills Mentor","Outdoor Learning Specialist","Professional Security Operative","Public Sector Compliance Investigator and Officer","Security First Line Manager"], routes:[],
    type: "deadline", urgency: "high",
    who: "Providers and employers",
    action: "No new funded starts on the 16 standards after this date. Confirm every intended learner is enrolled and on-programme. Existing learners are unaffected and remain funded to completion.",
    article: "defunding-16"
  },
  {
    date: "2026-09-01",
    title: "Low Carbon Heating specialism available",
    scope:"route", standards:[], routes:["construction"],
    type: "change", urgency: "medium",
    who: "Construction providers",
    action: "First delivery of the new occupational specialism in the Building Services Engineering T-Level. Confirm placement capacity with local heating and renewables employers.",
    article: "low-carbon-heating"
  },
  {
    date: "2026-09-01",
    title: "Last enrolments for the Finance T-Level",
    scope:"route", standards:[], routes:["legal-finance-accounting"],
    type: "deadline", urgency: "medium",
    who: "Providers",
    action: "New enrolments on the Finance T-Level cease after September 2026. Plan an alternative offer for prospective students in this subject, such as Accounting.",
    article: ""
  },
  {
    date: "2026-12-31",
    title: "Review levy balance against the new 12-month expiry",
    scope:"all", standards:[], routes:[],
    type: "watch", urgency: "high",
    who: "Levy-paying employers",
    action: "Funds paid in from August 2026 expire 12 months later. Run a forecast before the calendar year ends to identify what would lapse and commit it, including to units and foundation apprenticeships.",
    article: "growth-skills-levy"
  },
  {
    date: "2027-01-01",
    title: "Level 7 restriction fully embedded",
    scope:"all", standards:[], routes:[],
    type: "change", urgency: "medium",
    who: "Employers",
    action: "One year on from the restriction. Any remaining pre-2026 Level 7 apprentices should be tracked to completion; no new over-22 starts are fundable.",
    article: "level-7"
  },
  {
    date: "2027-04-01",
    title: "Assessment plan transition completes",
    scope:"all", standards:[], routes:[],
    type: "deadline", urgency: "medium",
    who: "Providers and assessment organisations",
    action: "End of the 12 to 18 month transition window. Audit which of your standards have moved to reformed assessment plans and which have not, and align internal quality processes to each.",
    article: "epa-reform"
  },
  {
    date: "2027-08-01",
    title: "2027 to 2028 funding rules take effect",
    scope:"all", standards:[], routes:[],
    type: "change", urgency: "medium",
    who: "Providers",
    action: "New rules apply to starts from this date. Three or four rulebooks will be live at once. Confirm your MIS applies the correct rule set per apprentice start date.",
    article: "rules-2627"
  },
  {
    date: "2027-09-01",
    title: "Foundation Year renamed; Further Study pathways begin",
    scope:"all", standards:[], routes:[],
    type: "change", urgency: "medium",
    who: "Providers",
    action: "The T-Level Foundation Year becomes the Foundation Year, and Further Study and Occupational pathways start being introduced subject by subject, gradually replacing it.",
    article: "foundation-year"
  },
  {
    date: "2028-09-01",
    title: "Social Care T-Level first delivery",
    scope:"route", standards:[], routes:["care-services"],
    type: "change", urgency: "low",
    who: "Care services providers",
    action: "The Social Care T-Level becomes available. Begin employer placement conversations well ahead, care placements need safeguarding clearance and lead time.",
    article: ""
  }
];

MILESTONES.push(
  { date:"2026-09-30", title:"Confirm every 2026/27 start is on the correct rulebook",
    scope:"all", standards:[], routes:[],
    type:"watch", urgency:"medium", who:"Providers",
    action:"Three rulebooks are live at once. Audit your MIS to confirm each apprentice is being funded under the rules that applied on their start date, not the current year's.",
    article:"rules-2627" },
  { date:"2026-11-30", title:"Plan replacement provision for defunded management standards",
    scope:"standards", standards:["Team Leader","Operations Manager","Coaching Professional"], routes:[],
    type:"watch", urgency:"high", who:"Providers and employers",
    action:"With no announced replacement for most of the 16, decide now whether to move learners to an adjacent standard, use apprenticeship units, or fund development outside the levy.",
    article:"defunding-16" },
  { date:"2027-01-31", title:"Review off-the-job hours against the new annex",
    scope:"all", standards:[], routes:[],
    type:"watch", urgency:"medium", who:"Providers",
    action:"Version 3 of the 2025/26 rules added an annex setting minimum off-the-job training by standard. Check your planned hours per programme against it.",
    article:"" },
  { date:"2027-07-31", title:"2026/27 funding year ends",
    scope:"all", standards:[], routes:[],
    type:"deadline", urgency:"medium", who:"Providers and employers",
    action:"Final date for starts under the 2026/27 rules. Reservations, ILR records and subcontractor declarations should be reconciled before year end.",
    article:"" }
);

MILESTONES.push(
  { date:"2027-02-08", title:"National Apprenticeship Week 2027",
    scope:"all", standards:[], routes:[],
    type:"window", urgency:"low", who:"Providers and employers",
    action:"The sector's main annual campaign week, usually early February. Historically the window in which apprenticeship policy announcements are made, so worth watching as well as taking part in.",
    article:"" },
  { date:"2026-10-12", title:"T Levels Week 2026",
    scope:"all", standards:[], routes:[],
    type:"window", urgency:"low", who:"Providers and employers",
    action:"Annual T Levels campaign week each October. A practical window for employer engagement and recruiting industry placements for the following academic year.",
    article:"tlevel-placements" },
  { date:"2027-10-11", title:"T Levels Week 2027",
    scope:"all", standards:[], routes:[],
    type:"window", urgency:"low", who:"Providers and employers",
    action:"Falls in the first year of the renamed Foundation Year and the new Further Study pathways, so expect the messaging to change.",
    article:"foundation-year" },
  { date:"2026-10-01", title:"£2,000 hiring payment starts for non-levy employers",
    scope:"all", standards:[], routes:[],
    type:"change", urgency:"high", who:"Non-levy employers and their providers",
    action:"Applies to apprentices aged 16 to 24 starting from 1 October 2026 who joined the employer within the previous 3 months. Paid in two instalments, the first after 90 days. Check your onboarding records capture the job start date, since eligibility depends on it.",
    article:"" },
  { date:"2026-09-30", title:"Subcontracting review concludes",
    scope:"all", standards:[], routes:[],
    type:"watch", urgency:"medium", who:"Providers using subcontractors",
    action:"DWP is reviewing the whole subcontracting section, policy, rules, evidence requirements and definitions, with sector bodies. Changes take effect from 2027 and new subcontractor definitions are likely from 1 January 2027.",
    article:"" }
);

/* ---------- 6. STANDARDS REGISTER --------------------------------------
   A working subset of the Skills England register, grouped by route.
   changed : "" means no change recorded since the date in "since".
   ----------------------------------------------------------------------- */

/* ---------- 6. STANDARDS REGISTER --------------------------------------
   The register now lives in its own file, standards.js, which loads before
   this one. That separation is deliberate: the importer and the sync job
   rewrite standards.js, and nothing they do can touch the written content
   in here. If STANDARDS is missing, the pages fail loudly rather than
   silently showing an empty register.
   ----------------------------------------------------------------------- */

if(typeof STANDARDS === "undefined"){
  console.error("standards.js did not load. Add <script src=\"standards.js\"></script> before data.js.");
}


/* ---------- 7. FURTHER READING -----------------------------------------
   Reputable places to read more. Shown on the articles page.
   type : "official" | "press" | "sector" | "provider"
   ----------------------------------------------------------------------- */

const FURTHER_READING = [
  {
    name: "FE Week",
    type: "press",
    what: "The trade paper of record for further education and skills. First to report the defunding list and the streamlining review, and the place where policy leaks tend to surface before official guidance.",
    url: "https://feweek.co.uk/"
  },
  {
    name: "Skills England, Apprenticeship finder",
    type: "official",
    what: "The register itself. Every standard, its version history, funding band, duration and status. Filter by route, level or approval date, and download the full list as a CSV.",
    url: "https://skillsengland.education.gov.uk/apprenticeships/"
  },
  {
    name: "Skills England, Occupational maps",
    type: "official",
    what: "How standards, T-Levels and other technical qualifications connect across the 15 routes, plus progression maps showing where each one can lead. Has a public API.",
    url: "https://occupational-maps.skillsengland.education.gov.uk/"
  },
  {
    name: "GOV.UK, Apprenticeship funding rules",
    type: "official",
    what: "The rulebooks themselves, published per funding year with a summary of changes. If a Skills Radar article and the rules disagree, the rules win.",
    url: "https://www.gov.uk/guidance/apprenticeship-funding-rules"
  },
  {
    name: "Apprenticeship Service help centre",
    type: "official",
    what: "Operational guidance for employers and providers, including the Growth and Skills Levy changes, streamlining, foundation apprenticeships and apprenticeship units.",
    url: "https://help.apprenticeships.education.gov.uk/"
  },
  {
    name: "T Levels support for schools and colleges",
    type: "official",
    what: "Provider-facing T-Level updates, including the monthly policy bulletins that carry industry placement and subject changes before they reach GOV.UK.",
    url: "https://support.tlevels.gov.uk/"
  },
  {
    name: "CIPD",
    type: "sector",
    what: "The professional body for HR and people development. Useful for the employer-side reading of levy reform, and among the more willing to name trade-offs rather than just summarise.",
    url: "https://www.cipd.org/uk/"
  },
  {
    name: "Association of Employment and Learning Providers",
    type: "sector",
    what: "Represents independent training providers and is consulted on the funding rules before publication. Its responses often signal where rules are likely to shift.",
    url: "https://www.aelp.org.uk/"
  },
  {
    name: "Association of Colleges",
    type: "sector",
    what: "Represents colleges, and is closest to the T-Level and Level 2 reform picture including the Foundation Year transition.",
    url: "https://www.aoc.co.uk/"
  },
  {
    name: "NCFE, apprenticeship reform updates",
    type: "provider",
    what: "An awarding organisation tracking the reformed assessment plan rollout, with a status page showing which standards have moved and which are still in development.",
    url: "https://www.ncfe.org.uk/epa-and-apprenticeship-assessment/apprenticeship-assessment-reforms/apprenticeship-reform-updates/"
  },
  {
    name: "Gateway Qualifications, apprenticeship reforms",
    type: "provider",
    what: "Assessment-organisation view of the reform programme, including the changes to apprenticeship assessment companion document and the indicative timeline.",
    url: "https://www.gatewayqualifications.org.uk/end-point-assessment/apprenticeship-reforms/"
  },
  {
    name: "Ofqual",
    type: "official",
    what: "The regulator. Relevant for T-Level assessment changes, including the consultation on allowing learners to retake core exams individually.",
    url: "https://www.gov.uk/government/organisations/ofqual"
  }
];


/* ---------- 7. FURTHER READING ----------------------------------------
   Reputable places to follow this beat. Grouped by topic so the articles
   page can suggest relevant onward reading.
   ----------------------------------------------------------------------- */

const READING = [
  { name:"FE Week", url:"https://feweek.co.uk/", tags:["Funding rules","Levy","Standard","T-Levels"],
    note:"The trade paper of record for further education. Breaks most funding and defunding stories first." },
  { name:"Skills England", url:"https://skillsengland.education.gov.uk/", tags:["Standard","Funding rules"],
    note:"The apprenticeship register itself, plus policy notices attached to the search page." },
  { name:"Apprenticeship Service help centre", url:"https://help.apprenticeships.education.gov.uk/", tags:["Levy","Funding rules"],
    note:"Where levy and funding operational guidance actually lands, usually before it reaches GOV.UK." },
  { name:"GOV.UK apprenticeship funding rules", url:"https://www.gov.uk/guidance/apprenticeship-funding-rules", tags:["Funding rules","Levy"],
    note:"The rules themselves. Always the final word over any summary, including ours." },
  { name:"T Levels provider support", url:"https://support.tlevels.gov.uk/", tags:["T-Levels"],
    note:"DfE's own update service for schools and colleges delivering T-Levels." },
  { name:"CIPD", url:"https://www.cipd.org/uk/", tags:["Levy","Funding rules"],
    note:"Reliable employer-side analysis of levy reform and what it means for people teams." },
  { name:"Association of Employment and Learning Providers", url:"https://www.aelp.org.uk/", tags:["Funding rules","Standard"],
    note:"Provider representative body. Useful for reading where the sector is pushing back." },
  { name:"Association of Colleges", url:"https://www.aoc.co.uk/", tags:["T-Levels","Funding rules"],
    note:"College-side policy commentary, particularly strong on 16-19 and T-Level delivery." },
  { name:"Ofqual", url:"https://www.gov.uk/government/organisations/ofqual", tags:["T-Levels","Funding rules"],
    note:"Consultations on assessment and qualification reform, including T-Level exam retakes." },
  { name:"NCFE apprenticeship reform updates", url:"https://www.ncfe.org.uk/", tags:["Funding rules","Standard"],
    note:"An awarding organisation tracking reformed assessment plan progress standard by standard." }
];

/* ---------- 8. 2026/27 FUNDING RULES INDEX ------------------------------
   A searchable index of the August 2026 to July 2027 apprenticeship funding
   rules. Paragraph numbers are the real ones from the published document.
   "related" lists other sections a reader should check at the same time  to 
   this drives the "you should also review" suggestions.
   ----------------------------------------------------------------------- */

const RULES_DOC = {
  title: "Apprenticeship funding rules: August 2026 to July 2027",
  version: "Version 3, published 29 July 2026",
  applies: "Apprenticeships starting on or after 1 August 2026",
  history: "Draft published 22 April 2026. Version 1 on 15 June, version 2 on 15 July, version 3 on 29 July to reflect updates to co-investment policy.",
  landing: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027",
  changes: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1",
  collection: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
  guidance: "https://www.gov.uk/guidance/apprenticeship-funding-rules",
  owner: "Department for Work and Pensions",
  licence: "Crown copyright, licensed under the Open Government Licence v3.0"
};

/* Sections of the 2026/27 rules, with the real paragraph numbers.
   "related" drives the "you should also review" suggestions. */

/* The thirty sections, grouped so the rules page can present them as
   collapsible blocks rather than one long list. Grouped by the question
   someone is actually asking, not by the rulebook's own order. */
const RULES_GROUPS = [
  { id: "who",      name: "Who can be funded",
    blurb: "Whether this apprentice, on this programme, can be funded at all. The first thing to check and the most common reason a start is rejected.",
    sections: ["eligibility", "programme-eligibility", "prior-learning", "initial-assessment", "annex-a"] },

  { id: "employ",   name: "Employment and the agreement",
    blurb: "The contract, the hours, the wage, and what has to be in place before training starts.",
    sections: ["employment", "wages", "qualifying-days"] },

  { id: "delivery", name: "Delivering the training",
    blurb: "Off-the-job hours, the training plan, progress reviews, and support for English, maths and learning needs.",
    sections: ["off-the-job", "training-plan", "progress-reviews", "english-maths", "learning-support"] },

  { id: "money",    name: "Paying for it",
    blurb: "What can be funded, how the price is set, co-investment rates, and the account the money comes from.",
    sections: ["what-funded", "price", "co-investment", "service-account", "reservations", "transfers", "subsidy"] },

  { id: "extra",    name: "Payments you can claim",
    blurb: "The additional payments, the care leaver bursary, and the hiring payment for smaller employers.",
    sections: ["additional-payments", "hiring-payment", "foundation"] },

  { id: "changes",  name: "When something changes",
    blurb: "Breaks in learning, redundancy, a change of employer, and moving an apprentice to a new version of a standard.",
    sections: ["change-circumstance", "breaks", "new-version"] },

  { id: "other",    name: "Assessment, subcontracting and the rest",
    blurb: "End-point assessment, subcontracting rules, and the parts that do not sit anywhere else.",
    sections: ["assessment", "subcontracting", "intro", "glossary"] }
];

const RULES_SECTIONS = [
  { id:"intro", name:"Introduction and purpose", paras:"2, 5, 13, 15, 26",
    terms:["introduction","purpose","scope","growth and skills levy","dwp","machinery of government","apprenticeship units","growth pilot","end-point assessment terminology"],
    gist:"Confirms the rules may change at any time, including to funding and to the products available under the growth and skills levy. Language and definitions were updated following the transfer of responsibility for apprenticeships from DfE to DWP. Reference to Annex C is removed, minimum off-the-job volumes now sit on the Skills England website against each standard. Rules for apprenticeship units, live since April 2026, are included; the Growth Pilot ended in March 2026.",
    related:["off-the-job","subcontracting"] },

  { id:"eligibility", name:"Learner eligibility", paras:"30.5, 33, 34.5, 34.6.4",
    terms:["eligibility","eligible","age","50% in England","working hours","administration assistant","st1472","skills bootcamp","visa","residency","ordinary residence"],
    gist:"Working hours no longer all need to be known in advance to meet the 50% in England rule. Apprentices starting the Level 2 Administration Assistant standard (ST1472) are only eligible if aged 16 to 24 at the start, or 15 where their 16th birthday falls between the last Friday of June and 31 August. Individuals on a government-funded Skills Bootcamp are not eligible for apprenticeship funding. Evidence requirements around visas and ordinary residence were clarified.",
    related:["english-maths","co-investment","prior-learning"] },

  { id:"prior-learning", name:"Recognition of prior learning and experience", paras:"38.2, 38.3, 39.2.1",
    terms:["prior learning","rpl","skills scan","accelerated apprenticeship","regulated professions","progression profiles"],
    gist:"A skills scan can be conducted against a training plan provided it maps to the standard's outcomes. The term accelerated apprenticeship has been dropped as it is no longer used, and progression profiles linked to Skills Bootcamps have gone because the product was never developed. A list of regulated professions has been added.",
    related:["initial-assessment","eligibility"] },

  { id:"learning-support", name:"Apprentices who need learning support", paras:"44.5",
    terms:["learning support","support","disability","permanent disability","light touch","reviews"],
    gist:"Where a learning support need is stable because of a permanent disability and is unlikely to change, reviews may be light-touch rather than full.",
    related:["english-maths","progress-reviews"] },

  { id:"english-maths", name:"Support for English and maths training", paras:"47, 49.2, 49.3, 50.2, 52.2, 54.2.1, 57.2, 60",
    terms:["english","maths","functional skills","initial assessment","opt in","opt out","19 plus","distance learning","adult skills fund","exempt","level 1","level 2"],
    gist:"The provider must establish at initial assessment whether the apprentice will study a standalone English or maths qualification. Where English or maths is an essential component of a mandatory qualification it must be completed. Training must not be delivered fully by self-directed distance learning. If a 19+ apprentice opts in then withdraws, the provider must withdraw them to the last day of learning. Apprentices may use their adult skills fund statutory entitlement alongside an apprenticeship. Providers must still support exempt apprentices to develop these skills.",
    related:["initial-assessment","training-plan","eligibility","off-the-job"] },

  { id:"initial-assessment", name:"The outcome of the initial assessment", paras:"65.4",
    terms:["initial assessment","job role","occupational competence","substantial link"],
    gist:"The link between the job role and the apprenticeship must be clear and substantial, with the apprenticeship leading to full occupational competence for that role.",
    related:["prior-learning","training-plan","programme-eligibility"] },

  { id:"programme-eligibility", name:"Programme eligibility", paras:"67, 68, 68.3",
    terms:["programme eligibility","ksb","knowledge skills behaviours","approved standard","level 7","level 6","non-mandatory qualification","funding agreement","restrictions"],
    gist:"All new apprentices must start on an approved standard that is eligible for funding, and providers must comply with any restrictions on specific standards in their own funding agreement. A Level 7 non-mandatory unit or qualification must not be used to deliver the content of a Level 6 standard.",
    related:["eligibility","what-funded"] },

  { id:"employment", name:"Employment arrangements and the apprenticeship agreement", paras:"69.2, 70.4",
    terms:["employment","paye","apprenticeship agreement","planned end date","ilr","extended"],
    gist:"The employer must keep their PAYE information in their apprenticeship service account up to date. The original ILR planned end date must not change once submitted, even where the apprenticeship agreement is extended, unless there has been a break in learning and a subsequent restart.",
    related:["wages","service-account","breaks"] },

  { id:"wages", name:"Apprentice wages", paras:"76.1",
    terms:["wages","pay","national minimum wage","nmw","withdraw"],
    gist:"If a provider is made aware that a learner is not being paid in line with the National Minimum Wage Regulations, the learner must be withdrawn from the programme.",
    related:["employment"] },

  { id:"off-the-job", name:"Off-the-job training", paras:"85, 90, 91, 95.1",
    terms:["off the job","otj","off-the-job","annex c","actual hours","evidence","subcontractor","active learning","minimum volume"],
    gist:"Annex C has been removed, the minimum volume of off-the-job training for each standard is now published on the Skills England website against that standard. Only eligible off-the-job training can go in the actual hours field. The provider is responsible for evidencing all required off-the-job training even where a subcontractor or the employer delivers it. Active learning does not include standalone English and maths qualifications.",
    related:["training-plan","english-maths","subcontracting"] },

  { id:"training-plan", name:"The training plan", paras:"100.3, 101",
    terms:["training plan","initial assessment summary","gateway","sign off","delivered"],
    gist:"Providers may include a summary of the initial assessment on the training plan. At the end of the programme the employer, provider and learner must agree that the content of the training plan has been delivered, recorded either in the plan or in the provider's gateway review process.",
    related:["initial-assessment","progress-reviews","assessment"] },

  { id:"progress-reviews", name:"Progress reviews", paras:"102.1",
    terms:["progress review","review","timetable","6 months","frequency"],
    gist:"Where an alternative progress review timetable is agreed with the employer, it must be agreed in advance and reviews must be no more than 6 months apart.",
    related:["training-plan","learning-support"] },

  { id:"what-funded", name:"What can be funded", paras:"107.5, 110.4",
    terms:["what can be funded","eligible costs","ineligible","on-programme assessment","level 7","level 6","co-investment reporting"],
    gist:"The section has been restructured and some costs combined, with material moved to the price of an apprenticeship section. The term on-programme assessment has been removed throughout to avoid confusion following assessment reform. A Level 7 non-mandatory qualification must not be used to deliver Level 6 content. Reference to the costs of reporting employer co-investment has been removed.",
    related:["price","co-investment","assessment"] },

  { id:"additional-payments", name:"Additional payments and the care leaver bursary", paras:"125, 127.1, 132",
    terms:["additional payments","incentive","care leaver","bursary","bank details","employer payment","provider payment"],
    gist:"Both the provider and the employer receive the additional payment where the apprentice meets the eligibility criteria. Providers must give apprentices the information they need to declare care leaver status, and there are minimum expectations on providers when contacting employers for bank details.",
    related:["hiring-payment","co-investment"] },

  { id:"hiring-payment", name:"Apprenticeship hiring payment for non-levy employers", paras:"133 to 141",
    terms:["hiring payment","£2000","2000","non-levy","recruitment","16 to 24","october 2026","foundation apprenticeship"],
    gist:"From October 2026 non-levy employers can receive a £2,000 hiring payment when recruiting a new apprentice aged 16 to 24. It applies to apprenticeships starting from 1 October 2026 where the apprentice started their job with that employer within the previous 3 months. It is paid in two instalments, the first once the apprentice completes 90 days. It applies to foundation apprenticeships, and is outside subsidy control from 1 August 2026 to 31 July 2027.",
    related:["additional-payments","co-investment","foundation"] },

  { id:"foundation", name:"Foundation apprenticeships", paras:"162, 170",
    terms:["foundation apprenticeship","consent","data sharing","hiring payment"],
    gist:"Where an apprentice does not consent to share the information set out at paragraph 150, they are ineligible for funding and must not be placed on a foundation apprenticeship. Employers who do not pay the levy receive the new hiring payment for eligible foundation apprentices.",
    related:["hiring-payment","eligibility"] },

  { id:"service-account", name:"Funds in and use of the apprenticeship service account", paras:"189.2, 190, 192.3, 193, 195, 195.1, 197",
    terms:["service account","apprenticeship service","completion payment","20%","paye","reconciliation","third party","ilr"],
    gist:"The 20% completion payment is not aligned to assessment costs. References to monthly payments being matched with equivalent employer co-investment have been removed, as has the requirement to collect and record co-investment on the ILR before the completion payment is released. The PAYE scheme used to pay apprentices must be declared, and evidence may be requested. Reconciliation changes must be actioned within the current funding year. Third parties cannot access or operate payments in an employer's account.",
    related:["co-investment","reservations","price"] },

  { id:"reservations", name:"Reservation of funds by non-levy employers", paras:"200.1, 201",
    terms:["reservation","reserve","non-levy","backdate","permission"],
    gist:"Employers can give providers permission to reserve funds on their behalf. Reservations are only expected to be backdated by exception.",
    related:["co-investment","service-account"] },

  { id:"price", name:"The price of an apprenticeship", paras:"207, 208, 208.1, 210, 211.1, 211.3",
    terms:["price","contract for services","tnp1","tnp2","total negotiated price","programme level","learner level","price change","epao"],
    gist:"The contract for services with the employer can now be at programme level rather than learner level, and no longer needs the price broken down into eligible cost areas, though it must state funding will only be used on eligible costs. Learner level pricing is managed through the ILR and apprenticeship service. TNP1 must only contain the cost of training. Employers now only need to approve a price change where the total price increases, for changes on or after 1 August 2026.",
    related:["what-funded","service-account","co-investment"] },

  { id:"co-investment", name:"Employer co-investment", paras:"213, 213.1, 214, 214.2",
    terms:["co-investment","coinvestment","25%","5%","75%","100%","insufficient funds","levy payer","non-levy","age","16 to 24","25 and over","full funding"],
    gist:"For new starts from 1 August 2026: a levy payer with insufficient funds in their account co-invests at 25%, but government funds 100% of training and assessment costs up to the band maximum for apprentices aged 16 to 24, and 75% for those aged 25 and over. An employer who does not pay the levy co-invests 5% where the apprentice is aged 25 or above, and pays nothing where the apprentice is aged 16 to 24, with government funding all costs up to the band maximum.",
    related:["reservations","transfers","subsidy","hiring-payment"] },

  { id:"qualifying-days", name:"Qualifying days for funding", paras:"221, 222, 224",
    terms:["qualifying days","actual end date","planned end date","episode of learning","break in learning"],
    gist:"Planned end date has been amended to actual end date to reflect the position more accurately. Where a learner does not complete one episode of learning the provider must remove the learner record from the ILR. The position on breaks in learning during the qualifying period has been clarified.",
    related:["breaks","change-circumstance"] },

  { id:"subsidy", name:"Subsidy control", paras:"230, 233.1",
    terms:["subsidy","subsidy control","mfa","minimal financial assistance","public sector","hiring payment"],
    gist:"Public sector employers receiving transfers of levy funds fall outside these subsidy control rules and do not need to complete an MFA declaration. The apprenticeship hiring payment for non-levy employers is outside the scope of subsidy control from 1 August 2026 to 31 July 2027.",
    related:["transfers","hiring-payment"] },

  { id:"transfers", name:"Apprentices funded by transfers of levy funds", paras:"234, 234.1, 242",
    terms:["transfer","levy transfer","top up","10%","pledge","allowance","apprenticeship units"],
    gist:"The transfer allowance covers both apprenticeships and apprenticeship units. Reference to the 10% government top-up has been removed, it is no longer added to new funds entering levy accounts from 1 August 2026. How and when automated features operate within the online pledge service has been clarified.",
    related:["co-investment","subsidy","service-account"] },

  { id:"subcontracting", name:"Subcontracting", paras:"262.3, 263, 267, 283, 283.1",
    terms:["subcontract","subcontracting","subcontractor","de-minimis","deminimis","apar","procurement act","itt","directly managed","review"],
    gist:"The de-minimis exemption is extended to all providers from 1 August 2026, it is no longer restricted to those who have achieved the subcontracting standard, and the separate ITT exemption has gone as a result. Providers remain responsible for the subcontracting rules however a subcontractor is selected. The Procurement Act 2023 replaced the Public Contract Regulations 2015 for new procurements. A full review of this section runs to September 2026 with changes from 2027.",
    related:["intro","off-the-job","what-funded"] },

  { id:"change-circumstance", name:"Change of circumstance and redundancy", paras:"301.2, 306.1, 306.2, 313.1, 313.2",
    terms:["change of circumstance","redundancy","new employer","4 weeks","8 weeks","12 weeks","self-employed","break in learning"],
    gist:"Where an apprentice has not started new employment within 4 weeks of their apprenticeship agreement or employment ending, the provider must record a break in learning. Where they have not restarted with a new employer within 8 weeks of the break beginning, 12 weeks from the end of employment, the main provider must withdraw them. An apprentice being fully funded to completion may become self-employed, though not under the time-limited 12-week funding support.",
    related:["breaks","qualifying-days","employment"] },

  { id:"breaks", name:"Breaks in learning", paras:" to ",
    terms:["break in learning","bil","medical","absent","illness"],
    gist:"Following feedback, queries and further legal advice, the reference to apprentices absent from work for medical reasons being able to continue with their apprenticeship has been removed.",
    related:["change-circumstance","qualifying-days"] },

  { id:"new-version", name:"Changing to a new version of a standard", paras:"328, 339",
    terms:["new version","version change","assessment plan revised","minimum duration","annex b"],
    gist:"For apprentices moving to a new version of a standard where the assessment plan has been revised, see Annex B and the changes to apprenticeship assessment guidance. Minimum duration requirements are those that applied to the standard on the apprentice's original start date.",
    related:["assessment","eligibility"] },

  { id:"assessment", name:"Annex B, apprenticeship assessment", paras:"382, 383.1, 383.2, 387, 388, 389, 390, 393, 395, 397, 416",
    terms:["assessment","annex b","epa","gateway","gateway to completion","assessment organisation","epao","certification","integrated","grading"],
    gist:"Gateway, or gateway to assessment, is replaced by gateway to completion, reflecting that assessment can now take place at any stage. The provider must engage an assessment organisation at the start of the apprenticeship, and the price negotiated must reflect each party's role in developing, designing and delivering the assessment including quality assurance. For revised plans where a mandatory qualification fully or substantially covers the required knowledge and skills, the requirement for an occupational participant in grading who was not involved in training no longer applies. Rules for certification and for moving to a new version following assessment reform are included.",
    related:["new-version","training-plan","price"] },

  { id:"annex-a", name:"Annex A, residency", paras:"374.6",
    terms:["annex a","residency","outside england","exemption"],
    gist:"An additional exemption has been added to those outside England who can be funded for an apprenticeship.",
    related:["eligibility"] },

  { id:"glossary", name:"Glossary", paras:" to ",
    terms:["glossary","definitions","growth and skills levy","gateway to completion","care leaver","irrefutable","ir35","subcontractor"],
    gist:"Definitions added or amended for additional payments, apprenticeship levy, care experienced, care leaver, co-investment, completion payment, directly managed and controlled, gateway to completion, growth and skills levy, irrefutable, IR35, learning actual and planned end dates, levy, on-the-job training, progression profiles, Skills England, subcontracting and subcontractor. Accelerated apprenticeship and on-programme assessment have been deleted.",
    related:["intro"] }
];

/* Material changes from the 2025/26 rules.
   when : "v1" (15 June 2026), "v2" (15 July 2026), "v3" (29 July 2026),
          "draft" (in the rules from 1 August 2026) */

const RULES_CHANGES = [
  { section:"hiring-payment", when:"v1", paras:"133 to 141", impact:"high",
    title:"New £2,000 apprenticeship hiring payment for non-levy employers",
    from:"There was no hiring payment. Non-levy employers received only the existing additional payments for 16 to 18 year olds and certain 19 to 24 year olds.",
    to:"From October 2026, non-levy employers get £2,000 when recruiting an apprentice aged 16 to 24 starting from 1 October 2026, provided the apprentice began their job within the previous 3 months. Paid in two instalments, the first after 90 days on programme. It applies to foundation apprenticeships and sits outside subsidy control for the year." },

  { section:"co-investment", when:"v3", paras:"213.1, 214.2", impact:"high",
    title:"Co-investment reworked around the apprentice's age, not just levy status",
    from:"A levy payer who exhausted their balance co-invested at a single rate regardless of who the apprentice was.",
    to:"For new starts from 1 August 2026, a levy payer with insufficient funds pays 25%, but government funds 100% for apprentices aged 16 to 24 and 75% for those aged 25 and over. Non-levy employers pay 5% for apprentices aged 25 and above and nothing at all for those aged 16 to 24." },

  { section:"transfers", when:"draft", paras:"234.1", impact:"high",
    title:"The 10% government top-up is gone",
    from:"Government added 10% to funds entering a levy account each month.",
    to:"No top-up is added to new funds entering levy accounts from 1 August 2026. Employers access only what they paid in. The transfer allowance now explicitly covers apprenticeship units as well as apprenticeships." },

  { section:"subcontracting", when:"v1", paras:"262.3", impact:"high",
    title:"Subcontracting de-minimis opened up to every provider",
    from:"The de-minimis could only be used by providers with written confirmation that they had fully achieved the subcontracting standard.",
    to:"From 1 August 2026 any provider can use the exemption. The separate exemption for initial teacher training provision has been removed as a result. A full review of the whole subcontracting section runs to September 2026, with changes expected from 2027 and new subcontractor definitions likely from 1 January 2027." },

  { section:"intro", when:"draft", paras:" to ", impact:"high",
    title:"Apprenticeships moved from the Department for Education to the Department for Work and Pensions",
    from:"Apprenticeship policy, funding and the funding rules sat with the Department for Education.",
    to:"Following a Machinery of Government change on 1 April 2026, responsibility transferred to DWP. Language and definitions have been updated throughout the rules, and DWP now appears in the subcontracting section. The rules themselves are published by DWP." },

  { section:"eligibility", when:"draft", paras:"33", impact:"high",
    title:"Administration Assistant Level 2 restricted to apprentices aged 16 to 24",
    from:"There was no age restriction on this standard.",
    to:"Apprentices are only eligible for funding on ST1472 if aged 16 to 24 at the start, or 15 where their 16th birthday falls between the last Friday of June and 31 August." },

  { section:"off-the-job", when:"draft", paras:"85", impact:"medium",
    title:"Annex C removed, off-the-job minimums move to the Skills England website",
    from:"The minimum volume of off-the-job training for each standard was listed in Annex C of the funding rules.",
    to:"Annex C is gone. Each standard's minimum volume is now published on the Skills England website against that standard, so it can change without a new version of the rules. Check the register rather than the rulebook." },

  { section:"assessment", when:"draft", paras:"387, 393", impact:"medium",
    title:"Gateway becomes 'gateway to completion', and grading independence relaxes",
    from:"Gateway marked the point at which on-programme learning ended and end-point assessment began, with an occupational participant in grading who had not been involved in training.",
    to:"The term is now gateway to completion, reflecting that assessment can take place at any stage. For revised plans where a mandatory qualification fully or substantially covers the required knowledge and skills, the requirement for an uninvolved occupational participant in the grading decision no longer applies." },

  { section:"price", when:"draft", paras:"208, 208.1, 211.3", impact:"medium",
    title:"Contracting simplified to programme level, and fewer price approvals",
    from:"The contract for services was at learner level and had to break the price down into eligible cost areas. Employers approved any change to the split between TNP1 and TNP2.",
    to:"The contract can now be at programme level with no cost breakdown, provided it states funding will only be used on eligible costs. Employers only approve a price change where the total price increases, for changes on or after 1 August 2026. TNP1 must contain only the cost of training." },

  { section:"progress-reviews", when:"draft", paras:"102.1", impact:"medium",
    title:"Alternative progress review timetables allowed, capped at six months",
    from:"Reviews ran to a fixed timetable of every three calendar months.",
    to:"An alternative timetable can be agreed with the employer, but must be agreed in advance and reviews must be no more than 6 months apart." },

  { section:"wages", when:"v1", paras:"76.1", impact:"medium",
    title:"Learners not paid the National Minimum Wage must be withdrawn",
    from:"Underpayment was a matter between the employer, the apprentice and HMRC.",
    to:"If a provider is made aware that a learner is not being paid in line with the National Minimum Wage Regulations, the learner must be withdrawn from the programme. This places a positive obligation on providers." },

  { section:"programme-eligibility", when:"v2", paras:"68.3, 107.5", impact:"medium",
    title:"Level 7 content cannot be used to deliver a Level 6 standard",
    from:"There was no explicit restriction on the level of non-mandatory qualifications used within a standard.",
    to:"A Level 7 non-mandatory unit or qualification must not be used to deliver the content of a Level 6 standard. DWP is working with Skills England to make the mandatory and non-mandatory position clear on each standard." },

  { section:"service-account", when:"v2", paras:"189.2, 190", impact:"medium",
    title:"Completion payment no longer withheld over uncollected co-investment",
    from:"Employer co-investment had to be collected and recorded on the ILR before the completion payment was released, and monthly payments were matched to equivalent co-investment payments.",
    to:"Both requirements are removed. The 20% completion payment is also confirmed as not being aligned to assessment costs." },

  { section:"change-circumstance", when:"draft", paras:"306.1, 306.2", impact:"medium",
    title:"Hard timings on what happens when an apprentice loses their job",
    from:"The point at which a provider had to act was not tightly specified.",
    to:"If new employment has not started within 4 weeks of the agreement or employment ending, the provider must record a break in learning. If there is no restart with a new employer within 8 weeks of that break, 12 weeks from the end of employment, the apprentice must be withdrawn." },

  { section:"breaks", when:"v1", paras:" to ", impact:"medium",
    title:"Medical absence no longer allows an apprenticeship to continue",
    from:"Apprentices absent from work for medical reasons could continue with their apprenticeship.",
    to:"Following feedback and further legal advice, that reference has been removed. Medical absence now falls to be handled through breaks in learning." },

  { section:"eligibility", when:"draft", paras:"34.5", impact:"medium",
    title:"Skills Bootcamp participants are not eligible for apprenticeship funding",
    from:"The interaction between Skills Bootcamps and apprenticeships was not stated explicitly.",
    to:"Individuals undertaking a government-funded Skills Bootcamp are not eligible for apprenticeship funding at the same time." },

  { section:"foundation", when:"draft", paras:"162", impact:"medium",
    title:"No consent to share data means no foundation apprenticeship",
    from:"Consent was collected but the funding consequence was not spelled out.",
    to:"Where an apprentice does not consent to share the information at paragraph 150, they are ineligible for funding and must not be placed on a foundation apprenticeship." },

  { section:"english-maths", when:"draft", paras:"49.3, 50.2", impact:"medium",
    title:"English and maths cannot be all distance learning, and opt-outs have consequences",
    from:"Delivery mode was not restricted, and the position when a 19+ apprentice opted in then changed their mind was unclear.",
    to:"English and maths must not be fully delivered by self-directed distance learning. If a 19+ apprentice withdraws after opting in, the provider must withdraw them to the last day of learning. Apprentices may also use their adult skills fund entitlement alongside the apprenticeship." },

  { section:"employment", when:"v1", paras:"70.4", impact:"low",
    title:"The ILR planned end date must not change once submitted",
    from:"Practice varied where an apprenticeship agreement was extended.",
    to:"The original ILR planned end date must not change once submitted, even where the agreement is extended, unless there has been a break in learning and a subsequent restart." },

  { section:"learning-support", when:"draft", paras:"44.5", impact:"low",
    title:"Light-touch learning support reviews for stable needs",
    from:"All learning support reviews were treated the same regardless of the nature of the need.",
    to:"Where the need is stable because of a permanent disability and unlikely to change, reviews may be light-touch." },

  { section:"change-circumstance", when:"draft", paras:"313.1, 313.2", impact:"low",
    title:"Redundant apprentices can become self-employed",
    from:"Self-employment was not an available route after redundancy.",
    to:"An apprentice being fully funded to completion may become self-employed, treated the same as a job with a new unrelated employer. This is not available under the time-limited 12-week funding support." },

  { section:"prior-learning", when:"draft", paras:"38.2, 38.3", impact:"low",
    title:"Skills scans against a training plan, and accelerated apprenticeships dropped",
    from:"A skills scan was expected against the standard, and accelerated apprenticeship was still in use as a term.",
    to:"A skills scan can be conducted against a training plan provided it maps to the standard's outcomes. The term accelerated apprenticeship has gone, as have progression profiles linked to Skills Bootcamps." },

  { section:"reservations", when:"draft", paras:"200.1, 201", impact:"low",
    title:"Providers can reserve funds on an employer's behalf",
    from:"Reservation practice and backdating expectations were not clearly set out.",
    to:"Employers can give providers permission to reserve funds for them. Reservations are only expected to be backdated by exception." }
];

/* ---------- 9. MEMBER ACCOUNT ------------------------------------------
   Demo account only. Replace with real accounts and server-side auth
   before this holds anyone's actual data.
   ----------------------------------------------------------------------- */

const MEMBER = {
  username: "test",
  password: "test",
  org: "DemoIT Company",
  contact: "Programme Lead",
  type: "provider",
  levyPayer: true,
  payroll: 4500000,
  apprentices: 45,
  frequency: "monthly",
  standards: [
    { name:"Business Administrator", code:"ST0070", level:3, funding:5000,  months:18, count:18 },
    { name:"Operations Manager",     code:"",       level:5, funding:7000,  months:18, count:9  },
    { name:"Project Manager (integrated degree)", code:"ST0275", level:6, funding:22000, months:36, count:7  },
    { name:"Engineering Technician", code:"ST0457", level:3, funding:21000, months:36, count:11 }
  ],
  routes: ["business-administration","digital","engineering-manufacturing"]
};

/* Levy mechanics, England, as at the 2026/27 rules.
   Kept in one place so the calculator has a single source of truth. */

const LEVY_MODEL = {
  rate: 0.005,            // 0.5% of annual pay bill
  allowance: 15000,       // annual levy allowance
  threshold: 3000000,     // pay bill above which the levy is due
  topUp: 0,               // 10% government top-up removed on new funds
  expiryMonths: 12,       // new funds expire after 12 months

  /* Version 3 of the 2026/27 rules made co-investment depend on the
     apprentice's age as well as the employer's levy status. */
  levyExhausted: {
    under25: 0,           // government funds 100% for apprentices aged 16 to 24
    over25:  0.25         // employer pays 25%, government 75%
  },
  nonLevy: {
    under25: 0,           // fully funded
    over25:  0.05         // employer pays 5%
  },
  note: "Under version 3 of the 2026/27 rules, a levy payer with insufficient funds pays nothing for apprentices aged 16 to 24 and 25% for those aged 25 and over. Non-levy employers pay nothing for 16 to 24 year olds and 5% for those aged 25 and over. The 10% top-up has gone and new funds expire after 12 months."
};

/* Incentives and additional payments worth checking.
   These change frequently, every one links to the source to verify. */

const INCENTIVES = [
  { article:"inc-hiring-payment", name:"£2,000 apprenticeship hiring payment", amount:"£2,000 per apprentice",
    who:"Non-levy employers recruiting an apprentice aged 16 to 24",
    detail:"New from October 2026. Applies to apprenticeships starting on or after 1 October 2026 where the apprentice began their job with you within the previous 3 months. Paid in two instalments, the first once they complete 90 days. Applies to foundation apprenticeships too, and sits outside subsidy control for 2026/27.",
    url:"https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" },
  { article:"inc-additional-payment", name:"£1,000 employer incentive payment", amount:"£1,000 per apprentice",
    who:"Apprentices aged 16 to 18, or 19 to 24 with an EHC plan or care experience",
    detail:"Paid to the employer in two instalments, at 90 days and at 365 days on programme. A matching £1,000 goes to the training provider.",
    url:"https://www.gov.uk/guidance/apprenticeship-funding-rules" },
  { article:"inc-care-leavers", name:"Care leavers' bursary", amount:"£3,000 to the apprentice",
    who:"Apprentices who have been in local authority care",
    detail:"Paid directly to the apprentice, not the employer. Separate from the employer incentive and can be claimed alongside it.",
    url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
  { article:"inc-learning-support", name:"Learning support funding", amount:"£150 per month, plus one-off claims",
    who:"Apprentices with an identified learning difficulty or disability",
    detail:"A fixed monthly rate paid to the provider. One-off costs above £150 can be claimed as they occur. Reviews every three months.",
    url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
  { article:"inc-full-funding", name:"Full funding for apprentices aged 16 to 24", amount:"100% of training costs",
    who:"Small and medium employers who do not pay the levy",
    detail:"Removes co-investment entirely for apprentices under 25. Not available to levy payers, but relevant if you transfer funds to a smaller employer.",
    url:"https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/31398346955154-Budget-2025-Growth-and-Skills-Levy" },
  { article:"inc-transfers", name:"Levy transfer, as a sending employer", amount:"Up to 50% of annual funds",
    who:"Levy payers with a surplus balance",
    detail:"Transferring a surplus to another business uses funds that would otherwise expire. Receiving employers have 6 weeks to accept and 3 months to link the funds to an apprenticeship.",
    url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
  { article:"inc-english-maths-funding", name:"English and maths funding", amount:"Funded separately from the band",
    who:"Any apprentice studying English or maths",
    detail:"Does not come out of the funding band, so it does not consume your levy balance against the apprenticeship itself. Now optional for those who began aged 19 or over.",
    url:"https://assets.publishing.service.gov.uk/media/67b32312b56d8b0856c2fd60/Apprenticeship_funding_rules_2024_to_2025_summary_of_changes.pdf" }
];

/* ---------- 10. GROUPED ARTICLES ---------------------------------------
   Every change in the feed maps to an article. Where dozens of standards
   moved for the same reason, they are grouped into one piece rather than
   repeated. The mapping is done in app.js by articleFor().
   ----------------------------------------------------------------------- */

ARTICLES.push(

{
  id: "standards-in-review",
  icon: "check", tag: "Standard", urgency: "medium", route: "",
  date: "2026-08-15",
  title: "The 32 standards currently in review, and what that actually means",
  summary: "A standard in review is still fully deliverable, but the version you start someone on may not be the version they finish under.",
  standfirst: "Being in development is not the same as being withdrawn, and confusing the two costs providers cohorts they could have run.",
  body: [
    "At the time of writing 32 apprenticeship standards sit in development, revision or a notice period on the Skills England register rather than simply being approved. They are spread unevenly: creative and design carries 9, digital 7, transport and logistics 5, and most other routes one or two apiece.",
    "The register uses several statuses that mean subtly different things. A standard with an approved version alongside a new version in development is being revised, you can still start apprentices on the current version. A standard in a notice period is signalling that the current version will be withdrawn for new starts at a future date. A standard paused for starts, such as Space Engineering Technician at Level 4, cannot take new apprentices at all while the pause holds. A retirement consultation, currently open on Aviation Customer Service Operative at Level 2, means the standard may not survive.",
    "What it changed from: for several years most of the register was static, so a status other than approved was unusual. The volume in development now reflects two things happening at once, the routine cycle of standards reviews, and the wider assessment plan reform touching every standard eventually.",
    "What follows, and this is where providers get caught: contracts and curriculum plans written against a standard in revision can be overtaken. If a learner starts on version 1.1 and version 2.0 lands mid-programme, the funding rules determine which version applies, and it is usually the one in force at their start date. Check the register before each intake rather than annually, and be wary of building a new commercial offer on a standard carrying a notice period.",
    "Separately, 29 standards currently have no assessment organisation assigned. That is a distinct problem: you can recruit, but you may struggle to get anyone assessed at the end."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
    { label: "GOV.UK, Changes to apprenticeship assessment", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-2025-to-2026/changes-to-apprenticeship-assessment-2025-to-2026" }
  ]
},

{
  id: "no-epa",
  icon: "check", tag: "Standard", urgency: "high", route: "",
  date: "2026-08-01",
  title: "29 standards have no assessment organisation assigned",
  summary: "You can recruit onto them, deliver them and reach gateway, and then find there is nobody to assess your apprentice.",
  standfirst: "The quietest risk on the register, because nothing about it stops you enrolling.",
  body: [
    "Twenty-nine standards on the register are marked as waiting for an assessment organisation, or as pending because the standard itself is still in development. Several are newly approved versions: Bus, Coach and HGV Service and Maintenance Technician at Level 2, Interior Designer at Level 6, Production Manager at Level 6, Cold Forming Setter Technician at Level 3 and Dental Hygienist at Level 6 all show as approved for delivery while awaiting an organisation to assess against them.",
    "What it changed from: historically a standard reaching approved status arrived with an assessment organisation already in place, so the two were treated as the same milestone. The volume of revisions now moving through the system has separated them.",
    "The practical consequence is a timing gap rather than a block. You can start apprentices, and typically an organisation is appointed well before the first cohort reaches gateway on a two or three year programme. On a 12 to 18 month programme the margin is much thinner.",
    "What follows: before committing to a cohort on any newly approved version, check the register for an assessment organisation and, if there is none, ask how long the appointment process is expected to take against your planned end dates. Build the answer into your risk register rather than assuming it resolves itself. Where the gap is genuinely uncomfortable, the previous version of the standard may still be available for starts, which buys time, but check the funding rules for the version that applies to each start date before relying on that."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "funding-bands",
  icon: "coin", tag: "Standard", urgency: "medium", route: "",
  date: "2025-08-21",
  title: "Five funding bands raised, and what a band change actually does",
  summary: "Domestic Electrician, Urban Driver, General Farm Worker, Livestock Unit Technician and Early Years Lead Practitioner all moved up.",
  standfirst: "Funding band reviews are quiet, infrequent and financially significant, and they only apply to starts after the change.",
  body: [
    "Five standards have had their maximum funding raised following routine band reviews. Domestic Electrician at Level 3 moved from £15,000 to £19,000. Urban Driver at Level 2 went from £5,000 to £8,000. General Farm Worker at Level 2 rose from £5,000 to £8,000 and Livestock Unit Technician at Level 3 from £5,000 to £9,000. Early Years Lead Practitioner at Level 5 moved from £8,000 to £9,000.",
    "What it changed from: each of these had a band set when the standard was first approved, in some cases years earlier, and the cost of delivering them had drifted well past it. The agricultural increases are the largest proportionally, reflecting how far below cost those two had fallen.",
    "The band is a maximum, not a price. It caps what can be drawn from a levy account or co-invested, but the actual price is negotiated between employer and provider. A band increase does not automatically raise what you charge, and it does not entitle you to more money for apprentices already on programme.",
    "What follows: the band that applies is the one in force at the apprentice's start date. Apprentices already on programme stay on the old band for their duration, so you may be delivering the same standard at two prices simultaneously, check your MIS applies the right one per learner. For employers, a higher band means a higher potential draw on the levy account, which matters when funds now expire after 12 months. For providers, this is the moment to revisit pricing on those five, because the previous rates were set against costs that no longer exist."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
    { label: "GOV.UK, Apprenticeship technical funding guide", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" }
  ]
},

{
  id: "route-health-science",
  icon: "check", tag: "Standard", urgency: "medium", route: "health-science",
  date: "2026-03-25",
  title: "Health and science: 23 standards updated as regulators rewrite their frameworks",
  summary: "The largest batch of changes on any route, driven by the GDC and NMC updating their own standards rather than by funding policy.",
  standfirst: "When a professional regulator moves, every apprenticeship mapped to it has to move with it.",
  body: [
    "Health and science carries more recorded changes than any other route: 23 standards, most of them clustered in March 2026. The pattern is unusual because the driver is regulatory rather than financial.",
    "The dental group moved as one. Dental Nurse at Level 3, Dental Technician at Level 5, Clinical Dental Technician at Level 5 and Orthodontic Therapist at Level 4 all retired their General Dental Council 2023 versions and replaced them with version 2.0. Dental Hygienist at Level 6 also moved to 2.0 and is currently awaiting an assessment organisation.",
    "The nursing and midwifery group followed the same logic against Nursing and Midwifery Council standards. Midwife moved to version 2.0, as did Community Nurse Specialist Practitioner and Specialist Community Public Health Nurse, both at Level 7 against the NMC 2022 standards. Doctor at Level 7, Orthoptist at Level 6, Dispensing Optician at Level 6 and Osteopath at Level 6 all moved to 2.0 in the same window. Biomedical Scientist at Level 6 moved earlier, in August 2025.",
    "What it changed from: each of these sat on a version mapped to an earlier iteration of its regulator's framework. Where a regulator updates the competences required for registration, the apprenticeship has to be remapped or it stops producing registrable practitioners.",
    "What follows: this is not optional catch-up. Delivering against a retired version risks apprentices completing without meeting current registration requirements. Confirm which version each cohort sits on, and where a regulator's own consultation is still open, expect another revision behind this one."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-digital",
  icon: "blocks", tag: "Standard", urgency: "medium", route: "digital",
  date: "2026-08-15",
  title: "Digital: 18 changes, seven of them standards still in development",
  summary: "The route with the most unfinished business, plus the first AI units to reach the register.",
  standfirst: "Digital moves faster than the standards process, and the register shows the strain.",
  body: [
    "Eighteen digital standards carry a recorded change, and seven of them are in development or a notice period rather than settled. Data Engineer at Level 5, Applications Support Lead at Level 4, Machine Learning Engineer at Level 6, Information Communications Technician at Level 3, Digital Product Manager at Level 4 and Digital Accessibility Specialist at Level 4 are all mid-revision.",
    "Against that, three new AI Leadership units at Level 5 were approved in April 2026, funded at £750 each, covering AI strategy and opportunity, AI adoption and procurement and governance, and AI delivery and organisational transformation. Artificial Intelligence and Automation Practitioner at Level 4 moved to version 2.1 in December 2025. The Software and Data and Hardware, Network and Infrastructure foundation apprenticeships at Level 2 give an entry route at eight months and £4,000.",
    "What it changed from: the digital route was built around job titles that were stable in the late 2010s. Several of those roles have either split, merged or been absorbed into work that did not exist when the standard was written.",
    "What follows: the units are the interesting development. They let an employer fund a short, specific piece of AI capability from the levy without committing to a full apprenticeship, which suits a workforce that needs updating rather than qualifying. For providers, the volume of standards in revision means curriculum planning on this route should be provisional, check the register at each intake, particularly for Information Communications Technician, which is high volume and carries a notice period."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-engineering",
  icon: "blocks", tag: "Standard", urgency: "medium", route: "engineering-manufacturing",
  date: "2026-03-24",
  title: "Engineering and manufacturing: new units target the industrial strategy priorities",
  summary: "Twenty-one changes, including short modular units in welding, battery manufacturing and electrical assembly.",
  standfirst: "The clearest example yet of apprenticeship funding being pointed at a specific industrial policy.",
  body: [
    "Twenty-one engineering and manufacturing standards carry a recorded change, four of them entirely new units approved in March 2026. Welding, mechanised at Level 2 is funded at £2,100. Battery Manufacturing, Electrical Fitting and Assembly, and Mechanical Fitting and Assembly, all at Level 2, are funded at £1,650 each. The Engineering and Manufacturing foundation apprenticeship at Level 2 runs eight months at £4,500.",
    "On the standards themselves, Maritime Mechanical Fitter at Level 3 moved to version 1.2 in May 2026 and Maritime Electrical Fitter to 1.1. Aerospace Engineering Technician at Level 3 moved to 1.1. Production Manager at Level 6 reached version 2.0 in April 2026 and is awaiting an assessment organisation, as is Cold Forming Setter Technician at Level 3. Space Engineering Technician at Level 4 is paused for starts while it is revised.",
    "What it changed from: engineering could previously only be funded through full apprenticeships running three to four years. For an employer needing twenty people who can weld to a specific standard within a quarter, that was unusable.",
    "What follows: the unit funding is small per head but the volume potential is large, and it is the first realistic route for upskilling an existing production workforce using levy money. Watch the pause on Space Engineering Technician if that sits in your portfolio, and check assessment organisation availability on Production Manager before committing a cohort, given the shorter 18-month duration leaves less margin."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-construction",
  icon: "flame", tag: "Standard", urgency: "medium", route: "construction",
  date: "2026-05-05",
  title: "Construction: net zero units arrive and the craft standards keep moving",
  summary: "Fifteen changes including solar, EV charging and modular building units, plus a funding band rise for Domestic Electrician.",
  standfirst: "The route where new provision and defunding are happening at the same time.",
  body: [
    "Construction carries fifteen recorded changes. Three are new units approved in March 2026: Solar PV Installation and Maintenance and EV Charging Point Installation and Maintenance, both Level 3 at £950, and Permanent Modular Building Assembly at Level 2 for £3,200. Low Carbon Heating Technician at Level 3 moved to version 1.2 in May 2026 and remains the anchor programme for heat pump installation at £22,000 over 36 months.",
    "Three foundation apprenticeships give an eight-month entry route at Level 2 and £4,000 each: Building Services Engineering, Onsite Trades and Finishing Trades.",
    "On the craft standards, Craft Bricklayer moved to version 1.2, Craft Painter and Decorator to 1.2, Floorlayer Wood Based to 1.1 and Fire Safety Engineer to 1.2. Domestic Electrician at Level 3 had its funding band raised from £15,000 to £19,000, a substantial correction.",
    "Against all of that, Facilities Management Supervisor at Level 3 is one of the sixteen standards losing funding from September 2026, removing a supervisory progression step from the route.",
    "What follows: construction now has the most complete ladder of any route for net zero work, foundation apprenticeship, T-Level specialism in low carbon heating from September 2026, full technician standard, and short units for upskilling existing installers. The constraint is no longer qualification structure but employer placement capacity, which is untested at volume in this specialism."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
    { label: "T-Levels update, 10 March 2026", url: "https://support.tlevels.gov.uk/hc/en-gb/articles/33892267278994-T-Levels-update-10-March-2026" }
  ]
},

{
  id: "route-creative",
  icon: "desk", tag: "Standard", urgency: "low", route: "creative-design",
  date: "2026-04-14",
  title: "Creative and design: half the route is mid-revision",
  summary: "Nine of eighteen changed standards are in development or a notice period, the highest proportion anywhere.",
  standfirst: "A route being substantially rewritten while it is being delivered.",
  body: [
    "Creative and design carries eighteen recorded changes, and nine of those standards are in development, a notice period, or otherwise unsettled. Publishing Professional at Level 4, Creative Industries Production Technician at Level 3, Scenic Artist at Level 3 and Hair, Wigs, Make-up and Prosthetics Technician at Level 3 are all mid-revision with notice periods attached.",
    "The most structurally significant change is journalism. The Level 5 Journalist standard has been retired and replaced by a Level 6 Journalist at £14,000 over 18 months and a new Level 5 Junior Journalist at £13,000 over 14 months, both approved in April 2026. That changes the progression ladder rather than simply updating a version.",
    "Elsewhere, Interior Designer at Level 6 moved to version 2.0 in May 2026 and is awaiting an assessment organisation. Junior VFX Artist or Assistant Technical Director at Level 4 moved to 1.2, Furniture Restorer at Level 3 to 1.1 and Print Operative at Level 2 to 1.2.",
    "What it changed from: many creative standards were written against production practices that have since been reshaped by streaming economics, virtual production and, more recently, generative tools.",
    "What follows: the journalism restructure is the one to act on, because a retired standard cannot take new starts and the replacement sits at a different level with different entry expectations. For the nine in revision, treat curriculum plans as provisional and confirm the position at each intake rather than at the start of the academic year."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-legal-finance",
  icon: "cap", tag: "Standard", urgency: "medium", route: "legal-finance-accounting",
  date: "2026-07-27",
  title: "Legal, finance and accounting: eleven standards move to version 2.0",
  summary: "A coordinated batch update across the legal professions, against a route already reshaped by the Level 7 restriction.",
  standfirst: "The route hit hardest by the Level 7 age restriction is also the one rewriting the most standards.",
  body: [
    "Eleven standards on this route carry recorded changes, most of them moves to version 2.0 during 2026. Advanced Paralegal at Level 5 and Professional Taxation Technician at Level 4 both moved in July 2026. Barrister at Level 7 and Chartered Legal Executive Litigator and Advocate at Level 7 moved in May. Licensed Conveyancer or Licensed Probate Practitioner at Level 6 and Legal Technician at Level 4 moved in June. Internal Audit Technician at Level 4 moved to 2.0 in March.",
    "What it changed from: these standards map onto professional qualification routes controlled by regulators and professional bodies, so version changes tend to arrive in clusters when those bodies update their own requirements.",
    "The context that matters more than any individual version change is the Level 7 restriction. Since January 2026, Level 7 apprenticeships are funded only for apprentices aged 16 to 21, or 22 to 24 with an EHC plan or care experience. Barrister at Level 7 over 72 months and Chartered Legal Executive at Level 7 over 66 months are exactly the programmes that restriction removes for mid-career entrants, which was much of their volume.",
    "What follows: a firm that used Level 7 apprenticeships to qualify existing paralegals has lost that funding route entirely. The Level 4 Legal Technician and Level 5 Advanced Paralegal standards become more important as a consequence, since they remain funded at any age. Expect demand to redistribute downward rather than disappear."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
    { label: "GOV.UK, Apprenticeship funding rules", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
  ]
},

{
  id: "route-transport",
  icon: "signpost", tag: "Standard", urgency: "medium", route: "transport-logistics",
  date: "2026-08-05",
  title: "Transport and logistics: half the changed standards are unsettled",
  summary: "Five of ten in development, one retirement consultation open, and a substantial funding band rise for Urban Driver.",
  standfirst: "A small route with a disproportionate amount of uncertainty in it.",
  body: [
    "Ten transport and logistics standards carry a recorded change, and five of those are in development or a notice period: Rail Infrastructure Operator at Level 3, Transport Scheduler at Level 3, Removals Operative at Level 2 and Non Home Office Police Officer among them. Aviation Customer Service Operative at Level 2 has a retirement consultation open, which means the standard may not continue at all.",
    "The settled changes matter financially. Urban Driver at Level 2 had its funding band raised from £5,000 to £8,000, a 60% increase reflecting how far below delivery cost it had fallen. Bus, Coach and HGV Service and Maintenance Technician at Level 2 moved to version 2.0 in August 2026 at £14,000 over 24 months, and is awaiting an assessment organisation. Traffic Operator at Level 2 moved to version 1.1.",
    "What it changed from: driver and logistics standards were priced when the sector looked very different, before the driver shortage of the early 2020s reset both wages and training costs.",
    "What follows: the Urban Driver band change makes that programme commercially viable for providers who had stopped offering it. The retirement consultation on Aviation Customer Service Operative is worth responding to if you deliver it, because consultation is the only point at which the outcome can be influenced. And given five standards are mid-revision, this is a route where checking the register at each intake genuinely matters."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-education",
  icon: "book", tag: "Standard", urgency: "high", route: "education-early-years",
  date: "2026-09-01",
  title: "Education and early years: three standards defunded, and the assessor pipeline breaks",
  summary: "Learning and Skills Assessor, Learning and Skills Mentor and Outdoor Learning Specialist all lose funding.",
  standfirst: "The sector loses the apprenticeship route into the roles that train apprentices.",
  body: [
    "Three standards on this route lose funding from September 2026: Learning and Skills Assessor at Level 3, Learning and Skills Mentor at Level 4 and Outdoor Learning Specialist at Level 5. The first two are the standards the FE sector itself used to develop assessors and mentors.",
    "There is a circularity here worth stating plainly. Providers used the Learning and Skills Assessor apprenticeship to qualify the people who assess other apprentices. Removing it does not remove the need for assessors; it removes the funded route into becoming one, at a point when reformed assessment plans are increasing the demands on that workforce.",
    "Elsewhere on the route, Specialist Teaching Assistant at Level 5 has a reformed assessment plan taking effect from 14 December 2026, one of the first cohort of standards to move under assessment reform. Teacher, Undergraduate at Level 6 moved to version 2.0 in August 2026. Early Years Lead Practitioner at Level 5 had its band raised from £8,000 to £9,000. Early Years Teacher with EYTS at Level 6 moved to version 1.1.",
    "What follows: if you deliver the assessor or mentor standards, September 2026 is a hard stop for new starts and there is no announced replacement. Existing apprentices remain funded to completion. Workforce planning for your own assessment capacity should assume self-funded or non-apprenticeship development from that point, and the Specialist Teaching Assistant reformed plan is worth reading early as an indicator of what the rest of the reform looks like."
  ],
  sources: [
    { label: "Skills England, Streamlining apprenticeships", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships" },
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-protective-care",
  icon: "cap", tag: "Standard", urgency: "high", route: "protective-services",
  date: "2026-09-01",
  title: "Protective services and care: five standards defunded between them",
  summary: "Four of five changed protective services standards are losing funding, alongside Lead Practitioner in Adult Care.",
  standfirst: "Proportionally the worst hit route on the register.",
  body: [
    "Protective services loses four standards from September 2026: Professional Security Operative at Level 2, Security First Line Manager at Level 3, Custody and Detention Professional at Level 3, and Public Sector Compliance Investigator and Officer at Level 3. Care services loses Lead Practitioner in Adult Care at Level 4.",
    "Proportionally this is the heaviest impact anywhere. Of the five protective services standards carrying a recorded change, four are being defunded. The route retains Protective Security Adviser at Level 4, Anti-Social Behaviour and Community Safety Officer at Level 4 and Resilience and Emergencies Professional at Level 6, but loses both its Level 2 entry point and its first-line management step.",
    "What it changed from: security in particular used the Level 2 standard as a structured entry route into a sector with high turnover and a young workforce, which is precisely the demographic the streamlining exercise says it wants to protect.",
    "In adult care, Lead Practitioner at Level 4 sat between Lead Adult Care Worker at Level 3 and Leader in Adult Care at Level 5. Removing it leaves a two-level gap in a sector already struggling with progression and retention.",
    "What follows: for both routes the practical question is whether an adjacent standard can absorb the demand, and in most cases it cannot at the same level. Employers using these as recruitment pipelines need an alternative in place before the September cut-off, and given contracting and eligibility checks typically take six to eight weeks, that decision is effectively already due."
  ],
  sources: [
    { label: "Skills England, Streamlining apprenticeships", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships" }
  ]
},

{
  id: "route-agriculture",
  icon: "shop", tag: "Standard", urgency: "medium", route: "agriculture",
  date: "2025-07-25",
  title: "Agriculture: two funding bands corrected sharply upward",
  summary: "General Farm Worker and Livestock Unit Technician both rose from £5,000, having fallen well below delivery cost.",
  standfirst: "The largest proportional band corrections on the register, and a signal about how far behind some bands had drifted.",
  body: [
    "Eleven agriculture, environmental and animal care standards carry a recorded change. Two are funding band corrections and they are substantial: General Farm Worker at Level 2 moved from £5,000 to £8,000, and Livestock Unit Technician at Level 3 from £5,000 to £9,000. Both had been set at a level that made delivery marginal for providers working across dispersed rural employers.",
    "Elsewhere, Forestry Works Manager at Level 4 was approved in February 2025 at £8,000 over 15 months. Detection and Protection Working Dog Specialist at Level 3 was approved in June 2025 at £12,000. Fisher at Level 2 moved to version 1.1. Professional Arboriculturist at Level 6 has an integrated degree version in development.",
    "What it changed from: agricultural standards were among the earliest approved and several kept their original bands for the best part of a decade, through a period when travel costs, assessor time and employer engagement in rural areas all became more expensive.",
    "What follows: the corrections make these programmes viable to deliver again, and providers who withdrew from agricultural provision on cost grounds should revisit the numbers. As with every band change, it applies to starts from the change date only, so learners already on programme continue at the old rate, worth checking your MIS handles both. The route still has no T-Level, with Agriculture, Land Management and Production in development, so foundation apprenticeships and direct entry remain the ways in."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-business-admin",
  icon: "desk", tag: "Standard", urgency: "high", route: "business-administration",
  date: "2026-09-01",
  title: "Business and administration: six management standards defunded, from Team Leader to Chartered Manager",
  summary: "Team Leader, Operations Manager, Coaching Professional, Improvement Practitioner, Improvement Leader and Chartered Manager all go.",
  standfirst: "The route that loses most, and the one where almost every employer in the country has provision.",
  body: [
    "Six business and administration standards lose funding from September 2026, and between them they represent the standard management progression route used across almost every sector: Team Leader at Level 3, Operations Manager at Level 5, Coaching Professional at Level 5, Improvement Practitioner at Level 4, Improvement Leader at Level 6 and Chartered Manager Degree at Level 6.",
    "What remains on the route is thin by comparison. Business Administrator sits at Level 3, the new Administration Assistant at Level 2 is restricted to apprentices aged 16 to 24, Senior People Professional sits at Level 7 and is therefore subject to the age restriction, and Payroll Assistant Manager at Level 5 moved to version 2.0 in July 2026. Governance Officer at Level 4 is in development.",
    "What it changed from: Team Leader and Operations Manager were among the highest-volume standards in the country, functioning as the default first and second rungs of management development. Chartered Manager Degree was the flagship degree apprenticeship.",
    "What follows: an employer developing supervisors and managers through the levy has, from September, essentially no funded route at Levels 3 to 6 on this route. The realistic responses are apprenticeship units for specific capability, self-funded management development, or moving people onto a sector-specific standard where one exists. Skills England has signalled further streamlining is under discussion and sector bodies have publicly warned more management standards could follow, so treat any remaining management provision as carrying policy risk."
  ],
  sources: [
    { label: "Skills England, Streamlining apprenticeships", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships" },
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" }
  ]
},

{
  id: "route-hospitality-retail",
  icon: "shop", tag: "Standard", urgency: "medium", route: "catering-hospitality",
  date: "2026-04-01",
  title: "Hospitality and retail: new foundation apprenticeships, one standard defunded",
  summary: "Two eight-month Level 2 foundation routes arrive at £3,500 as Cleaning Hygiene Operative loses funding.",
  standfirst: "Entry-level provision reshaped rather than reduced, though not for everyone.",
  body: [
    "Two foundation apprenticeships were approved in April 2026: Catering and Hospitality at Level 2 and Retail Service, Supply and Administration at Level 2, both running eight months at £3,500. They are aimed at 16 to 21 year olds, and at 22 to 24 year olds with an EHC plan or care experience.",
    "At the same time Cleaning Hygiene Operative at Level 2 is one of the sixteen standards losing funding from September 2026, removing a funded entry route into facilities and cleaning work.",
    "The rest of the route is stable. Hospitality Accommodation Team Member at Level 2 and Food and Beverage Team Member at Level 2 sit at £6,000, Pastry Chef at Level 3 at £11,000 and Lead Baker at Level 3 at £9,000, none carrying recent changes.",
    "What it changed from: entry into hospitality and retail through apprenticeships previously meant a full Level 2 standard running twelve months or more, which suited neither the seasonal shape of the sector nor learners who were not yet ready to commit.",
    "What follows: the eight-month foundation route fits the sector's rhythm considerably better and is worth building recruitment around, particularly for September and January intakes. The age restriction is the constraint, there is no equivalent funded entry route for an adult career-changer into hospitality, and with Cleaning Hygiene Operative going, the options for over-25s at Level 2 on this route narrow further."
  ],
  sources: [
    { label: "Skills England apprenticeship register", url: "https://skillsengland.education.gov.uk/apprenticeships/" },
    { label: "Skills England, Streamlining apprenticeships", url: "https://help.apprenticeships.education.gov.uk/hc/en-gb/articles/34005717182226-Streamlining-apprenticeships" }
  ]
}

);

/* Other funding rule documents. Which set applies depends on each
   apprentice's start date, so several are live at any one time. */

const OTHER_DOCS = [
  { name:"2025 to 2026 funding rules", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"Applies to starts between 1 August 2025 and 31 July 2026, at version 3. Still live for everyone who started in that window." },
  { name:"2024 to 2025 funding rules", url:"https://www.gov.uk/government/publications/apprenticeship-funding-rules-2024-to-2025",
    note:"Applies to starts between 1 August 2024 and 31 July 2025. Carries the February 2025 change making English and maths optional for those aged 19 and over." },
  { name:"Changes to apprenticeship assessment", url:"https://www.gov.uk/government/publications/apprenticeship-funding-rules-2025-to-2026/changes-to-apprenticeship-assessment-2025-to-2026",
    note:"How reformed assessment plans are being introduced, and which rules apply while a standard still waits for its revised plan." },
  { name:"Apprenticeship technical funding guide", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"How payments are actually calculated, monthly instalments, the 20% completion payment, and what happens on breaks and withdrawals." },
  { name:"Funding for employers who do not pay the levy", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"Co-investment, reservations, full funding for 16 to 24 year olds, and the new £2,000 hiring payment from October 2026." },
  { name:"Transferring your apprenticeship levy to another business", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"The sending side of levy transfers. The allowance now covers apprenticeship units as well as full apprenticeships." },
  { name:"Supporting learners with learning difficulties and disabilities", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"Learning support funding, English and maths flexibilities, and when reviews can be light-touch." },
  { name:"Apprenticeships bursary for care leavers", url:"https://www.gov.uk/government/collections/funding-rules-for-apprenticeships",
    note:"The £3,000 bursary paid directly to apprentices who have been in local authority care." },
  { name:"Skills England apprenticeship register", url:"https://skillsengland.education.gov.uk/apprenticeships/",
    note:"Now also where each standard's minimum off-the-job training volume lives, following the removal of Annex C from the rules." }
];

/* ---------- 11. INCENTIVE ARTICLES -------------------------------------
   Each incentive gets a piece on the articles page, so people read the
   detail here first and reach the source from there rather than being
   pushed straight off the site.
   ----------------------------------------------------------------------- */

ARTICLES.push(

{
  id: "inc-hiring-payment",
  icon: "coin", tag: "Levy", urgency: "high", route: "",
  date: "2026-10-01",
  title: "The £2,000 hiring payment for non-levy employers",
  summary: "New from October 2026 for smaller employers taking on an apprentice aged 16 to 24, with a three-month job-start window that catches people out.",
  standfirst: "The most substantial new money in the 2026/27 rules, and the eligibility condition most likely to be missed.",
  body: [
    "From October 2026, employers who do not pay the apprenticeship levy can claim a £2,000 hiring payment when they recruit a new apprentice aged 16 to 24. It applies to apprenticeships starting on or after 1 October 2026, and is paid in two instalments, the first once the apprentice has completed 90 days on programme.",
    "The condition that trips people up is the job-start window. The apprentice must have started their job with that employer within the previous three months. This is a hiring payment, not a training payment, it is designed to support recruitment of someone new, not to reward putting a long-standing member of staff onto an apprenticeship. If your apprentice has been with you a year and you enrol them, the payment does not apply.",
    "It applies to foundation apprenticeships as well as full standards, which matters because those are eight-month Level 2 programmes aimed squarely at this age group.",
    "It also sits outside subsidy control from 1 August 2026 to 31 July 2027, so it does not count against an employer's minimal financial assistance allowance for that year. That is worth knowing for employers already close to their threshold through other support.",
    "What follows: check that your onboarding records capture the date the apprentice started their job separately from the date they started their apprenticeship, because eligibility turns on the gap between the two. Providers should build this into enrolment paperwork now rather than reconstructing it later. It stacks with the existing £1,000 additional payment where the apprentice is 16 to 18, so a single eligible apprentice can attract £3,000 to the employer."
  ],
  sources: [
    { label: "DWP, Apprenticeship funding rules: summary of changes (version 3), paragraphs 133 to 141", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" },
    { label: "GOV.UK, Apprenticeship funding rules: 2026 to 2027", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027" }
  ]
},

{
  id: "inc-additional-payment",
  icon: "coin", tag: "Levy", urgency: "medium", route: "",
  date: "2026-08-01",
  title: "The £1,000 additional payment, and who actually receives it",
  summary: "Paid to both the employer and the provider, in two instalments, for younger apprentices and for care leavers and those with an EHC plan.",
  standfirst: "Long-standing, widely claimed, and still routinely missed because nobody chases the bank details.",
  body: [
    "Employers receive an additional payment of £1,000 for an apprentice aged 16 to 18 at the start of their apprenticeship, or aged 19 to 24 where the apprentice has an Education, Health and Care plan or has been in the care of their local authority. The training provider receives a matching £1,000.",
    "It is paid in two instalments: the first once the apprentice has completed 90 days on programme, and the second at 365 days. It is separate from the funding band, so it does not come out of a levy account or count towards co-investment.",
    "The 2026/27 rules clarified two operational points. Both the provider and the employer receive the payment where the apprentice meets the criteria, this had been a source of confusion. And there are now minimum expectations on providers when contacting employers for their bank details, because the most common reason the payment goes unclaimed is simply that nobody collected the details.",
    "The rules also set out what information providers must give apprentices about declaring care leaver status. An apprentice who does not know they can declare it will not, and the payment is lost along with the apprentice's own £3,000 bursary.",
    "What follows: this is money left on the table more often than it should be. If you are a provider, audit which of your current apprentices are eligible and whether the employer bank details are on file. If you are an employer, check your finance team knows to expect two payments rather than one, and that they are not being coded as training income."
  ],
  sources: [
    { label: "DWP, Summary of changes, paragraphs 125, 127.1 and 132", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" }
  ]
},

{
  id: "inc-care-leavers",
  icon: "book", tag: "Levy", urgency: "medium", route: "",
  date: "2026-08-01",
  title: "The care leavers' bursary goes to the apprentice, not the employer",
  summary: "£3,000 paid directly to apprentices who have been in local authority care, and it depends entirely on them knowing to declare it.",
  standfirst: "A payment that only reaches the people it is meant for if somebody tells them it exists.",
  body: [
    "Apprentices who have been in the care of their local authority can receive a bursary of £3,000. Unlike the additional payments, it goes directly to the apprentice rather than to the employer or provider, and it is separate from, not instead of, the £1,000 additional payment the employer and provider receive for the same apprentice.",
    "The whole mechanism depends on declaration. An apprentice who does not know the bursary exists, or does not realise their circumstances count, will not declare their status and will not receive it. This is why the 2026/27 rules added a clarification about what information providers must give apprentices, specifically to reduce the risk that providers do not share everything an apprentice needs in order to declare.",
    "Care experience is also one of the two routes by which someone aged 19 to 24 attracts the £1,000 additional payment, and one of the two exceptions to the Level 7 age restriction, a 22 to 24 year old who has been in care remains eligible for a Level 7 apprenticeship when others of the same age do not.",
    "What follows: the practical task is making declaration easy and unembarrassing. That means clear information at enrolment rather than a box buried in a form, wording that covers the range of care arrangements people may not think of as care, and an offer to discuss it privately. For an apprentice on a Level 2 wage, £3,000 is not a marginal sum."
  ],
  sources: [
    { label: "GOV.UK, Apprenticeships bursary for care leavers", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
    { label: "DWP, Summary of changes, paragraph 127.1", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" }
  ]
},

{
  id: "inc-learning-support",
  icon: "check", tag: "Funding rules", urgency: "medium", route: "",
  date: "2026-08-01",
  title: "Learning support funding, and the new light-touch review",
  summary: "£150 a month plus one-off claims, with reviews now allowed to be lighter where a need is stable and permanent.",
  standfirst: "Funding that is neither means-tested nor capped by the band, and is under-claimed as a result of being misunderstood.",
  body: [
    "Where an apprentice has an identified learning difficulty or disability, learning support funding is paid to the provider at a fixed rate of £150 a month. Costs above that can be claimed as one-off payments as they occur. It sits outside the funding band, so it neither consumes a levy balance against the apprenticeship nor affects co-investment.",
    "Eligibility does not require an Education, Health and Care plan. Providers can determine it through a thorough, evidence-based assessment of a learning difficulty or disability, and a detailed assessment can be carried out at any point during the apprenticeship rather than only at the start. That matters because needs are often identified months in, once someone is struggling with a specific element.",
    "The 2026/27 rules added a proportionality clarification: where the need is stable because of a permanent disability and is unlikely to change, reviews may be light-touch rather than a full reassessment each time. Reviews otherwise run alongside progress reviews.",
    "The same evidence base also unlocks the English and maths flexibilities, including offering Entry Level 3 functional skills in the adjusted subject where that is appropriate.",
    "What follows: the under-claiming here is usually procedural rather than deliberate, the assessment is done, the support is delivered, and nobody records it in a way that triggers the claim. Check that your learning support process produces the evidence the funding requires as a by-product, rather than as a separate task somebody has to remember."
  ],
  sources: [
    { label: "GOV.UK, Supporting learners with learning difficulties and disabilities", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" },
    { label: "DWP, Summary of changes, paragraph 44.5", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" }
  ]
},

{
  id: "inc-full-funding",
  icon: "shop", tag: "Levy", urgency: "high", route: "",
  date: "2026-08-01",
  title: "Full funding for 16 to 24 year olds, and the new co-investment map",
  summary: "Since August 2026 what you pay depends on the apprentice's age as well as your levy status, and for one group it is nothing at all.",
  standfirst: "The single change most likely to alter a training budget this year.",
  body: [
    "Version 3 of the 2026/27 rules, published on 29 July 2026, set out a co-investment position that now turns on two things: whether you pay the levy, and how old the apprentice is at the start of their training.",
    "If you do not pay the levy, government funds all training and assessment costs up to the funding band maximum for apprentices aged 16 to 24. For apprentices aged 25 and over, you co-invest at 5%.",
    "If you do pay the levy and your account balance is exhausted, government funds all costs up to the band maximum for apprentices aged 16 to 24, and 75% for those aged 25 and over, leaving you co-investing at 25% for that group only.",
    "What it changed from: co-investment was previously a single rate applied regardless of who the apprentice was, with full funding available only in much narrower circumstances.",
    "What follows: this changes what a levy shortfall actually costs, sometimes dramatically, and it is worth remodelling your budget rather than assuming last year's figures hold. It also weakens the case for levy transfers as a way of supporting smaller employers with younger apprentices, since those employers can now access full funding directly.",
    "One thing it is not: a reason to prefer younger candidates. Age is a protected characteristic under the Equality Act 2010 and selecting on it is unlawful, whatever the funding position. This is information for building and defending a budget, not for shaping a shortlist."
  ],
  sources: [
    { label: "DWP, Summary of changes, paragraphs 213, 213.1, 214 and 214.2", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" },
    { label: "GOV.UK, Funding for employers who do not pay the levy", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" }
  ]
},

{
  id: "inc-transfers",
  icon: "handshake", tag: "Levy", urgency: "medium", route: "",
  date: "2026-08-01",
  title: "Levy transfers: what they are still good for",
  summary: "Up to 50% of your annual funds, now covering apprenticeship units too, but the strongest reason for doing it has weakened.",
  standfirst: "A mechanism worth revisiting rather than continuing on autopilot.",
  body: [
    "A levy-paying employer can transfer up to 50% of their annual funds to another business. With new funds now expiring after 12 months rather than 24, a transfer is one of the ways to use a balance that would otherwise be lost.",
    "The 2026/27 rules confirmed that the transfer allowance covers apprenticeship units as well as full apprenticeships, which widens what a receiving employer can do with the money. Public sector employers receiving transfers fall outside subsidy control and do not need to complete a minimal financial assistance declaration.",
    "The timings are unforgiving and worth restating. Once a transfer is approved by the sending employer, the receiving employer has six weeks to accept the funds or they lapse. Once accepted, they have three months to link them to an approved apprenticeship record. Miss either window and a fresh transfer has to be applied for.",
    "The strategic picture has shifted, though. Many transfer programmes were built on the argument that smaller employers could not otherwise afford apprentices. Since August 2026 a non-levy employer pays nothing for an apprentice aged 16 to 24 and 5% for those aged 25 and over. For younger apprentices the transfer now adds relatively little.",
    "What follows: transfers remain genuinely useful for apprentices aged 25 and over at smaller employers, for supply chain development, and for using funds that would otherwise expire. If your organisation reports levy transfer as a social value metric, check what you are actually claiming, because the underlying need has changed."
  ],
  sources: [
    { label: "DWP, Summary of changes, paragraphs 234, 234.1 and 242", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" },
    { label: "GOV.UK, Transferring your apprenticeship levy to another business", url: "https://www.gov.uk/government/collections/funding-rules-for-apprenticeships" }
  ]
},

{
  id: "inc-english-maths-funding",
  icon: "book", tag: "Funding rules", urgency: "low", route: "",
  date: "2026-08-01",
  title: "English and maths is funded separately from the band",
  summary: "It does not consume your levy balance against the apprenticeship, and apprentices can use their adult skills entitlement alongside it.",
  standfirst: "Optional for most adults since 2025, but still funded, and the funding route is often misunderstood.",
  body: [
    "English and maths training is funded separately from the apprenticeship funding band. It does not come out of the amount available for the apprenticeship itself, so delivering it does not reduce what you can spend on training the occupational content.",
    "Since February 2025 it has been optional for apprentices who began their training aged 19 or over, except where English or maths forms an essential component of a mandatory qualification within the standard, a determination that sits with the awarding organisation and must be checked standard by standard rather than assumed. Apprentices who began aged 16 to 18 remain subject to the requirement.",
    "The 2026/27 rules added several clarifications. The provider must establish at initial assessment whether the apprentice will study a standalone qualification. Training must not be delivered entirely by self-directed distance learning. If an apprentice aged 19 or over opts in and later withdraws, the provider must withdraw them to the last day of learning. And apprentices may use their statutory adult skills fund entitlement to study English or maths while on an apprenticeship.",
    "Providers must also support apprentices who are exempt to develop these skills anyway, which can draw on Level 1 or Level 2 course material without the apprentice being enrolled on the qualification.",
    "What follows: because it is funded outside the band, there is rarely a funding reason to discourage an apprentice from taking it. The reasons to think carefully are workload and completion risk, not cost."
  ],
  sources: [
    { label: "DWP, Summary of changes, paragraphs 47 to 60", url: "https://www.gov.uk/government/publications/apprenticeship-funding-rules-and-assessment-plan-guidance-2026-to-2027/apprenticeship-funding-rules-summary-of-changes-version-1" },
    { label: "GOV.UK, Apprenticeship funding rules", url: "https://www.gov.uk/guidance/apprenticeship-funding-rules" }
  ]
}

);

/* The payments available this year. These existed only as reference entries
   in INCENTIVES, which meant someone reading the feed never learned they
   had come in, and never learned they stack. Each is dated to when it
   actually changed. */
UPDATES.push(
  { date: "2026-08-01",
    title: "Full funding for apprentices aged 16 to 24 at non-levy employers",
    tag: { label: "Co-investment removed", tone: "new" },
    category: "funding-rules", route: "", standard: "",
    article: "inc-full-funding", status: "updated", urgency: "high", pinned: false,
    summary: "Employers who do not pay the levy now get 100 per cent government funding for apprentices aged 16 to 24, replacing the 5 per cent co-investment. It applies to starts from 1 August 2026. For apprentices aged 25 and over the 5 per cent co-investment still applies, so age at the start date decides it.",
    url: "https://www.gov.uk/government/publications/apprenticeship-funding/apprenticeship-funding" },

  { date: "2026-08-01",
    title: "£1,000 employer payment continues for younger apprentices and care leavers",
    tag: { label: "Payment unchanged", tone: "info" },
    category: "funding-rules", route: "", standard: "",
    article: "inc-additional-payment", status: "updated", urgency: "medium", pinned: false,
    summary: "Both the employer and the provider receive £1,000 for an apprentice aged 16 to 18, or aged 19 to 24 with an education, health and care plan or care experience. Paid in two equal instalments at day 90 and one year in, or at day 242 where the apprenticeship runs under twelve months. It is separate from the hiring payment and from full funding, so one apprentice can attract more than one.",
    url: "https://www.gov.uk/government/publications/apprenticeship-funding/apprenticeship-funding" },

  { date: "2026-08-01",
    title: "Care leavers' bursary: providers must now ask every apprentice under 25",
    tag: { label: "Rule clarified", tone: "info" },
    category: "funding-rules", route: "", standard: "",
    article: "inc-care-leavers", status: "updated", urgency: "medium", pinned: false,
    summary: "The £3,000 bursary for apprentices who are care leavers or still in care is unchanged, but the rules now require providers to give every apprentice aged 24 or under the chance to say whether they are eligible, and to record that as part of initial assessment evidence. It is paid to the apprentice in three instalments and does not affect the employer's £1,000 payment for the same person.",
    url: "https://www.gov.uk/guidance/apprenticeship-bursary-for-care-leavers" },

  { date: "2026-08-01",
    title: "£2,000 incentive for foundation apprenticeships, first payments from January 2027",
    tag: { label: "New payment", tone: "new" },
    category: "funding-rules", route: "", standard: "",
    article: "inc-foundation-incentive", status: "upcoming", urgency: "medium", pinned: false,
    summary: "Employers taking on an eligible foundation apprenticeship receive up to £2,000, for apprentices aged 16 to 21, or under 25 with an education, health and care plan, care experience, or prison leaver status. Paid in three instalments at day 90, day 242, and when the apprentice progresses onto their next apprenticeship. The earliest payments land in January 2027.",
    url: "https://www.gov.uk/government/publications/resources-for-promoting-the-growth-and-skills-levy/growth-and-skills-levy-accessible-version-of-gsl-reforms-factsheet" }
);

ARTICLES.push({
  id: "inc-foundation-incentive",
  date: "2026-08-01",
  title: "The £2,000 foundation apprenticeship incentive",
  standfirst: "A new payment for employers taking on a foundation apprentice, with the first instalments landing in January 2027.",
  tag: { label: "New payment", tone: "new" },
  category: "funding-rules", urgency: "medium",
  summary: "Up to £2,000 for employers taking on an eligible foundation apprenticeship, paid in three instalments, with the last tied to the apprentice progressing onto a full apprenticeship.",
  body: [
    "Foundation apprenticeships are the shorter programmes, around eight months, introduced in April 2026 as a route into a full apprenticeship. From August 2026 employers taking one on can claim up to £2,000.",
    "It applies to apprentices aged 16 to 21, or under 25 where they have an education, health and care plan, care experience, or are a prisoner or prison leaver. The payment goes to the employer through the training provider, and is not taken from a levy account.",
    "The structure is different from the other payments, and worth understanding before you plan around it. It comes in three instalments: at day 90, at day 242, and a final one when the apprentice progresses onto their next apprenticeship. That last instalment is conditional on progression actually happening, so it is not money you can count on at the point of hiring.",
    "The earliest payments land in January 2027, because of the day-90 rule applied to the first eligible starts.",
    "It stacks with the other support available. A foundation apprentice can also attract the £1,000 additional payment where they are 16 to 18 or meet the other criteria, and training is already fully funded for under-25s at non-levy employers."
  ],
  sources: [{ name: "Growth and Skills Levy reforms factsheet", url: "https://www.gov.uk/government/publications/resources-for-promoting-the-growth-and-skills-levy/growth-and-skills-levy-accessible-version-of-gsl-reforms-factsheet" }]
});
