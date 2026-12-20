// All site content lives here. Edit this file to update the portfolio.
// Empty strings are hidden automatically, so nothing shows until you fill it in.

export const profile = {
  name: "Mehraj Dalvi",
  fullName: "Mehraj Abdul Gani Dalvi",
  role: "Real-Time Data Monitoring Analyst",
  headline:
    "Real-Time Data Monitoring Analyst | Data & Technology Enthusiast | Aspiring SOC Analyst",
  intro:
    "I monitor live operational data, spot anomalies, troubleshoot issues and escalate what needs deeper investigation. I'm building on that foundation with Python, data analysis and hands-on cybersecurity learning, with the goal of becoming a SOC Analyst (L1).",
  location: "Mumbai, Maharashtra, India",
  email: "mehrajdalvi16@gmail.com",
  github: "https://github.com/mehrajdalvi16",
  // Your brief gave linkedin.com/in/mehrajdalvi; the old repo used /in/mehraj-dalvi-920804254. Confirm which works.
  linkedin: "https://linkedin.com/in/mehrajdalvi",
  // Existing resume link from the old site. Replace with an updated resume (see README).
  resume: "https://drive.google.com/file/d/1zC917P-Va45YA32_fL2PhKf1K8P5t6U3/view",
};

export const about = [
  "My day-to-day work is watching real-time dashboards, checking that the data is accurate, and catching what looks wrong before it becomes a bigger problem.",
  "I have a B.Sc. in Computer Science and a background across ecommerce data validation, service operations and media. That mix taught me to work carefully with data and to keep processes moving.",
  "I'm now studying cybersecurity and security operations, and I'll publish labs and write-ups here as I complete them.",
];

export const workflow = [
  { step: "Monitor", text: "Watch real-time dashboards and operational data" },
  { step: "Detect", text: "Identify anomalies, errors and alerts" },
  { step: "Troubleshoot", text: "Run first-line checks within my scope" },
  { step: "Escalate", text: "Hand unresolved issues to Tier 1 with context" },
];

export const experience = [
  {
    role: "Real-Time Data Monitoring Analyst",
    company: "Interspence Solutions LLP",
    dates: "September 2026 – Present",
    points: [
      "Monitor real-time dashboards and operational data.",
      "Identify unusual patterns, data anomalies, errors and alerts.",
      "Perform initial troubleshooting for issues within my assigned scope.",
      "Escalate unresolved or higher-level issues to Tier 1 support for investigation and resolution.",
      "Maintain data accuracy, support operational workflows and track issues against required timelines.",
    ],
    highlight:
      "Built iDetect, an internal AI-assisted applet for data error checking, now used by my team (see Projects).",
  },
  {
    role: "Research Analyst",
    company: "Contexio / Rein Labs",
    dates: "", // add dates
    points: [
      "Validated and categorised ecommerce products, including Target.com category restructuring and Walmart.com international product mapping.",
      "Compared product information across ecommerce sources and classified matches as exact, incorrect or uncertain.",
      "Worked with Excel, Python, Pandas, BeautifulSoup and CMS tools.",
    ],
  },
  {
    role: "Support / Back Office", // confirm exact job title
    company: "LG India Service Centre",
    dates: "", // add dates
    points: [
      "Coordinated customer and service requests, including engineer allocation.",
      "Maintained inventory and Excel records.",
      "Handled warehouse maintenance, defective parts, product returns and accessory support.",
    ],
  },
  {
    role: "", // add job title
    company: "Red Filmss Production",
    dates: "", // add dates
    points: [
      "Developed the production's website.",
      "Managed Instagram and YouTube accounts and published content.",
      "Supported media work with basic video editing and drone footage capture.",
    ],
  },
];

export const skills = [
  { title: "Programming & Data", items: ["Python", "SQL", "Pandas", "BeautifulSoup", "HTML", "CSS", "PHP"] },
  {
    title: "Data & Productivity Tools",
    items: ["Microsoft Excel", "Power BI", "Tableau", "Data analysis", "Data validation"],
  },
  {
    title: "Monitoring & IT Support",
    items: [
      "Real-time dashboard monitoring",
      "Alert monitoring",
      "Anomaly identification",
      "Initial troubleshooting",
      "Issue escalation",
      "Windows troubleshooting",
      "Basic networking",
    ],
  },
];

// Add only tools you have practised, and link the lab that proves it.
export const cyberSkills = {
  practised: [],
  studying: ["SIEM monitoring (Wazuh)", "Network traffic analysis (Wireshark)", "Phishing investigation", "Alert enrichment with Python"],
};

// show:false keeps an entry ready without publishing it. Fill in the details, then set show:true.
export const projects = [
  {
    title: "iDetect: AI-Assisted Data Error Checking",
    status: "Live internally",
    internal: true,
    description:
      "An internal applet I built on my company's Daisy platform to help check data for accuracy errors. It is part of my team's workflow and cut the time needed for this check by roughly 50%. Internal company work, so no public code or demo.",
    tech: ["Daisy platform", "AI-assisted checking", "Data validation"],
    github: "",
    demo: "",
    image: "",
    show: true,
  },
  {
    title: "Flight Delay Analysis",
    status: "Completed",
    description:
      "Exploratory data analysis of flight delays, with data visualisation to show where and when delays occur.",
    tech: ["Python", "Pandas", "EDA", "Data visualisation"],
    github: "",
    demo: "",
    image: "",
    show: true,
  },
  {
    title: "Library Management System",
    status: "Completed",
    description: "A web application for managing a library, built with PHP.",
    tech: ["HTML", "PHP", "CSS"],
    github: "",
    demo: "",
    image: "",
    show: true,
  },
  { title: "POS / ERP Project", status: "", description: "", tech: [], github: "", demo: "", image: "", show: false },
  { title: "Task Management System", status: "", description: "", tech: [], github: "", demo: "", image: "", show: false },
];

// Planned work. Change status to "In progress" or "Completed" only when you have proof, then add the link.
export const labs = [
  { title: "SOC Home Lab: SIEM Monitoring and Threat Detection", tech: ["Wazuh", "SIEM"], status: "Planned", link: "" },
  { title: "Phishing Email Detection and Investigation", tech: ["Email analysis"], status: "Planned", link: "" },
  { title: "Network Traffic Analysis", tech: ["Wireshark"], status: "Planned", link: "" },
  { title: "Python-Based Threat Intelligence and Alert Enrichment", tech: ["Python"], status: "Planned", link: "" },
];

export const education = [
  {
    title: "Data Science & Data Analytics",
    place: "",
    dates: "Completed September 2026",
    note: "Course",
  },
  {
    title: "B.Sc. Computer Science",
    place: "D.B.J College, Chiplun · University of Mumbai",
    dates: "2021–2024",
    note: "CGPA 8.14",
  },
  { title: "Higher Secondary Certificate (HSC)", place: "D.B.J College, Chiplun", dates: "2019–2021", note: "82.5%" },
  { title: "Secondary School Certificate (SSC)", place: "", dates: "", note: "72.83%" },
];

// Dates come from the old portfolio. Add credential links once you have them; no IDs are invented.
export const certifications = [
  { title: "Data Analytics & Visualization", issuer: "Accenture · Forage virtual experience", dates: "April–May 2024", link: "" },
  { title: "Software Engineering", issuer: "JPMorgan Chase · Forage virtual experience", dates: "Dec 2023–Jan 2024", link: "" },
  { title: "Solutions Architecture", issuer: "AWS · Forage virtual experience", dates: "Dec 2023–Jan 2024", link: "" },
];

export const achievements = [
  "Built iDetect, an internal data error-checking applet adopted by my team, cutting checking time by roughly 50%.",
  "Completed Data Science & Data Analytics training (September 2026).",
  "Completed three Forage virtual experience programs with Accenture, JPMorgan Chase and AWS.",
];
