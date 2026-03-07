export interface BlogPost {
    id: string;
    title: string;
    description: string;
    url: string;
    thumbnail: string;
    date: string;
    tags: string[];
}

export const blogPosts: BlogPost[] = [
    {
        id: "aws-saa",
        title: "From Breaking In to Building Up: Passing the AWS SAA",
        description:
            "Understanding architecture makes you better at security. How sitting for the AWS Solutions Architect Associate changed the way I approach cloud security work.",
        url: "https://medium.com/@t3rminux/from-breaking-in-to-building-up-passing-the-aws-saa-c7f4b5ad3d7d",
        thumbnail: "/blog/aws-saa.png",
        date: "Feb 2026",
        tags: ["aws", "cloud-security", "certification"],
    },
    {
        id: "oswp",
        title: "Gliding Through OSWP: The Calm After the Storm",
        description:
            "The goals for this cert are simple: learn, have fun, and enjoy the hacking process. All three APs compromised in under 120 minutes.",
        url: "https://medium.com/@t3rminux/gliding-through-oswp-the-calm-after-the-storm-8d58117f66c2",
        thumbnail: "/blog/oswp.png",
        date: "Nov 2025",
        tags: ["offensive-security", "wireless", "certification"],
    },
    {
        id: "oscp",
        title: "Conquering the OSCP+: A Guide to the Mental Marathon",
        description:
            "Most people don't fail the OSCP+ because they can't hack. They fail because they break. A practical guide to discipline, methodology, and the 24-hour exam.",
        url: "https://medium.com/@t3rminux/conquering-the-oscp-a-guide-to-the-mental-marathon-a9ae235a523f",
        thumbnail: "/blog/oscp.png",
        date: "Oct 2025",
        tags: ["oscp", "penetration-testing", "red-teaming"],
    },
    {
        id: "ceh",
        title: "CEH Practical Review: A Beginner Level Cybersecurity Cert?",
        description:
            "An honest review of the CEH Practical: six hours, 20 scenario-based questions, and a score of 19/20. What it covers and who it's really for.",
        url: "https://medium.com/@t3rminux/ceh-practical-review-an-easy-beginner-level-cybersecurity-cert-a0ddd4ecf08b",
        thumbnail: "/blog/ceh.png",
        date: "Apr 2022",
        tags: ["ceh", "ethical-hacking", "certification"],
    },
    {
        id: "ejpt",
        title: "eJPT Review: My First Ever Pentesting Certification",
        description:
            "The start of the offensive security journey. A 72-hour practical exam, routing rabbit holes, and a 19/20 pass at 1:20 AM.",
        url: "https://medium.com/@t3rminux/ejpt-review-my-first-ever-pentesting-certification-7d592b6d1f29",
        thumbnail: "/blog/ejpt.png",
        date: "Nov 2021",
        tags: ["ejpt", "pentesting", "beginner"],
    },
];
