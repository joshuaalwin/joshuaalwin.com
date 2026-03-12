export interface ExperienceEntry {
    id: string;
    initial: string;
    role: string;
    company: string;
    dateRange: string;
    description: string;
    logo?: string;
    expandedDescription?: string;
    highlights?: string[];
    tools?: string[];
    category: "professional" | "academic";
}

export const experiences: ExperienceEntry[] = [
    {
        id: "google",
        initial: "G",
        role: "Security Consultant Intern, Mandiant Red Team",
        company: "Google LLC",
        dateRange: "May 2025 – Aug 2025",
        description:
            "Worked as a Security Consultant Intern on Mandiant's Red Team conducting offensive security engagements against Fortune 500 clients. Developed internal tooling adopted in production red team operations and identified critical vulnerabilities across consumer platforms serving millions of users.",
        category: "professional",
        logo: "/logos/google.svg",
        expandedDescription:
            "Worked directly with the Mandiant Red Team on live offensive engagements targeting enterprise and consumer-facing infrastructure. Combined hands-on vulnerability research with internal tool development, contributing to both client-facing operations and the team's offensive capabilities.",
        highlights: [
            "Discovered and chained an unauthorized account takeover vulnerability with JWT tampering to achieve full admin compromise on a widely-used consumer platform, then worked with the engineering team to implement signature validation across administrative endpoints",
            "Designed and built a full-stack phishing deliverability analysis tool for Red Team Operators, integrating multiple signal sources and in-house threat intelligence capabilities to generate phishing intent scores",
            "Identified a GitLab remote code execution path through a multi-stage exploit chain during an internal assessment for a major semiconductor company, exposing access to critical source code repositories and delivering remediation patches",
            "Supported multiple penetration testing engagements across web applications, internal networks, and cloud infrastructure, performing reconnaissance, exploitation, and attack path documentation alongside senior consultants",
            "Placed in the top tier of a Mandiant-internal CTF among experienced red team operator teams, exploiting prompt injection for LLM compromise and escaping containers via misconfigured Kubernetes security contexts",
        ],
        tools: [
            "Burp Suite",
            "Cobalt Strike",
            "Python",
            "React",
            "VirusTotal API",
            "Gemini API",
            "GitLab",
            "Kubernetes",
            "JWT Security",
            "Phishing Infrastructure",
        ],
    },
    {
        id: "kpmg",
        initial: "K",
        role: "Associate Security Consultant",
        company: "KPMG",
        dateRange: "Jul 2022 – Jul 2024",
        description:
            "Worked as an Offensive Security Consultant delivering 100+ security assessments, red team engagements, and source code reviews across Web, Networks, API, mobile, Thick/Thin Client, and cloud environments for Fortune 500 clients based in Europe and Asia.",
        category: "professional",
        logo: "/logos/kpmg.svg",
        expandedDescription:
            "Served as a security consultant delivering large-scale assessments for banking and financial services clients across Europe and Asia. Operated across the full spectrum of offensive security, from web and API testing to mobile, cloud, and Active Directory, while embedding security practices into development workflows.",
        highlights: [
            "Performed extensive application security assessments across web, API, and mobile platforms for Fortune 500 clients, including a leading European investment bank, uncovering critical broken authentication and IDOR flaws that exposed customer financial data",
            "Conducted cloud penetration testing across AWS and GCP environments, discovering SSRF chains enabling metadata access, exposed storage buckets containing customer data, and IAM privilege escalation paths in high-throughput infrastructure",
            "Achieved full CIS Benchmark compliance by reviewing and hardening Windows and Linux server configurations, firewall rulesets, networking equipment, and EDR deployments across enterprise endpoints",
            "Executed a red team assessment of a large-scale Active Directory environment, escalating from a low-privileged user to Enterprise Admin through Kerberoasting, ADCS abuse, and ACL misconfigurations, then delivered hardening recommendations",
            "Built an internal Python tool for extracting JWT tokens and testing for algorithm confusion, signature stripping, and key injection attacks across API endpoints, used to identify token tampering flaws in multiple banking applications",
            "Embedded security controls into CI/CD pipelines for client applications by integrating SAST, dependency scanning, and container scanning to block critical vulnerabilities before production deployment",
            "Performed threat modeling using STRIDE and DREAD methodologies for financial applications, collaborating with engineering teams to implement secure-by-design architectures across high-transaction systems",
        ],
        tools: [
            "Burp Suite",
            "OWASP ZAP",
            "Nessus",
            "MobSF",
            "Frida",
            "Python",
            "AWS",
            "GCP",
            "Microsoft Azure",
            "Active Directory",
            "BloodHound",
            "SonarQube",
            "Snyk",
            "Trivy",
            "Docker",
            "Jenkins",
            "STRIDE/DREAD",
        ],
    },
    {
        id: "umd-pentest",
        initial: "U",
        role: "Teaching Assistant, Penetration Testing (ENPM634)",
        company: "University of Maryland",
        dateRange: "Jan 2026 – Present",
        description:
            "Supporting the graduate-level penetration testing coursework at the University of Maryland by assisting students with hands-on labs and technical concepts, while designing and building CTF challenges and practical lab environments across offensive security domains.",
        category: "academic",
        logo: "/logos/UMD.png",
        expandedDescription:
            "Supporting the delivery of a graduate-level penetration testing course, helping students bridge the gap between theoretical knowledge and practical offensive security skills.",
        highlights: [
            "Guiding students through hands-on labs covering network exploitation, web application testing, and Active Directory attacks",
            "Providing technical mentorship on offensive tooling, methodology, and professional report writing",
            "Helping develop and refine lab environments that simulate real-world enterprise infrastructure",
            "Designed and deployed a full CTF competition for the class, authoring challenges spanning infrastructure exploitation, cloud security, and AI/ML attack vectors",
            "Developed hands-on practical assignments for in-class use, covering topics including firewall evasion and network defense bypass techniques",
        ],
        tools: [
            "Kali Linux",
            "Metasploit",
            "Burp Suite",
            "Nmap",
            "BloodHound",
            "Active Directory",
            "Wireshark",
        ],
    },
    {
        id: "umd-cloud",
        initial: "U",
        role: "Teaching Assistant, Cloud Security (ENPM665)",
        company: "University of Maryland",
        dateRange: "Jan 2025 – Jan 2026",
        description:
            "Supported graduate-level cloud security coursework at the University of Maryland by developing hands-on labs and delivering lectures across AWS, GCP, and Azure, while curating practical assignments on cloud penetration testing, compliance benchmarking, and incident response.",
        category: "academic",
        logo: "/logos/UMD.png",
        expandedDescription:
            "Developed and administered multiple hands-on practical assignments including AWS configuration reviews, multi-cloud labs spanning AWS and GCP, CloudTrail log analysis, and Microsoft Azure security exercises.",
        highlights: [
            "Led a full instructor-led session on AWS exploitation, delivering lectures and guiding students through hands-on exercises using CloudGoat and offensive tooling such as PACU",
            "Led hands-on lab sessions covering cloud misconfigurations, IAM exploitation, and serverless attack vectors",
            "Supported coursework spanning AWS, GCP, and Azure security, covering identity and access management through to network security controls",
            "Helped students understand real-world cloud breach scenarios and defensive architectures",
        ],
        tools: [
            "AWS",
            "GCP",
            "Azure",
            "Terraform",
            "CloudFormation",
            "IAM",
            "ScoutSuite",
            "Prowler",
        ],
    },
];
