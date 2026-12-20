import Hero from "../../components/sections/Hero/Hero";
import MarqueeBand from "../../components/sections/MarqueeBand/MarqueeBand";
import AboutPreview from "../../components/sections/AboutPreview/AboutPreview";
import ServicesPanels from "../../components/sections/ServicesPanels/ServicesPanels";
import ProjectsPreview from "../../components/sections/ProjectsPreview/ProjectsPreview";
import SkillsPreview from "../../components/sections/SkillsPreview/SkillsPreview";
import JourneyPreview from "../../components/sections/JourneyPreview/JourneyPreview";
import ContactCTA from "../../components/sections/ContactCTA/ContactCTA";

function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesPanels />
      <ProjectsPreview />
      <MarqueeBand />
      <SkillsPreview />
      <JourneyPreview />
      <ContactCTA />
    </>
  );
}

export default Home;
