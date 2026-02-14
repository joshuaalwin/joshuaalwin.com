import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";
import ExperienceTimeline from "@/components/ExperienceTimeline";

const placeholderSections = [
    { id: "certifications", title: "Certifications" },
    { id: "blog", title: "Blog" },
    { id: "contact", title: "Contact" },
];

export default function Home() {
    return (
        <div className="max-w-3xl mx-auto px-6">
            <HeroSection />

            {/* Intro Box */}
            <div className="pb-12 md:pb-16">
                <div className="border border-terminal-green/10 bg-surface rounded px-6 py-5">
                    <p className="text-foreground/70 leading-relaxed text-sm">
                        Offensive Security Professional with 2+ years of experience
                        performing red team engagements and penetration testing across
                        application and cloud environments. Currently exploring the
                        intersection of AI and offensive security.
                    </p>
                </div>
            </div>

            {/* Experience */}
            <Section id="experience" delay={0}>
                <h2 className="section-heading">Experience</h2>
                <ExperienceTimeline />
            </Section>

            {/* Remaining Sections */}
            {placeholderSections.map((section, index) => (
                <div key={section.id}>
                    <hr className="border-border-color" />
                    <Section id={section.id} delay={(index + 1) * 0.05}>
                        <h2 className="section-heading">{section.title}</h2>
                        <p className="text-text-muted text-xs">
                            <span className="text-terminal-green/40">{"//"}</span>{" "}
                            Coming soon
                        </p>
                    </Section>
                </div>
            ))}
        </div>
    );
}

