import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function PracticeAreas() {
  const practices = [
    {
      num: "01 / CORPORATE",
      title: "Corporate Law",
      desc: "Comprehensive advisory for domestic and international corporations, covering mergers, acquisitions, and governance frameworks for the global market.",
      icon: "corporate_fare",
    },
    {
      num: "02 / LITIGATION",
      title: "Commercial Litigation",
      desc: "Aggressive and sophisticated representation in high-stakes disputes, protecting client interests across multiple jurisdictions and judicial levels.",
      icon: "gavel",
    },
    {
      num: "03 / REAL ESTATE",
      title: "Real Estate",
      desc: "Full-service transactional support for high-value commercial properties, developments, and sophisticated urban re-zoning initiatives.",
      icon: "domain",
    },
    {
      num: "04 / INTELLECTUAL PROPERTY",
      title: "Intellectual Property",
      desc: "Securing the future of innovation through strategic patenting, trademark protection, and defense against digital infringement.",
      icon: "verified_user",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-24 flex-1">
        {/* Hero Section */}
        <header className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
            <div className="md:col-span-8">
              <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] mb-4 block">Our Expertise</span>
              <h1 className="font-display-lg text-display-lg leading-tight text-primary mb-8">
                Strategic Counsel for the <br className="hidden md:block" /> Modern Enterprise.
              </h1>
            </div>
            <div className="md:col-span-4 pb-2">
              <p className="font-body-lg text-body-lg text-on-surface-variant border-l border-outline-variant pl-8 italic">
                Navigating complex legal landscapes with intellectual rigor and a legacy of excellence.
              </p>
            </div>
          </div>
        </header>

        {/* Bento Grid */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {practices.map((practice) => (
              <div
                key={practice.title}
                className="group relative overflow-hidden bg-white border border-outline-variant p-10 flex flex-col justify-between min-h-[400px] practice-card transition-all duration-500 hover:shadow-2xl"
              >
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                  <span className="material-symbols-outlined text-[120px]">
                    {practice.icon}
                  </span>
                </div>
                <div>
                  <span className="font-label-md text-label-md text-on-surface-variant mb-6 block font-bold tracking-widest">
                    {practice.num}
                  </span>
                  <h2 className="font-headline-lg text-headline-lg text-primary mb-6">
                    {practice.title}
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-sm mb-8 leading-relaxed">
                    {practice.desc}
                  </p>
                </div>
                <Link
                  href="/contact"
                  className="flex items-center gap-4 text-secondary font-label-lg text-label-lg uppercase tracking-widest group-hover:gap-6 transition-all"
                >
                  Explore Expertise
                  <span className="material-symbols-outlined arrow-icon transition-transform">
                    trending_flat
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Banner Section */}
        <section className="mt-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="relative w-full h-[400px] flex items-center justify-center overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="absolute inset-0 w-full h-full object-cover filter grayscale brightness-50"
              alt="Luxury high-rise law firm boardroom"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBAxef5edJDWJLji95kBKyY9IdkWyG0oltK_dMKyra0Rl9ecebOPTFbWk7Ghqkl_NgrgVbYVwpp1QIpIT1k684DPHIeU1Jp-i0itUVVGHb1I93sU2HsA6pUGpT4YTpf7ezdYSscO1o4RZzpRIZZ5RdbgGY08c6SB_22NpqHpqcT3CXGgFrxT_mLdu0R8EKbTHBXx8T3aDtsafcvy3tMsyeTlV43fnlUVduCLi7H2kQa_z66GvLqhbD6n_OpUdZPXqA0SD9DB_NKP1PC"
            />
            <div className="relative z-10 text-center px-6">
              <h2 className="font-headline-lg text-headline-lg text-white mb-8">
                Discuss Your Strategic Requirements
              </h2>
              <Link href="/contact">
                <button className="bg-white text-primary px-10 py-4 font-label-lg text-label-lg uppercase tracking-[0.2em] hover:bg-secondary hover:text-white transition-all duration-300 cursor-pointer">
                  Schedule an Appointment
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
