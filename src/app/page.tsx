import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";

const placeholderSections = [
  {
    id: "experience",
    title: "Experience",
    description: "Professional experience and engagements.",
  },
  {
    id: "certifications",
    title: "Certifications",
    description: "Industry certifications and credentials.",
  },
  {
    id: "skills",
    title: "Skills",
    description: "Technical skills and areas of expertise.",
  },
  {
    id: "projects",
    title: "Projects",
    description: "Security research, tools, and open-source contributions.",
  },
  {
    id: "blog",
    title: "Blog",
    description: "Technical writeups, research, and advisories.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* Intro Section */}
      <Section id="about">
        <div className="border-l-2 border-terminal-green/30 pl-6">
          <p className="text-foreground/80 leading-relaxed text-base md:text-lg max-w-2xl">
            Offensive Security Professional with 2+ years of experience
            performing red team engagements and penetration testing across
            application and cloud environments. Currently exploring the
            intersection of AI and offensive security.
          </p>
        </div>
      </Section>

      {/* Divider */}
      <div className="max-w-4xl mx-auto px-6">
        <hr className="border-border-color" />
      </div>

      {/* Placeholder Sections */}
      {placeholderSections.map((section, index) => (
        <Section key={section.id} id={section.id} delay={index * 0.05}>
          <h2 className="section-heading">{section.title}</h2>
          <div className="bg-surface border border-border-color rounded-lg p-8 text-center">
            <p className="text-text-muted font-mono text-sm">
              <span className="text-terminal-green/60">
                {"//"} {section.description}
              </span>
            </p>
            <p className="text-text-muted/50 font-mono text-xs mt-2">
              Coming soon...
            </p>
          </div>
        </Section>
      ))}
    </>
  );
}
