import AboutHero from "@/components/AboutComponents/AboutHero/AboutHero";
import VisionMission from "@/components/AboutComponents/VisionMission/VisionMission";
import Leadership from "@/components/AboutComponents/Leadership/Leadership";
import Timeline from "@/components/AboutComponents/Timeline/Timeline";
import DetailedAboutNarrative from "@/components/AboutComponents/DetailedAboutNarrative/DetailedAboutNarrative";
import Stats from "@/components/Stats/Stats";

export const metadata = {
  title: "About Us | Abbott Law College Mansehra",
  description: "Learn about the 30-year legacy, institutional philosophy, academic environment, and leadership of Abbott Law College Mansehra. Accredited by PBC and affiliated with Hazara University.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero title="About Us" />
      <DetailedAboutNarrative />
      <VisionMission />
      <Leadership />
      <Stats />
      <Timeline />
    </>
  );
}
