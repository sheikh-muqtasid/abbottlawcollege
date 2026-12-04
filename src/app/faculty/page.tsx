import PageHero from "@/components/Common/PageHero/PageHero";
import FacultyGrid from "@/components/FacultyComponents/FacultyGrid/FacultyGrid";
import Stats from "@/components/Stats/Stats";

export const metadata = {
  title: "Our Faculty | Abbott Law College Mansehra",
  description: "Meet our distinguished faculty members, leading legal scholars, and practitioners dedicated to shaping the next generation of lawyers.",
};

export default function FacultyPage() {
  return (
    <>
      <PageHero title="Our Faculty" image="/images/faculty-hero.png" />
      <FacultyGrid />
      <Stats />
    </>
  );
}
