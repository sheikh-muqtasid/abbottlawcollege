import PageHero from "@/components/Common/PageHero/PageHero";
import AdmissionProcess from "@/components/AdmissionComponents/Process/AdmissionProcess";
import EligibilityCriteria from "@/components/AdmissionComponents/Eligibility/EligibilityCriteria";
import FeeAndDates from "@/components/AdmissionComponents/FeeAndDates/FeeAndDates";
import LATCalendarDisplay from "@/components/AdmissionComponents/LATCalendar/LATCalendarDisplay";
import DocumentChecklist from "@/components/AdmissionComponents/Documents/DocumentChecklist";
import AdmissionsFaq from "@/components/AdmissionComponents/AdmissionsFaq/AdmissionsFaq";
import Stats from "@/components/Stats/Stats";

export const metadata = {
  title: "Admissions 2026-27 | Abbott Law College Mansehra",
  description: "Official admissions schedule, fee structure, eligibility criteria, LAT requirements, and comprehensive FAQs for the 5-Year LLB at Abbott Law College Mansehra.",
};

export default function AdmissionsPage() {
  return (
    <>
      <PageHero title="Admissions & Enrollment" image="/images/about-hero-v3.png" />
      <AdmissionProcess />
      <EligibilityCriteria />
      <FeeAndDates />
      <LATCalendarDisplay />
      <DocumentChecklist />
      <AdmissionsFaq />
      <Stats />
    </>
  );
}
