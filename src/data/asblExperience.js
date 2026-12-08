// ─────────────────────────────────────────────────────────────────────────────
// ASBL experience page: ALL content lives here. Edit text and numbers in this
// file; the layout (src/components/pages/AsblExperience.jsx) reads from it.
//
// CONFIDENTIALITY RULE (ASBL policy):
//   All figures below were approved for public release (confirmed 08 Dec 2026).
//   For any NEW figure derived from sales, funnel or spend data, add it as
//   `import.meta.env.DEV ? { ..., approved: false } : null` until approved:
//   it then shows with a "pending approval" tag in `npm run dev` only and is
//   stripped from the production build and the page source.
//   Never add absolute sales, booking, cancellation or ₹ spend numbers,
//   lead IDs or customer details here.
// ─────────────────────────────────────────────────────────────────────────────

export const header = {
  company: 'Ashoka Builders India Pvt Ltd (ASBL)',
  role: 'Data Analyst – Revenue Growth & Performance Marketing',
  location: 'Hyderabad, Telangana',
  period: 'Jan 2026 – Present',
  summary:
    'I turn funnel, campaign and customer data into decisions that cut spend and speed up reporting. I built the SQL pipelines, Metabase dashboards and an agentic AI analyst that the Revenue Growth and Marketing teams use every day, and I fixed the core business metrics so every team now works from one version of the truth.',
};

export const company = {
  about: [
    'ASBL is a Hyderabad-based residential real estate developer building large high-rise communities.',
    'Marketing runs across Google, Meta, property portals, channel partners, referrals, WhatsApp and events, so every rupee needs to be traced to the buyers it actually brings in.',
    'My job: measure the buyer journey accurately and show which channels work.',
  ],
  // Buyer journey funnel. `caseId` links a stage to the case study that fixed it.
  funnel: [
    { stage: 'Lead', note: 'Enquiry from any channel', caseId: 'attribution' },
    { stage: 'Scheduled Visit', note: 'Pre Site Visit', caseId: 'pre-sv' },
    { stage: 'Actual Visit', note: 'In person or virtual', caseId: 'post-sv' },
    { stage: 'Booking', note: 'Gross Sale', caseId: 'gross-net' },
    { stage: 'Net / Cancelled', note: 'Booking kept or lost', caseId: 'cancellations' },
  ],
};

// Headline numbers strip (kept identical to the resume).
export const headlineStats = [
  { value: '2–3 days → 2–3 min', label: 'Report turnaround', approved: true },
  { value: 'Hours → minutes', label: 'Ad-hoc analysis with the AI analyst', approved: true },
  { value: '5+', label: 'KPI dashboards owned', approved: true },
  { value: '9.4x', label: 'Faster heavy queries', approved: true },
  { value: '~15%', label: 'Marketing spend reduction informed (estimated)', approved: true },
];

export const timeline = [
  {
    when: 'Jan – Jun 2026',
    title: 'Joined ASBL and automated reporting',
    text: 'Replaced manual Excel reports with Metabase dashboards, built the first KPI dashboards, analysed website journeys in PostHog and started the AI analyst.',
  },
  {
    when: 'Jul 2026',
    title: 'One rulebook for every metric',
    text: 'Wrote a shared definition for each funnel metric so all reports calculate them the same way.',
  },
  {
    when: 'Sep 2026',
    title: 'Sales dates fixed, reports cleaned up, 9x faster',
    text: 'Moved sales to the true booking date, audited the report library and rewrote heavy queries.',
  },
  {
    when: 'Oct 2026',
    title: 'Site-visit accuracy',
    text: 'Stopped failed virtual visits from erasing real visits.',
  },
  {
    when: 'Nov 2026',
    title: 'Attribution model and Gross/Net rebuild',
    text: 'Credit given to the channel active at each step; Gross, Net and Cancellations now reconcile.',
  },
  {
    when: 'Dec 2026',
    title: 'Cancellations rule and audience classification',
    text: 'Flat swaps and same-month re-bookings no longer count as cancellations; ads mapped to the correct project; audience classification work started.',
  },
];

// Case studies. Optional visual blocks per case:
//   compares: before/after bars. `before.value` / `after.value` are numbers used
//             only for bar length; the labels are what visitors read.
//   example:  rows of a worked example (old vs new outcome).
//   diagram:  'attribution' | 'ai' | 'segmentation' (special graphics).
export const caseStudies = [
  {
    id: 'automation',
    group: 'core',
    title: 'Manual reports → automated live dashboards',
    headline: { value: '2–3 days → 2–3 min', label: 'report turnaround', approved: true },
    compares: [
      {
        title: 'Report generation time',
        before: { label: '2–3 days (manual Excel)', value: 100 },
        after: { label: '2–3 minutes (Metabase)', value: 1 },
        approved: true,
      },
      {
        title: 'Heaviest report run time',
        before: { label: '442 s', value: 442 },
        after: { label: '47 s (9.4x faster)', value: 47 },
        approved: true,
      },
      {
        title: 'Data read per run',
        before: { label: '69 GB', value: 69 },
        after: { label: '5.5 GB (~12x less)', value: 5.5 },
        approved: true,
      },
    ],
    problem:
      'Weekly and monthly reports were built by hand in spreadsheets. Each took days, could not be refreshed on demand, and two people could build the "same" report and get different numbers.',
    rootCause:
      'No shared metric definitions, and report queries piled up in two different styles. Some were duplicates, some had filters that filtered nothing, and the same metric was calculated differently in different places.',
    fix: [
      'Rebuilt the reports as self-refreshing Metabase dashboards with the same filters everywhere: date, project, source, Indian vs NRI, and new vs all activity.',
      'Audited 32 report files, merged duplicates, fixed broken filters and aligned every report to one definition per metric.',
      'Wrote a team rulebook and a 33-point checklist that every report must pass before it is published.',
      'Rewrote heavy queries so dashboards load instead of timing out.',
    ],
    impact:
      'Revenue Growth and Marketing get self-serve numbers the same day, the "whose number is right?" debates stopped, and the KPI dashboards now drive budget reallocation.',
    tools: ['SQL (Trino / Athena)', 'Metabase', 'Query optimisation'],
  },
  {
    id: 'pre-sv',
    group: 'core',
    title: 'Fixing "Scheduled Site Visit" numbers',
    headline: { value: '~49%', label: 'overcount removed', approved: true },
    compares: [
      {
        title: 'Scheduled visits (index, actual = 100)',
        before: { label: 'Old logic: ~149', value: 149 },
        after: { label: 'Corrected: 100', value: 100 },
        approved: true,
        note: 'Audit of an older dashboard, Aug–Oct 2026.',
      },
    ],
    problem:
      'Scheduled visits were inflated, which made weak channels look good and "cost per scheduled visit" look cheaper than it was.',
    rootCause:
      'A lead counted as "visit scheduled" whenever a visit date appeared anywhere in its history. That date stays on the record as the lead moves forward, so the same booking of a visit was counted again at every later stage.',
    fix: [
      'A scheduled visit counts only when the visit date is set as the lead enters the "visit scheduled" step, on the date it was scheduled.',
      'Same lead, same day = one scheduled visit in unique mode.',
    ],
    impact: 'Channel budget decisions now rest on real scheduled-visit counts and true cost per visit.',
    tools: ['SQL window functions', 'Data auditing'],
  },
  {
    id: 'post-sv',
    group: 'core',
    title: 'Fixing "Actual Site Visit" numbers (incl. virtual visits)',
    headline: { value: 'Every real visit', label: 'now counted', approved: true },
    example: {
      title: 'Example: one buyer, two virtual visit attempts',
      rows: [
        { when: 'July', event: 'Joined a virtual site visit ✓', old: 'Erased', fixed: 'Counted' },
        { when: 'August', event: 'Separate attempt failed ✗', old: 'Not counted', fixed: 'Not counted' },
      ],
    },
    problem:
      'Actual site visits, the strongest predictor of a sale, were undercounted, so good channels and good sales staff looked worse than they were.',
    rootCause:
      'If a buyer had any failed virtual visit at any later time, all of their earlier successful visits were erased. Some versions even let a virtual failure cancel an in-person visit.',
    fix: [
      'In-person visits always count.',
      'A virtual visit is cancelled only if the very next visit event for that buyer is a failure, meaning that same session failed.',
      'Each real visit counts on its own date.',
    ],
    impact: 'Visit-to-sale conversion and cost per visit can now be trusted.',
    tools: ['SQL (LEAD window function)', 'Edge-case analysis'],
  },
  {
    id: 'gross-net',
    group: 'core',
    title: 'Fixing Gross and Net Sales',
    headline: { value: '~17%', label: 'Net Sales overstatement removed', approved: true },
    compares: [
      {
        title: 'Net Sales (index, actual = 100)',
        before: { label: 'Stage-based logic: ~117', value: 117 },
        after: { label: 'Booking-based: 100', value: 100 },
        approved: true,
        note: 'One month compared, Oct 2026.',
      },
    ],
    problem:
      'Sales, the number leadership reviews most, landed in the wrong months, and Net Sales included cancelled buyers.',
    rootCause:
      'Sales were read from the lead\'s CRM stage, which is often not rolled back on cancellation. Separately, booking dates for pre-launch bookings had been bulk-overwritten with the project\'s RERA registration date, shifting early sales into the wrong month.',
    fix: [
      'Moved every sales metric to the booking form itself, which keeps its true date and real status.',
      'Gross = every booking made in the period (rejected requests excluded). Net = bookings still active.',
      'Rolled the same definition out across the sales, funnel and location dashboards and tested it against a known month.',
    ],
    impact: 'Sales appear in the month they happened, and Net Sales and cost per sale reflect reality.',
    tools: ['SQL', 'Root-cause analysis', 'Cross-system reconciliation'],
  },
  {
    id: 'cancellations',
    group: 'core',
    title: 'Fixing Cancellations',
    headline: { value: '~17%', label: 'fewer false cancellations', approved: true },
    compares: [
      {
        title: 'Cancellations reported (index, old = 100)',
        before: { label: 'Old logic: 100', value: 100 },
        after: { label: 'Corrected: ~83', value: 83 },
        approved: true,
        note: 'Jan–Nov 2026.',
      },
    ],
    problem:
      'Cancellations were inflated, creating false alarms about lost customers, and Gross, Net and Cancellations did not add up.',
    rootCause:
      'Every cancelled booking record counted. A same-month cancel-and-rebook of the same flat (a paperwork fix) counted, a flat swap counted, and a buyer who cancelled one flat but kept another appeared as both sold and cancelled.',
    fix: [
      'One unit: one buyer + one flat + the month it was booked.',
      'It is a cancellation only if every booking for that flat that month is cancelled.',
      'Flat swaps are excluded. Adopted as the default rule for all reports, with a fixed regression-test month.',
    ],
    impact: 'Gross = Net + Cancellations now reconciles on every dashboard, and cancellations reflect customers actually lost.',
    tools: ['SQL', 'Metric design', 'Regression testing'],
  },
  {
    id: 'attribution',
    group: 'core',
    title: 'Giving credit to the right source (attribution)',
    headline: { value: 'Per-step', label: 'source credit', approved: true },
    compares: [
      {
        title: '"Direct" website leads that were really Google traffic',
        before: { label: 'Hidden as "Direct"', value: 100 },
        after: { label: '~64% traced to Google', value: 64 },
        approved: true,
        note: 'Jan–Nov 2026.',
      },
    ],
    diagram: 'attribution',
    problem:
      'Marketing couldn\'t see which channel actually drove visits and sales. Credit went to the first channel that ever brought the lead, manual revivals inflated lead counts, and referral and "Direct" traffic hid the real source.',
    rootCause:
      'One buyer touches many channels over months, but the reports assumed a single source per lead and treated every comeback the same way.',
    fix: [
      'Each step (lead, comeback, scheduled visit, actual visit, booking) gets credit from the channel active when that step happened.',
      'Manual revivals by sales staff are not new leads; later activity goes to the last real channel.',
      'Referrals are traced back to the channel that brought the referrer, and "Direct" web leads are read from their link\'s source.',
      'Ad campaigns get credit only while the website is the active channel, and each campaign is mapped to its project from its own setup.',
    ],
    impact:
      'Budget moves toward channels that drive visits and sales, previously invisible channels now get credit, and each project\'s cost per lead, visit and sale is measured against the right spend.',
    tools: ['Multi-touch attribution', 'SQL', 'Stakeholder alignment'],
  },
  {
    id: 'ai-analyst',
    group: 'more',
    title: 'AI analyst: answers in minutes',
    headline: { value: 'Hours → minutes', label: 'ad-hoc analysis', approved: true },
    diagram: 'ai',
    problem: 'Every ad-hoc business question needed an analyst to write a new query by hand, which took hours.',
    rootCause: 'Business knowledge and metric rules lived in people\'s heads and scattered files, not in a reusable system.',
    fix: [
      'Built an agentic AI analyst (Claude Code) with 25+ specialised sub-agents and 45 skill modules connected to the Metabase / SQL warehouse.',
      'It follows the same rulebook and quality checklist as the dashboards, so its answers match them.',
    ],
    impact: 'Stakeholders ask questions in plain English and get consistent answers in minutes.',
    tools: ['Claude Code', 'AI agents', 'SQL', 'Metabase'],
  },
  {
    id: 'posthog',
    group: 'more',
    title: 'Website journey analysis',
    headline: { value: 'CTA + speed', label: 'site redesign driven by data', approved: true },
    problem: 'Visitors reached the project websites but left without enquiring, and nobody knew where or why.',
    rootCause: 'Without journey data, decisions about the site were based on opinion rather than evidence.',
    fix: [
      'Tracked CTA clicks, scroll depth and page-level drop-offs in PostHog.',
      'Validated friction points with short user questionnaires.',
    ],
    impact: 'Stakeholders redesigned CTA placement, improved page load and scroll speed, and refined the site design.',
    tools: ['PostHog', 'Funnel analysis', 'User research'],
  },
  {
    id: 'segmentation',
    group: 'more',
    title: 'Audience segmentation for ads',
    headline: { value: 'ICP cohorts', label: 'for retargeting', approved: true },
    diagram: 'segmentation',
    problem: 'Retargeting ads went to everyone, including people who had already shown no interest.',
    rootCause: 'Audiences were not built from buyer attributes or intent signals.',
    fix: [
      'Built high-value cohorts from ideal-customer attributes (location, preferred flat type, budget) for Meta and Google retargeting.',
      'Built exclusion lists to stop ads reaching low-intent leads.',
    ],
    impact: 'Ad spend is concentrated on people more likely to buy, which improves targeting efficiency.',
    tools: ['Segmentation', 'Meta Ads', 'Google Ads', 'SQL'],
  },
];

// Attribution graphic: one buyer's journey and who gets the credit.
export const attributionJourney = [
  { step: 'Clicks a Google ad, becomes a lead', credit: 'Google ad' },
  { step: 'Goes cold (Not Interested)', credit: '—' },
  { step: 'Comes back via WhatsApp', credit: 'WhatsApp' },
  { step: 'Schedules and attends a site visit', credit: 'WhatsApp (active channel)' },
  { step: 'Books a flat', credit: 'WhatsApp (active channel)' },
];

// Dashboard gallery. Add MASKED screenshots or recordings only: blur every
// number and any customer detail first. Put the files in src/assets/images/
// and import them at the top of this file, e.g.
//   import salesInsight from '../assets/images/asbl_sales_insight_masked.png';
// then add: { src: salesInsight, type: 'image', caption: '...' }
// For video use type: 'video' with an .mp4 file.
// The section stays hidden while this list is empty.
export const gallery = [];

export const skills = [
  { group: 'Data & SQL', items: ['SQL (Trino / Athena)', 'Query optimisation', 'Window functions', 'MongoDB data', 'Python'] },
  { group: 'BI & Product Analytics', items: ['Metabase', 'PostHog', 'KPI dashboards', 'Funnel analysis'] },
  { group: 'Marketing Analytics', items: ['Multi-touch attribution', 'CPL / cost-per-visit analysis', 'Audience segmentation', 'Meta & Google Ads'] },
  { group: 'AI & Automation', items: ['Claude Code agents', 'Agentic AI workflows', 'Reporting automation'] },
  { group: 'Data Governance', items: ['Metric definitions', 'Data-quality auditing', 'Publish checklists', 'Stakeholder communication'] },
];

export const footnote =
  'All figures are relative (percentages, indexes, speed-ups). No absolute sales, booking, spend or customer data is shown.';
