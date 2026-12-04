import PageHero from "@/components/Common/PageHero/PageHero";
import ContactInfo from "@/components/ContactComponents/ContactInfo/ContactInfo";
import ContactForm from "@/components/ContactComponents/ContactForm/ContactForm";
import ContactFaq from "@/components/ContactComponents/ContactFaq/ContactFaq";
import MapSection from "@/components/ContactComponents/MapSection/MapSection";

export const metadata = {
  title: "Contact Us & Campus Visits | Abbott Law College Mansehra",
  description: "Get in touch with Abbott Law College Mansehra at Dhangri Chowk. Campus visit hours, phone lines, admissions email, and frequently asked questions.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Us" image="/images/about-hero-v3.png" />
      <ContactInfo />
      <ContactForm />
      <ContactFaq />
      <MapSection />
    </>
  );
}
