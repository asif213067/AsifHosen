import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { CodingProfiles } from "@/components/sections/coding-profiles";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { Contact } from "@/components/sections/contact";
import { Projects } from "@/components/sections/projects";
// import { DsaOverview } from "@/components/sections/dsa-overview";
import { Education } from "@/components/sections/education";
// import { Certifications } from "@/components/sections/certifications";
import { Articles } from "@/components/sections/articles";


export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <CodingProfiles />
        <About />
        <Experience />
        <Skills />
        <Projects />
        {/* <DsaOverview /> */}
        <Education />
        {/* <Certifications /> */}
        <Articles />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
