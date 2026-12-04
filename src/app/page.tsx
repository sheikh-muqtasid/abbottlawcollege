import Hero from "@/components/Hero/Hero";
import Stats from "@/components/Stats/Stats";
import Programs from "@/components/Programs/Programs";
import News from "@/components/News/News";
import AboutSection from "@/components/AboutSection/AboutSection";
import HomeInstitutional from "@/components/HomeInstitutional/HomeInstitutional";

export const metadata = {
  title: "Abbott Law College Mansehra | Premier Legal Education in Hazara",
  description: "Accredited by the Pakistan Bar Council (PBC) and affiliated with Hazara University. Offering premier 5-Year Bachelor of Laws (LL.B.) education with state-of-the-art moot court and legal research facilities in Mansehra.",
};

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutSection />
      <HomeInstitutional />
      <Programs />
      <News />
    </>
  );
}
