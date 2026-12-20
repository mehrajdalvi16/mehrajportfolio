const settings = {
  isSplash: true, // Change this to false if you don't want Splash screen.
};

//SEO Related settings
const seo = {
  title: "Mehraj Dalvi | Real-Time Data Monitoring Analyst & Aspiring SOC Analyst",
  description:
    "Mehraj Dalvi is a Real-Time Data Monitoring Analyst in Mumbai working with data accuracy, anomaly identification and troubleshooting, and building skills towards a SOC Analyst role.",
  og: {
    title: "Mehraj Dalvi | Real-Time Data Monitoring Analyst",
    type: "website",
    url: "",
  },
};

//Home Page
const greeting = {
  title: "Hii!",
  sub: "Mehraj Dalvi",
  logo_name: "Mehraj Dalvi",
  // Old resume link. Replace with an updated resume (see README).
  resumeLink:
    "https://drive.google.com/file/d/1zC917P-Va45YA32_fL2PhKf1K8P5t6U3/view",
};

// About section on the home page
const about = {
  title: "About Me",
  paragraphs: [
    "My day-to-day work is watching real-time dashboards, checking that the data is accurate, and catching what looks wrong before it becomes a bigger problem. When something is outside my scope, I escalate it to Tier 1 with the context they need.",
    "I have a B.Sc. in Computer Science and a background across ecommerce data validation, service operations and media. That mix taught me to work carefully with data and keep processes moving.",
    "I'm now studying cybersecurity and security operations with the goal of becoming a SOC Analyst (L1). I'll publish labs and write-ups on the Projects page as I complete them.",
  ],
};

// home logos
const competitiveSites = {
  competitiveSites: [
    {
      siteName: "Github",
      iconifyClassname: "simple-icons:github",
      style: { color: "white" },
      profileLink: "https://github.com/mehrajdalvi16",
    },
    {
      siteName: "LinkedIn",
      iconifyClassname: "simple-icons:linkedin",
      style: { color: "#0077b5" },
      // Your brief gave /in/mehrajdalvi; the old site used /in/mehraj-dalvi-920804254. Confirm which works.
      profileLink: "https://linkedin.com/in/mehrajdalvi",
    },
  ],
};

//what i do?
const skills = {
  data: [
    {
      title: "Programming & Data",
      fileName: "DataScienceImg",
      skills: [
        "⚡ Writing Python for data cleaning, validation and analysis with Pandas",
        "⚡ Collecting web data with BeautifulSoup and querying data with SQL",
        "⚡ Building web pages with HTML, CSS and PHP",
      ],
      softwareSkills: [
        { skillName: "Python", fontAwesomeClassname: "simple-icons:python", style: { color: "#3776AB" } },
        { skillName: "Pandas", fontAwesomeClassname: "simple-icons:pandas", style: { color: "#3776AB" } },
        { skillName: "HTML5", fontAwesomeClassname: "simple-icons:html5", style: { color: "#E34F26" } },
        { skillName: "CSS3", fontAwesomeClassname: "simple-icons:css3", style: { color: "#1572B6" } },
        { skillName: "PHP", fontAwesomeClassname: "simple-icons:php", style: { color: "#777BB4" } },
      ],
    },
    {
      title: "Data & Productivity Tools",
      fileName: "DesignImg",
      skills: [
        "⚡ Organising and validating data in Microsoft Excel",
        "⚡ Building dashboards and visualisations with Power BI and Tableau",
        "⚡ Checking data for accuracy and consistency",
      ],
      softwareSkills: [
        { skillName: "Microsoft Excel", fontAwesomeClassname: "simple-icons:microsoftexcel", style: { color: "#217346" } },
        { skillName: "Power BI", fontAwesomeClassname: "simple-icons:powerbi", style: { color: "#F2C811" } },
        { skillName: "Tableau", fontAwesomeClassname: "logos-tableau", style: { backgroundColor: "transparent" } },
      ],
    },
    {
      title: "Monitoring & IT Support",
      fileName: "FullStackImg",
      skills: [
        "⚡ Monitoring real-time dashboards and alerts",
        "⚡ Identifying anomalies and running initial troubleshooting",
        "⚡ Escalating unresolved issues to Tier 1 with clear context",
        "⚡ Windows troubleshooting and basic networking",
      ],
      softwareSkills: [],
    },
    {
      title: "Cybersecurity Learning",
      fileName: "DesignImg",
      skills: [
        "⚡ Currently studying SIEM monitoring, network traffic analysis, phishing investigation and alert enrichment with Python",
        "⚡ Tools will be listed here once I've practised them in a published lab",
      ],
      softwareSkills: [],
    },
  ],
};

// Projects Page
const projectsHeader = {
  title: "Projects",
  description:
    "Data analysis, internal tooling and web projects, plus the cybersecurity labs I'm building towards a SOC Analyst role.",
};

const labsHeader = {
  title: "Cybersecurity Learning & Labs",
  description:
    "Planned projects. Each one is marked completed only once it has a published write-up.",
};

//project cards
// Leave link/code empty if there isn't one: the icon is hidden. img_path is optional.
const projectcards = {
  list: [
    {
      title: "iDetect: AI-Assisted Data Error Checking",
      description:
        "An internal applet I built on my company's Daisy platform to help check data for accuracy errors. It is now part of my team's workflow and reduced the time needed for this check by roughly 50%. Internal company work, so there is no public code or demo.",
      tags: [
        { lang: "internal company work", color: "red" },
        { lang: "in team use", color: "#00a100" },
        { lang: "Daisy platform", color: "#004782" },
        { lang: "data validation", color: "#820032" },
      ],
      link: "",
      code: "",
      linkcolor: "white",
    },
    {
      title: "Flight Delay Analysis",
      description:
        "Exploratory data analysis of flight delays, with data visualisation to show where and when delays occur.",
      tags: [
        { lang: "python", color: "#004782" },
        { lang: "pandas", color: "#8700b0" },
        { lang: "EDA", color: "#c47206" },
        { lang: "data visualisation", color: "#00a100" },
      ],
      link: "",
      code: "",
      linkcolor: "white",
    },
    {
      title: "Library Management System",
      description: "A web application for managing a library, built with PHP.",
      tags: [
        { lang: "HTML", color: "#E34F26" },
        { lang: "PHP", color: "#777BB4" },
        { lang: "CSS", color: "#1572B6" },
      ],
      link: "",
      code: "",
      linkcolor: "white",
    },
    // POS / ERP Project and Task Management System: add the real features and tech here, then they will show up.
  ],
};

// Planned cybersecurity projects. Change "planned" to "in progress" or "completed" only with proof, and add the link.
const planned = { lang: "planned", color: "#c47206" };
const labcards = {
  list: [
    {
      title: "SOC Home Lab: SIEM Monitoring and Threat Detection",
      description: "A home lab using Wazuh to collect logs, monitor alerts and detect threats.",
      tags: [planned, { lang: "Wazuh", color: "#004782" }, { lang: "SIEM", color: "#820032" }],
      link: "",
      code: "",
      linkcolor: "white",
    },
    {
      title: "Phishing Email Detection and Investigation",
      description: "Investigating phishing emails and documenting how to spot and report them.",
      tags: [planned, { lang: "email analysis", color: "#004782" }],
      link: "",
      code: "",
      linkcolor: "white",
    },
    {
      title: "Network Traffic Analysis",
      description: "Analysing captured network traffic to identify suspicious activity.",
      tags: [planned, { lang: "Wireshark", color: "#004782" }],
      link: "",
      code: "",
      linkcolor: "white",
    },
    {
      title: "Python-Based Threat Intelligence and Alert Enrichment",
      description: "Using Python to enrich alerts with threat intelligence data.",
      tags: [planned, { lang: "python", color: "#004782" }],
      link: "",
      code: "",
      linkcolor: "white",
    },
  ],
};

// Experience & Education page. Empty date strings are fine; add dates when you have them.
const resumeleft = {
  left: {
    title: ["Experience"],
    data: [
      {
        title: "Real-Time Data Monitoring Analyst",
        subtitle: "Interspence Solutions LLP",
        date: "September 2026 - Present",
        content: [
          "Monitor real-time dashboards and operational data",
          "Identify unusual patterns, data anomalies, errors and alerts",
          "Perform initial troubleshooting for issues within my assigned scope",
          "Escalate unresolved or higher-level issues to Tier 1 support",
          "Maintain data accuracy, support operational workflows and track issues against required timelines",
          "Built iDetect, an internal applet for data error checking now used by my team (see Projects)",
        ],
      },
      {
        title: "Research Analyst",
        subtitle: "Contexio / Rein Labs",
        date: "", // add dates
        content: [
          "Validated and categorised ecommerce products, including Target.com category restructuring and Walmart.com international product mapping",
          "Compared product information across sources and classified matches as exact, incorrect or uncertain",
          "Worked with Excel, Python, Pandas, BeautifulSoup and CMS tools",
        ],
      },
      {
        title: "Support / Back Office", // confirm exact job title
        subtitle: "LG India Service Centre",
        date: "", // add dates
        content: [
          "Coordinated customer and service requests, including engineer allocation",
          "Maintained inventory and Excel records",
          "Handled warehouse maintenance, defective parts, product returns and accessory support",
        ],
      },
      {
        title: "Red Filmss Production", // add your job title in subtitle
        subtitle: "",
        date: "", // add dates
        content: [
          "Developed the production's website",
          "Managed Instagram and YouTube accounts and published content",
          "Supported media work with basic video editing and drone footage capture",
        ],
      },
    ],
  },
};

const resumeright = {
  right: [
    {
      title: ["Education"],
      data: [
        {
          title: "Data Science & Data Analytics",
          subtitle: "Course",
          date: "Completed September 2026",
          content: [],
        },
        {
          title: "Bachelor of Science in Computer Science",
          subtitle: "D.B.J College Chiplun, University Of Mumbai",
          date: "2021 - 2024",
          content: ["CGPA: 8.14"],
        },
        {
          title: "Higher Secondary Certificate [HSC]",
          subtitle: "D.B.J College Chiplun",
          date: "2019 - 2021",
          content: ["Percentage: 82.5%"],
        },
        {
          title: "Secondary School Certificate [SSC]",
          subtitle: "",
          date: "",
          content: ["Percentage: 72.83%"],
        },
      ],
    },
    {
      title: ["Achievements"],
      data: [
        {
          title: "",
          subtitle: "",
          content: [
            "Built iDetect, an internal data error-checking applet adopted by my team, cutting checking time by roughly 50%",
            "Completed Data Science & Data Analytics training (September 2026)",
            "Completed three Forage virtual experience programs with Accenture, JPMorgan Chase and AWS",
          ],
        },
      ],
    },
  ],
};

//certificate cards. logo_path is optional (then the issuer name is shown). Dates are from the old portfolio.
const certifications = {
  certifications: [
    {
      title: "Data Analytics & Visualization",
      subtitle: "Accenture · Forage virtual experience · Apr-May 2024",
      issuer: "Accenture",
      certificate_link: "",
      alt_name: "Accenture",
      color_code: "#6a00b8",
    },
    {
      title: "Software Engineering",
      subtitle: "JPMorgan Chase · Forage virtual experience · Dec 2023-Jan 2024",
      issuer: "JPMorgan Chase",
      certificate_link: "",
      alt_name: "JPMorgan Chase",
      color_code: "#1c3f6e",
    },
    {
      title: "Solutions Architecture",
      subtitle: "AWS · Forage virtual experience · Dec 2023-Jan 2024",
      issuer: "AWS",
      certificate_link: "",
      alt_name: "AWS",
      color_code: "#232f3e",
    },
  ],
};

// Contact Page
const contactPageData = {
  contactSection: {
    title: "Contact Me",
    profile_image_path: "contact.jpg",
    description:
      "I'm open to Data Analyst, Data Operations, IT Support, Monitoring Analyst and entry-level SOC Analyst roles. Send me an email or connect on LinkedIn.",
  },
  addressSection: {
    title: "Location",
    subtitle: "Mumbai, Maharashtra, India",
  },
  phoneSection: {
    title: "Email",
    subtitle: "mehrajdalvi16@gmail.com",
  },
};

//contact icons
const socialMediaLinks = [
  {
    name: "Github",
    link: "https://github.com/mehrajdalvi16",
    fontAwesomeIcon: "fa-github",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://linkedin.com/in/mehrajdalvi",
    fontAwesomeIcon: "fa-linkedin-in",
    backgroundColor: "#0077B5",
  },
  {
    name: "Gmail",
    link: "mailto:mehrajdalvi16@gmail.com",
    fontAwesomeIcon: "fa-google",
    backgroundColor: "#D14836",
  },
];

export {
  settings,
  seo,
  greeting,
  about,
  socialMediaLinks,
  skills,
  competitiveSites,
  projectsHeader,
  labsHeader,
  contactPageData,
  projectcards,
  labcards,
  certifications,
  resumeleft,
  resumeright,
};
