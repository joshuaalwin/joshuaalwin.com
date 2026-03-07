export interface Certification {
    id: string;
    name: string;
    issuer: string;
    issued: string;
    expires?: string;
    expired?: boolean;
    credentialId?: string;
    credentialUrl?: string;
    skills?: string[];
    badge?: string;
    certificateImage?: string;
    description?: string;
}

export const certifications: Certification[] = [
    // ——— Front row: flagship certs ———
    {
        id: "oscp-plus",
        name: "OffSec Certified Professional+ (OSCP+)",
        issuer: "OffSec",
        issued: "Oct 2025",
        expires: "Oct 2028",
        credentialId: "162839057",
        credentialUrl:
            "https://credentials.offsec.com/042ee072-38c5-4517-9d7f-fe87f5675019",
        badge: "/certs/oscp-plus.png",
        certificateImage: "/certs/oscp-plus-cert.png",
        description:
            "Industry-leading penetration testing certification requiring a 23-hour and 45-minute hands-on exam. Demonstrates mastery in exploiting Active Directory environments, web applications, and network infrastructure with full documentation of attack chains.",
        skills: [
            "Penetration Testing",
            "Active Directory Security",
            "Web Application Security",
            "Vulnerability Assessment",
            "Privilege Escalation",
            "Network Exploitation",
            "Report Writing",
        ],
    },
    {
        id: "oswp",
        name: "OffSec Wireless Professional (OSWP)",
        issuer: "OffSec",
        issued: "Nov 2025",
        credentialId: "166407993",
        credentialUrl:
            "https://credentials.offsec.com/150b58e4-7be2-4157-b7e1-8b62b65be21d",
        badge: "/certs/oswp.png",
        certificateImage: "/certs/oswp-cert.png",
        description:
            "Specialized wireless security certification from OffSec covering 802.11 network attacks. The hands-on exam requires identifying, analyzing, and exploiting wireless network vulnerabilities in a controlled lab environment.",
        skills: [
            "Wireless Security",
            "WPA/WPA2 Attacks",
            "Network Penetration Testing",
            "802.11 Protocol Analysis",
            "Wireless Packet Capture",
            "Rogue Access Point Attacks",
        ],
    },
    {
        id: "crtp",
        name: "Certified Red Team Professional (CRTP)",
        issuer: "Altered Security",
        issued: "Nov 2023",
        expires: "Nov 2026",
        credentialId: "ADLID7919",
        credentialUrl:
            "https://www.credential.net/d6b35a41-4cb0-4349-baa2-24f559971c89#gs.1ioqk1",
        badge: "/certs/CRTP-logo.png",
        certificateImage: "/certs/crtp-cert.png",
        description:
            "Red team certification focused on Windows Active Directory attacks. The 24-hour hands-on exam requires compromising a fully patched multi-forest AD environment using enumeration, exploitation, lateral movement, and persistence techniques.",
        skills: [
            "Red Teaming",
            "Windows & Kerberos Exploitation",
            "Active Directory Security",
            "Lateral Movement",
            "Domain Privilege Escalation",
            "PowerShell Offensive Tooling",
            "Persistence Techniques",
        ],
    },
    {
        id: "aws-saa",
        name: "AWS Certified Solutions Architect – Associate",
        issuer: "Amazon Web Services (AWS)",
        issued: "Feb 2026",
        expires: "Feb 2029",
        credentialUrl:
            "https://www.credly.com/badges/aabdada0-1e70-4a47-8bdd-60bfb43b10c7/linked_in_profile",
        badge: "/certs/aws-saa.png",
        certificateImage: "/certs/aws-saa.png",
        description:
            "Validates expertise in designing distributed systems and architectures on AWS. Covers compute, storage, networking, databases, security, and cost optimization across multi-tier cloud deployments.",
        skills: [
            "AWS Architecture",
            "Cloud Security",
            "High Availability & Scalability",
            "VPC & Networking",
            "IAM & Access Control",
            "S3, EC2 & Lambda",
            "Cost Optimization",
        ],
    },

    // ——— Remaining certs ———
    {
        id: "oscp",
        name: "OffSec Certified Professional (OSCP)",
        issuer: "OffSec",
        issued: "Oct 2025",
        credentialId: "162839186",
        credentialUrl:
            "https://credentials.offsec.com/ff8b8dd9-e08d-4343-969f-4f6cd00af64c",
        badge: "/certs/oscp.png",
        certificateImage: "/certs/oscp-cert.png",
        description:
            "The foundational OffSec penetration testing certification. The 23-hour and 45-minute proctored exam tests the ability to identify vulnerabilities and execute organized attacks against various target systems in an isolated network.",
        skills: [
            "Penetration Testing",
            "Vulnerability Assessment",
            "Active Directory Security",
            "Application Security",
            "Windows & Linux Exploitation",
            "Buffer Overflow Attacks",
            "Tunneling & Port Forwarding",
        ],
    },
    {
        id: "ceh-practical",
        name: "Certified Ethical Hacker (CEH) Practical",
        issuer: "EC-Council",
        issued: "Apr 2022",
        expires: "Apr 2025",
        expired: true,
        credentialId: "ECC4510792368",
        credentialUrl:
            "https://aspen.eccouncil.org/VerifyBadge?type=certification&a=hRPi9SuByK9+TDmY9hxyc2f87lUk18ZOfNCeIBfQsOI=",
        badge: "/certs/CEH-practical-logo.png",
        certificateImage: "/certs/ceh-practical-cert.png",
        description:
            "Hands-on ethical hacking exam from EC-Council requiring live exploitation of vulnerable systems within a 6-hour time limit. Tests practical skills in vulnerability analysis, system hacking, web app attacks, and cryptography.",
        skills: [
            "Vulnerability Assessment & Pentesting",
            "Web Application Security",
            "Cryptography",
            "Packet Analysis",
            "System Hacking",
            "Network Scanning",
            "Social Engineering",
        ],
    },
    {
        id: "ejpt",
        name: "eLearnSecurity Junior Penetration Tester (eJPT)",
        issuer: "INE Security",
        issued: "Nov 2021",
        credentialId: "7340404",
        credentialUrl:
            "https://verified.elearnsecurity.com/certificates/1338cf41-582f-4d5d-ae0d-582673a302c8",
        badge: "/certs/ejpt.png",
        certificateImage: "/certs/ejpt-cert.png",
        description:
            "Entry-level penetration testing certification from INE Security validating practical skills in network and web application security. The hands-on exam requires real-world exploitation of vulnerable hosts and services.",
        skills: [
            "Penetration Testing",
            "Web Application Pentesting",
            "Security Assessments",
            "Network Enumeration",
            "Information Gathering",
            "Exploitation Techniques",
        ],
    },
    {
        id: "cmpen-ios",
        name: "Certified Mobile Pentester (CMPen) – iOS",
        issuer: "The SecOps Group",
        issued: "Jun 2024",
        credentialId: "8813683",
        credentialUrl:
            "https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXRdz0pR+Y3DE3wuOxie8Ou+e9ChOD+Lq95MdlwPVhbFlZyeqp9ZP7l0tGbovdjbzvKhnjM4MBDndqI6wz1HxQcc=",
        badge: "/certs/CMPEN-ios.png",
        certificateImage: "/certs/secops-ios-cert.png",
        description:
            "Specialized mobile security certification focused on iOS application penetration testing. Covers static and dynamic analysis, runtime manipulation, data storage security, and network traffic interception on iOS platforms.",
        skills: [
            "Mobile Security",
            "iOS Application Security",
            "Network Traffic Analysis",
            "Reverse Engineering",
            "Runtime Manipulation",
            "Data Storage Analysis",
            "SSL Pinning Bypass",
        ],
    },
    {
        id: "cap",
        name: "Certified AppSec Practitioner (CAP)",
        issuer: "The SecOps Group",
        issued: "Feb 2024",
        credentialId: "8412950",
        credentialUrl:
            "https://candidate.speedexam.net/certificate.aspx?SSTATE=am4131EniU8ntjp4bO5mXZpzV2KWpzxzjrgHDiwDv08qjQ5b0/2CodmejED3qmvehQZszfm6b6U68UPZ/JI8/7wZkXFYV4bddJCG5iEL0ic=",
        badge: "/certs/CAP-secops.png",
        certificateImage: "/certs/secops-appsec-cert.png",
        description:
            "Application security certification validating practical knowledge of web application vulnerabilities, secure coding practices, and security testing methodologies based on the OWASP framework.",
        skills: [
            "Application Security",
            "OWASP Top 10",
            "Web Application Security",
            "Secure Code Review",
            "Input Validation",
            "Authentication & Session Management",
        ],
    },
    {
        id: "sc-900",
        name: "Microsoft Certified: Security, Compliance, and Identity Fundamentals",
        issuer: "Microsoft",
        issued: "Oct 2022",
        credentialUrl:
            "https://www.credly.com/badges/fc471cde-5e66-4b81-a890-6f17470daddf/public_url",
        badge: "/certs/sc-900.png",
        certificateImage: "/certs/Microsoft-Sc900-cert.png",
        description:
            "Foundational Microsoft certification covering security, compliance, and identity concepts across Microsoft cloud services. Validates understanding of Azure AD, Microsoft 365 Defender, and compliance management solutions.",
        skills: [
            "Microsoft 365 Security",
            "Microsoft Azure",
            "IAM Solutions",
            "Compliance & Governance",
            "Azure Active Directory",
            "Microsoft Defender",
            "Data Loss Prevention",
        ],
    },
    {
        id: "az-900",
        name: "Microsoft Certified: Azure Fundamentals",
        issuer: "Microsoft",
        issued: "Aug 2021",
        credentialUrl:
            "https://www.credly.com/badges/977436c7-0b92-4cb7-aadd-b6a7cb8b3634?source=linked_in_profile",
        badge: "/certs/az-900.png",
        certificateImage: "/certs/Microsoft-az-fundamentals-cert.png",
        description:
            "Foundational Azure certification demonstrating knowledge of cloud concepts, core Azure services, security, privacy, pricing, and support. Serves as the entry point for the Microsoft Azure certification path.",
        skills: [
            "Azure Architecture & Services",
            "Cloud Computing",
            "Cloud Security",
            "Azure Management & Governance",
            "Azure Networking",
            "Azure Storage",
            "Cost Management",
        ],
    },
];
