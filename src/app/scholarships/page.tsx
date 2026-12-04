import PageHero from "@/components/Common/PageHero/PageHero";
import ScholarshipsContent from "@/components/ScholarshipsComponents/ScholarshipsContent";
import ScholarshipTerms from "@/components/ScholarshipsComponents/ScholarshipTerms/ScholarshipTerms";

export const metadata = {
  title: "Scholarships & Financial Aid | Abbott Law College Mansehra",
  description: "Explore merit scholarships, need-based assistance, terms and conditions, and semester renewal criteria at Abbott Law College Mansehra.",
};

export default function ScholarshipsPage() {
  return (
    <>
      <PageHero title="Scholarships & Financial Aid" image="/images/academics-hero-v3.png" />
      <ScholarshipsContent />
      <ScholarshipTerms />
    </>
  );
}
