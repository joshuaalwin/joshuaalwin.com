export interface ExperienceEntry {
    id: string;
    role: string;
    company: string;
    logo: string;
    dateRange: string;
    highlights: string[];
}

export const experiences: ExperienceEntry[] = [
    {
        id: "cybershield",
        role: "Senior Red Team Operator",
        company: "CyberShield Inc.",
        logo: "",
        dateRange: "Jan 2025 — Present",
        highlights: [
            "Led red team engagements across Fortune 500 clients, achieving initial access in 95% of assessments",
            "Developed custom C2 implants and evasion tooling in Rust and Go",
            "Built internal attack infrastructure automation reducing setup time by 60%",
        ],
    },
    {
        id: "vaultix",
        role: "Penetration Tester",
        company: "Vaultix Security",
        logo: "",
        dateRange: "Jun 2023 — Dec 2024",
        highlights: [
            "Performed web, API, and cloud penetration tests across AWS and Azure environments",
            "Identified critical RCE vulnerability in client SaaS platform affecting 200k+ users",
            "Authored detailed technical reports and presented findings to C-level stakeholders",
        ],
    },
    {
        id: "darkbyte",
        role: "Security Analyst Intern",
        company: "DarkByte Labs",
        logo: "",
        dateRange: "Jan 2023 — May 2023",
        highlights: [
            "Assisted in vulnerability assessments and network security audits",
            "Developed Python scripts for automated reconnaissance and OSINT gathering",
            "Contributed to internal CTF challenges and knowledge-base documentation",
        ],
    },
];
