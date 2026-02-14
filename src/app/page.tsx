import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";
import AboutSection from "@/components/AboutSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";

const placeholderSections = [
    { id: "certifications", title: "Certifications" },
    { id: "blog", title: "Blog" },
    { id: "contact", title: "Contact" },
];

export default function Home() {
    return (
        <>
            <HeroSection />

            <div className="max-w-3xl mx-auto px-6">

                {/* About */}
                <Section id="about" delay={0}>
                    <h2 className="section-heading">About</h2>
                    <AboutSection />
                </Section>

                <hr className="border-border-color" />

                {/* Experience */}
                <Section id="experience" delay={0.05}>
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
        </>
    );
}
