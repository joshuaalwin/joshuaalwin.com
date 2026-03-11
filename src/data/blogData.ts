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
            "How learning cloud architecture changed the way I approach cloud security.",
        url: "https://medium.com/@t3rminux/from-breaking-in-to-building-up-passing-the-aws-saa-c7f4b5ad3d7d",
        thumbnail: "/blog/aws-saa.png",
        date: "Feb 2026",
        tags: ["aws", "cloud-security", "certification"],
    },
    {
        id: "oswp",
        title: "Gliding Through OSWP: The Calm After the Storm",
        description:
            "Learn, have fun, hack wireless. All three APs down in under 120 minutes.",
        url: "https://medium.com/@t3rminux/gliding-through-oswp-the-calm-after-the-storm-8d58117f66c2",
        thumbnail: "/blog/oswp.png",
        date: "Nov 2025",
        tags: ["offensive-security", "wireless", "certification"],
    },
    {
        id: "oscp",
        title: "Conquering the OSCP+: A Guide to the Mental Marathon",
        description:
            "You don't fail because you can't hack — you fail because you break. A guide to the 24-hour exam.",
        url: "https://medium.com/@t3rminux/conquering-the-oscp-a-guide-to-the-mental-marathon-a9ae235a523f",
        thumbnail: "/blog/oscp.png",
        date: "Oct 2025",
        tags: ["oscp", "penetration-testing", "red-teaming"],
    },
    {
        id: "ceh",
        title: "CEH Practical Review: A Beginner Level Cybersecurity Cert?",
        description:
            "Six hours, 20 scenarios, 19/20. An honest take on what the CEH Practical actually tests.",
        url: "https://medium.com/@t3rminux/ceh-practical-review-an-easy-beginner-level-cybersecurity-cert-a0ddd4ecf08b",
        thumbnail: "/blog/ceh.png",
        date: "Apr 2022",
        tags: ["ceh", "ethical-hacking", "certification"],
    },
    {
        id: "ejpt",
        title: "eJPT Review: My First Ever Pentesting Certification",
        description:
            "Where the offensive security journey started. 72-hour exam, routing rabbit holes, and a 1:20 AM pass.",
        url: "https://medium.com/@t3rminux/ejpt-review-my-first-ever-pentesting-certification-7d592b6d1f29",
        thumbnail: "/blog/ejpt.png",
        date: "Nov 2021",
        tags: ["ejpt", "pentesting", "beginner"],
    },
];
