export const cvData = {
  personal: {
    name: "Miguel Ángel Gomez Moreno",
    title: "SAP BTP Architect & Full-Stack Developer",
    subtitle: "Building intelligent enterprise solutions at the intersection of AI and cloud",
    email: "miguelangel.gomez@email.com",
    phone: "+34 600 000 000",
    location: "Madrid, Spain",
    linkedin: "linkedin.com/in/miguelangel-gomez-moreno",
    github: "github.com/maGomezMoreno",
    summary:
      "SAP BTP specialist with deep expertise in cloud-native development, AI integration, and enterprise data platforms. Passionate about turning complex business challenges into elegant, modern solutions using SAP Datasphere, SAP Joule, and custom cloud applications.",
  },

  experience: [
    {
      id: 1,
      company: "SAP SE",
      role: "Senior SAP BTP Developer",
      period: "2022 — Present",
      location: "Madrid, Spain",
      description:
        "Lead development of enterprise applications on SAP Business Technology Platform, including AI-powered dashboards and MCP integrations. Architected datasphere exploration tools and Joule desktop clients used by hundreds of internal users.",
      highlights: [
        "Designed and built SAP Datasphere MCP server enabling natural language queries across enterprise data",
        "Developed Joule Desktop client bridging AI assistant with local developer workflows",
        "Created HCM and WCI dashboards reducing reporting time by 60%",
        "Led migration of legacy ABAP reports to modern BTP-native React applications",
      ],
      tech: ["SAP BTP", "SAP Datasphere", "SAP Joule", "React", "Node.js", "Python"],
    },
    {
      id: 2,
      company: "Accenture",
      role: "SAP Technology Consultant",
      period: "2019 — 2022",
      location: "Madrid, Spain",
      description:
        "Delivered end-to-end SAP implementation projects for multinational clients across retail, manufacturing, and financial services sectors.",
      highlights: [
        "Led SAP S/4HANA Fiori UX redesign for a top-10 Spanish retailer",
        "Built custom SAPUI5 extensions integrated with third-party logistics APIs",
        "Reduced order processing cycle from 3 days to 4 hours via automation",
      ],
      tech: ["SAP S/4HANA", "SAPUI5", "ABAP", "OData", "Fiori"],
    },
    {
      id: 3,
      company: "Telefónica Tech",
      role: "Full-Stack Developer",
      period: "2017 — 2019",
      location: "Madrid, Spain",
      description:
        "Developed internal tools and customer-facing platforms for cloud services portfolio. First exposure to Azure cloud architecture and microservices.",
      highlights: [
        "Built real-time billing dashboard reducing support tickets by 40%",
        "Integrated Azure Monitor APIs into custom alerting platform",
        "Contributed to open-source internal tooling used across 3 business units",
      ],
      tech: ["React", "Node.js", "Azure", "PostgreSQL", "Docker"],
    },
  ],

  education: [
    {
      id: 1,
      institution: "Universidad Politécnica de Madrid",
      degree: "M.Sc. Computer Engineering",
      period: "2015 — 2017",
      specialization: "Distributed Systems & Cloud Computing",
    },
    {
      id: 2,
      institution: "Universidad de Granada",
      degree: "B.Sc. Computer Science",
      period: "2011 — 2015",
      specialization: "Software Engineering",
    },
  ],

  certifications: [
    { name: "SAP Certified Application Associate – SAP BTP", year: "2023", issuer: "SAP" },
    { name: "SAP Certified Developer – SAP Datasphere", year: "2023", issuer: "SAP" },
    { name: "Microsoft Certified: Azure Developer Associate", year: "2022", issuer: "Microsoft" },
    { name: "AWS Certified Cloud Practitioner", year: "2021", issuer: "Amazon" },
  ],

  skills: {
    cloud: ["SAP BTP", "SAP Datasphere", "SAP Joule", "Azure", "AWS", "Cloud Foundry"],
    frontend: ["React", "TypeScript", "SAPUI5", "Fiori", "Vite", "Framer Motion"],
    backend: ["Node.js", "Python", "ABAP", "REST APIs", "OData", "MCP Protocol"],
    data: ["SAP HANA", "PostgreSQL", "DataSphere Views", "Analytics Cloud", "Power BI"],
    tools: ["Git", "Docker", "GitHub Actions", "Jira", "Figma", "VS Code"],
  },

  languages: [
    { lang: "Spanish", level: "Native", pct: 100 },
    { lang: "English", level: "Professional", pct: 90 },
    { lang: "German", level: "Basic", pct: 30 },
  ],
};
