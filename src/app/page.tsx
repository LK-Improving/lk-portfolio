import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ProjectsSection } from "@/components/projects-section";
import { PlaygroundSection } from "@/components/playground-section";
import { CapabilitiesAndBlogSection } from "@/components/capabilities-blog-section";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <ProjectsSection />
        <PlaygroundSection />
        <CapabilitiesAndBlogSection />
      </main>
      <Footer />
    </div>
  );
}
