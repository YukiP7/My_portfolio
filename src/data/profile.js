// ─────────────────────────────────────────────────────────────────────────────
// Site content. Edit text here; components read from this file.
// ASBL case-study details live in ./asblExperience.js.
// ─────────────────────────────────────────────────────────────────────────────
import iplImage from '../assets/images/ipl_dashboard_screenshot.png';
import coursesImage from '../assets/images/courses_dashboard.png';
import sqlImage from '../assets/images/sql_case_studies.png';
import blinkitImage from '../assets/images/blinkit_dashboard.png';
import resumePdf from '../assets/documents/Yukti_resume.pdf';

export const profile = {
  name: 'Yukti Garg',
  role: 'Data Analyst',
  location: 'Hyderabad, India',
  tagline: 'I turn funnel, campaign and customer data into decisions that cut spend and speed up reporting.',
  rotating: ['SQL pipelines', 'Metabase dashboards', 'funnel analytics', 'marketing attribution', 'AI-powered automation'],
  about: [
    'I am a Data Analyst in Revenue Growth & Performance Marketing at ASBL, a Hyderabad residential real estate developer. I own the dashboards the Revenue Growth and Marketing teams use to decide where the next rupee of ad spend goes.',
    'My work sits where business questions meet messy data: defining metrics everyone can trust, tracing every buyer back to the channel that really brought them, and automating the reports people used to build by hand. I also built an agentic AI analyst that answers business questions in minutes.',
  ],
  email: 'gargyukti112@gmail.com',
  phone: '+91 7895434637',
  links: {
    github: 'https://github.com/YukiP7',
    linkedin: 'https://www.linkedin.com/in/yukti-garg-8397b4218/',
    twitter: 'https://x.com/Garg239',
  },
  resume: resumePdf,
};

// Hero / stats strip. `count` animates; `suffix`/`prefix` wrap it.
export const heroStats = [
  { prefix: '', count: 3, suffix: ' min', label: 'reports, down from 2–3 days' },
  { prefix: '', count: 9.4, decimals: 1, suffix: 'x', label: 'faster heavy queries' },
  { prefix: '', count: 25, suffix: '+', label: 'AI sub-agents built' },
  { prefix: '', count: 5, suffix: '+', label: 'KPI dashboards owned' },
];

export const experience = [
  {
    company: 'Ashoka Builders India Pvt Ltd (ASBL)',
    role: 'Data Analyst – Revenue Growth & Performance Marketing',
    period: 'Jan 2026 – Present',
    location: 'Hyderabad, Telangana',
    link: '/experience/asbl',
    highlights: [
      { icon: 'robot', title: 'AI analyst system', text: 'Agentic AI analyst (Claude Code) with 25+ sub-agents and 45 skill modules on the SQL warehouse. Ad-hoc analysis went from hours to minutes.' },
      { icon: 'bolt', title: 'Reporting automation', text: 'Replaced manual Excel reports with SQL-optimised Metabase dashboards: 2–3 days → 2–3 minutes, with same-day lead tracking.' },
      { icon: 'chart', title: 'Decision-driving dashboards', text: '5+ KPI dashboards comparing CPL and lead quality across campaigns and sources. They inform budget reallocation.' },
      { icon: 'check', title: 'Metric accuracy', text: 'Fixed site-visit, gross/net sales and cancellation logic, and designed a per-step source attribution model.' },
      { icon: 'funnel', title: 'Web funnel analysis', text: 'Used PostHog to find CTA and page drop-offs. The findings led to a CTA redesign and faster pages.' },
      { icon: 'target', title: 'Audience segmentation', text: 'Built ICP cohorts (pincode, flat type, budget) for Meta and Google retargeting, plus low-intent exclusion lists.' },
    ],
    stack: ['SQL (Trino/Athena)', 'Metabase', 'PostHog', 'Python', 'Claude Code', 'Meta & Google Ads'],
  },
];

export const education = {
  school: 'Dr. A.P.J. Abdul Kalam Technical University',
  degree: 'B.Tech, Computer Science and Engineering',
  period: 'Nov 2022 – May 2026',
  score: 'CGPA 8.68 / 10',
  certification: 'Complete Data Science, ML, Deep Learning & NLP Bootcamp – Krish Naik',
};

// Projects. category drives the filter tabs. `image` optional (a gradient
// cover is drawn when missing). `details` feeds the project modal.
export const projects = [
  {
    id: 'marketing-roi',
    title: 'Marketing Performance & ROI Analytics',
    summary: 'End-to-end pipeline on ad campaign data with hypothesis testing and a model that predicts high-value leads.',
    category: 'Machine Learning',
    metric: { value: '75.65%', label: 'model accuracy' },
    tags: ['Python', 'Scikit-learn', 'SQL', 'Statistics'],
    details: {
      problem: 'Marketing needed to know which channels and segments really perform, and which leads are worth chasing.',
      approach: [
        'Built an end-to-end analytics pipeline on advertising campaign data.',
        'Ran statistical analysis and hypothesis tests across channels and customer segments.',
        'Trained a Scikit-learn classifier to predict high-value leads (75.65% accuracy).',
      ],
      insights: ['Identified the engagement features that most influence lead conversion.', 'Turned model outputs into concrete recommendations for the marketing team.'],
    },
  },
  {
    id: 'omnichannel',
    title: 'Omnichannel Customer Interaction & Operations Analytics',
    summary: 'A single customer-journey view across Calls, WhatsApp, Chatbot, CRM and Website.',
    category: 'Analytics & BI',
    metric: { value: '5', label: 'channels unified' },
    tags: ['Python', 'SQL', 'Power BI', 'Excel'],
    details: {
      problem: 'Customer interactions were scattered across five channels, so no one could see the full journey or prioritise leads.',
      approach: [
        'Integrated interaction data from Calls, WhatsApp, Chatbot, CRM and Website.',
        'Consolidated multi-source data with advanced SQL: joins, CTEs, window functions, subqueries.',
        'Built interactive dashboards for conversion, response time, engagement and channel performance.',
      ],
      insights: ['Revenue Growth and Pre-Sales teams can prioritise high-intent leads and tune their follow-up strategy.'],
    },
  },
  {
    id: 'blinkit',
    title: 'Blinkit Grocery Sales & BI Dashboard',
    summary: 'Interactive Power BI dashboard tracking sales across product categories, outlet locations and outlet types, with Google Sheets as a refreshing data source.',
    category: 'Analytics & BI',
    image: blinkitImage,
    metric: { value: '8,523', label: 'items analysed' },
    tags: ['Power BI', 'DAX', 'Power Query', 'Google Sheets'],
    github: 'https://github.com/YukiP7/blinkit_Grocery_Dashboard',
    details: {
      problem: 'A grocery business needed one place to monitor sales performance across products, outlet locations and outlet types, refreshed regularly instead of rebuilt by hand.',
      approach: [
        'Built DAX measures and KPI cards for total sales, average sales, item count and customer rating.',
        "Connected Google Sheets through Power BI's Web connector and built Power Query transformations to simulate periodically refreshed reporting.",
        'Added dynamic slicers (outlet size, location type, establishment year) to explore sales trends, product performance and outlet-level revenue.',
      ],
      insights: [
        'Supermarket Type 1 outlets drive about 65% of total sales.',
        'Fruits & Vegetables and Snack Foods are the top-selling categories.',
        'Tier 3 locations contribute the largest share of sales (~39%), ahead of Tier 2 and Tier 1.',
      ],
    },
  },
  {
    id: 'ipl',
    title: 'IPL (2025) Impact Dashboard',
    summary: 'Data-driven look at franchise sponsorship ethics, health and economic influence.',
    category: 'Analytics & BI',
    image: iplImage,
    metric: { value: '34%', label: 'sponsors in high-risk categories' },
    tags: ['Power BI', 'Power Query', 'DAX'],
    github: 'https://github.com/YukiP7/IPL-Case-Study-2025',
    details: {
      problem: 'With fantasy-gaming and alcohol brands sponsoring teams, there is growing concern about ethical advertising. The goal was to quantify the impact.',
      approach: ['Cleaned and modelled sponsorship data in Power Query.', 'Built KPI views and a Smart Narrative in Power BI.'],
      insights: [
        '34% of team sponsors belong to high-risk categories (fantasy gaming, alcohol).',
        'One team drew 67% of its sponsor value from potentially harmful categories.',
        'Sponsorship can be regulated while keeping its economic value.',
      ],
    },
  },
  {
    id: 'courses',
    title: 'Online EdTech Courses Dashboard',
    summary: 'Category trends, language preferences, instructor effectiveness and engagement patterns.',
    category: 'Analytics & BI',
    image: coursesImage,
    metric: { value: '70%', label: 'higher sales for 4.5★ courses' },
    tags: ['Power BI', 'DAX', 'Power Query', 'Excel'],
    github: 'https://github.com/YukiP7/online-courses-dashboard',
    details: {
      problem: 'Businesses and instructors needed to understand what drives course revenue and engagement.',
      approach: ['Modelled revenue, engagement, instructor and review data.', 'Built a Power BI dashboard with platform, device and rating breakdowns.'],
      insights: [
        'Courses rated 4.5 perform 70% better in sales.',
        'Mobile-first users prefer shorter courses.',
        'Instructor engagement correlates with retention.',
      ],
    },
  },
  {
    id: 'sql',
    title: 'SQL Business Insights',
    summary: 'Retail performance questions answered with SQL, from business scenario to optimised query.',
    category: 'SQL',
    image: sqlImage,
    metric: { value: '3', label: 'questions per case study' },
    tags: ['PostgreSQL', 'MySQL', 'Window Functions', 'CTEs'],
    github: 'https://github.com/YukiP7/sql-business-case-studies',
    details: {
      problem: 'Practise SQL on real-world-style business problems similar to those asked at data-driven companies.',
      approach: [
        'Each case has a business scenario and dataset schema.',
        'Three analytical questions per case, solved with clean, optimised SQL.',
        'Joins, CTEs, subqueries, window functions and aggregations.',
      ],
      insights: ['Each query is mapped to the business decision it supports.'],
    },
  },
  {
    id: 'eeg',
    title: 'EEG Signal Analysis & Cognitive State Classification',
    summary: 'Final-year project: ensemble models and clustering on multi-channel EEG signals, explained with SHAP.',
    category: 'Machine Learning',
    metric: { value: '4', label: 'model families compared' },
    tags: ['Python', 'XGBoost', 'SVM', 'SHAP'],
    details: {
      problem: 'Classify cognitive states from noisy, high-dimensional EEG signal data.',
      approach: [
        'Preprocessing: cleaning, feature extraction, dimensionality reduction.',
        'Random Forest, SVM, XGBoost and Logistic Regression ensembles, plus unsupervised clustering.',
        'Validated with cross-validation and explained with SHAP.',
      ],
      insights: ['Explainable features made the model\'s decisions interpretable.'],
    },
  },
];

export const skillGroups = [
  { icon: 'database', title: 'SQL & Data', items: ['Advanced SQL', 'Trino / Athena', 'Query Optimisation', 'Window Functions', 'MySQL', 'SQLite', 'MongoDB'] },
  { icon: 'chart', title: 'BI & Visualisation', items: ['Metabase', 'Power BI', 'Tableau', 'PostHog', 'KPI Dashboards', 'Matplotlib'] },
  { icon: 'python', title: 'Python & ML', items: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Statistical Testing', 'SHAP'] },
  { icon: 'funnel', title: 'Analytics Domains', items: ['Marketing Analytics', 'Funnel Analysis', 'Multi-touch Attribution', 'Customer Journey', 'Segmentation', 'Operational Analytics'] },
  { icon: 'robot', title: 'AI & Automation', items: ['Claude Code Agents', 'Agentic Workflows', 'Reporting Automation', 'ETL'] },
  { icon: 'excel', title: 'Tools & Platforms', items: ['Advanced Excel', 'Power Query', 'Google Sheets', 'Git & GitHub', 'AWS', 'PowerPoint'] },
];

// Scrolling tool strip.
export const toolStrip = ['SQL', 'Python', 'Metabase', 'PostHog', 'Power BI', 'Tableau', 'Pandas', 'Scikit-learn', 'Trino', 'Athena', 'MongoDB', 'Excel', 'Claude Code', 'Git', 'AWS'];
