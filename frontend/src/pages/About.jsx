import AboutHero from "../components/about/AboutHero";
import OurStory from "../components/about/OurStory";
import MissionVision from "../components/about/MissionVision";
import ScrollStats from "../components/about/ScrollStats";
import TeamSection from "../components/about/TeamSection";
import AboutCta from "../components/about/AboutCta";

function About() {
  return (
    <div>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <ScrollStats />
      <TeamSection />
      <AboutCta />
    </div>
  );
}

export default About;
