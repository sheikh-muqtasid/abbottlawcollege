import PageHero from "@/components/Common/PageHero/PageHero";
import AlumniGrid from "@/components/AlumniComponents/AlumniGrid/AlumniGrid";
import Stats from "@/components/Stats/Stats";

export const metadata = {
  title: "Our Alumni | Abbott Law College Mansehra",
  description: "Connect with our successful graduates who are making a significant impact in the legal profession across Pakistan and beyond.",
};

export default function AlumniPage() {
  return (
    <>

      <PageHero title="Our Alumni" image="/images/academics-hero-v3.png" />
      <section className="section pb-0">
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 30px' }}>
            <span className="tagline">PRIDE OF ABBOTT LAW</span>
            <h2 style={{ fontSize: '2.8rem', color: 'var(--primary)', marginBottom: '20px' }}>Our Distinguished Graduates</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Abbott Law College takes immense pride in its alumni who have gone on to become distinguished judges,
              senior advocates, and legal experts. Our graduates are the living legacy of our commitment to excellence.
            </p>
          </div>
        </div>
      </section>
      <AlumniGrid />
      <Stats />
    </>
  );
}
