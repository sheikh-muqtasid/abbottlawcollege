import PageHero from "@/components/Common/PageHero/PageHero";
import ProgramTabs from "@/components/AcademicsComponents/ProgramTabs/ProgramTabs";
import ProgramsDetailedContent from "@/components/AcademicsComponents/ProgramsDetailedContent/ProgramsDetailedContent";
import Stats from "@/components/Stats/Stats";

export const metadata = {
  title: "Academic Programs & LLB Curriculum | Abbott Law College Mansehra",
  description: "Explore the 5-Year Bachelor of Laws (LL.B.) program at Abbott Law College Mansehra. Accredited by Pakistan Bar Council, affiliated with Hazara University, with moot court training and legal research.",
};

export default function AcademicsPage() {
  return (
    <>
      <PageHero title="Our Academic Programs" image="/images/academics-hero-v3.png" />
      <ProgramTabs />
      <ProgramsDetailedContent />
      <Stats />
    </>
  );
}
