import HeroSection from "@/components/HeroSection";
import Section from "@/components/Section";
import AboutSection from "@/components/AboutSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import ProjectsSection from "@/components/ProjectsSection";
import BlogSection from "@/components/BlogSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
    return (
        <>
            <HeroSection />

            {/* About */}
            <Section id="about" delay={0} fullPage>
                <h2 className="section-heading">About</h2>
                <AboutSection />
            </Section>

            {/* Experience */}
            <Section id="experience" delay={0.05} fullPage>
                <h2 className="section-heading">Experience</h2>
                <ExperienceTimeline />
            </Section>

            {/* Projects */}
            <Section id="projects" delay={0.08} fullPage>
                <h2 className="section-heading">Projects</h2>
                <ProjectsSection />
            </Section>

            {/* Certifications */}
            <Section id="certifications" delay={0.1} fullPage>
                <h2 className="section-heading">Certifications</h2>
                <CertificationsSection />
            </Section>

            {/* Blog */}
            <Section id="blog" delay={0.15} fullPage>
                <h2 className="section-heading">Blog</h2>
                <BlogSection />
            </Section>

            {/* Contact */}
            <Section id="contact" delay={0.2} fullPage>
                <h2 className="section-heading">Contact</h2>
                <ContactSection />
            </Section>
        </>
    );
}

