export interface Project {
    id: string;
    title: string;
    description: string;
    tags: string[];
    github?: string;
    internal?: boolean;
    org?: string;
}

export const projects: Project[] = [
    {
        id: "phishing-pipeline",
        title: "Phishing Analysis Pipeline",
        description:
            "Automated phishing deliverability analysis tool built for red teamers at Google. Uses Postfix for email ingestion, FastAPI backend integrating VirusTotal, Gemini, and SpamAssassin, with a React frontend for campaign effectiveness tracking.",
        tags: ["Python", "FastAPI", "React", "Postfix", "VirusTotal", "Gemini"],
        internal: true,
        org: "Google",
    },
    {
        id: "ml-security-playground",
        title: "ML Security Playground",
        description:
            "Collection of ML security projects covering spam classification, network anomaly detection, and malware family classification using scikit-learn and transfer learning with ResNet50.",
        tags: ["Python", "scikit-learn", "NLP", "ResNet50", "Transfer Learning"],
        github: "https://github.com/joshuaalwin/ML-Security-Playground",
    },
    {
        id: "walkmynfs",
        title: "WalkMyNFS",
        description:
            "Bash utility for NFS reconnaissance during internal penetration tests. Auto-discovers and mounts network shares in read-only mode for safe enumeration of misconfigurations and sensitive files.",
        tags: ["Bash", "NFS", "Pentesting", "Recon"],
        github: "https://github.com/joshuaalwin/WalkMyNFS",
    },
    {
        id: "wario",
        title: "Wario",
        description:
            "Breach simulation platform built on MITRE Caldera to automate red teaming capabilities. Developed at KPMG, enabling automated adversary emulation and attack chain execution by building custom Active Directory (AD) capabilities on top of Caldera's existing framework.",
        tags: ["Python", "Caldera", "MITRE ATT&CK", "Red Teaming", "Active Directory"],
        internal: true,
        org: "KPMG",
    },
];
