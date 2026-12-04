import AdmissionForm from "@/components/AdmissionForm/AdmissionForm";
import AboutHero from "@/components/AboutComponents/AboutHero/AboutHero";

export const metadata = {
  title: "Apply Online | Abbott Law College Mansehra",
  description: "Start your application for admission to Abbott Law College Mansehra. Complete the online form to begin your legal career.",
};

export default function ApplyPage() {
  return (
    <>
      <AboutHero title="Apply Online" />
      <div style={{ backgroundColor: '#f3f4f6', paddingBottom: '60px' }}>
        <AdmissionForm />
      </div>
    </>
  );
}
