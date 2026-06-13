import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover grayscale brightness-[0.35]"
              alt="Manhattan skyline at twilight, representing quiet power and established authority"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBguO9nTxzd0BPP8M9ijxVUVzIgnKoExa-7QjjNP8clAerlY9VwqKq-JTd_uXSuD7r5jZ0r6dJz7fVPiYeixEfoCpI68qVSnJACvG9xACC-kfwNO2wENCRpu0ln8LbOpvT50_iER5j0xoSySVu57-XnXVFpQSZYkxQJNQicIl5fBHzXitOHppMwaKtththLJENqPv9HbcvSv0sDEJlFNPSI8uvZf7esvjvnOBFriiNj68PV68uPimim4UIgqUxqbulu9fWxQiB_dX67"
            />
          </div>
          <div className="relative z-10 w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="max-w-2xl">
              <h1 className="font-display-lg text-display-lg text-on-primary mb-8 leading-tight">
                Sophisticated Counsel.<br />Unwavering Integrity.
              </h1>
              <p className="font-body-lg text-body-lg text-on-primary/80 mb-10 max-w-lg">
                Navigating complex legal landscapes with the intellectual rigor and strategic depth that defines New York’s premier legal representation.
              </p>
              <div className="flex flex-col sm:flex-row gap-6">
                <Link href="/contact">
                  <button className="w-full sm:w-auto bg-primary text-on-primary px-8 py-4 font-label-lg text-label-lg uppercase tracking-widest hover:bg-secondary transition-colors cursor-pointer">
                    Contact Our Partners
                  </button>
                </Link>
                <Link
                  href="#about"
                  className="inline-flex items-center justify-center sm:justify-start text-on-primary font-label-lg text-label-lg prestige-link uppercase tracking-widest hover:text-secondary-fixed transition-colors"
                >
                  Explore the Heritage
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <span className="material-symbols-outlined text-on-primary text-3xl">expand_more</span>
          </div>
        </section>

        {/* About Section */}
        <section className="py-section-padding bg-surface" id="about">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
              <div className="md:col-span-7">
                <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] block mb-6">Our Heritage</span>
                <h2 className="font-headline-lg text-headline-lg mb-8 leading-tight">Founded on the bedrock of excellence in the heart of New York City.</h2>
                <div className="space-y-6 font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                  <p>For over seven decades, Vanguard &amp; Co. LLP has stood as a bastion of legal intellectualism. Established in 1952, our roots are deeply intertwined with the architectural and financial evolution of Manhattan.</p>
                  <p>We approach every case with a dual focus: honoring the rich precedents of our past while pioneering the innovative strategies required for a globalized future. Our attorneys are not just practitioners; they are legal architects.</p>
                </div>
                <div className="mt-12 flex gap-12">
                  <div>
                    <div className="font-headline-md text-headline-md text-primary font-bold">70+</div>
                    <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Years of Practice</div>
                  </div>
                  <div>
                    <div className="font-headline-md text-headline-md text-primary font-bold">120</div>
                    <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest">Global Partners</div>
                  </div>
                </div>
              </div>
              <div className="md:col-span-5 relative mt-12 md:mt-0">
                <div className="aspect-[4/5] bg-surface-container overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale"
                    alt="Manhattan law office interior"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDhg7Gvbglu_nNpXnc57RzZcVosm9Q7Rt8311-FG1d7t5cvvBzMEntmxp6XDM4DnxPpUFes4HE7Buex0XJ23uLio-fMFz-V8g80ZZJp3eEKHo7tpGsIJWb1595OCjHefEPbouL3iHN3fvTN0UIJ2vUMFHdutyJeH41YLj5y5TA6qoRiThSU_UcJtc2adT46mlpS3mHf7rXiQaxiaPUEmvygNU6qBQANZaV1oO5_u7m_9gq4iPyk0O-6YZqrmBNaXFRT-qFmZWPIo69U"
                  />
                </div>
                <div className="absolute -bottom-8 -left-8 bg-primary p-8 hidden lg:block border border-outline-variant/30">
                  <span className="material-symbols-outlined text-secondary-fixed text-4xl mb-4">account_balance</span>
                  <p className="font-label-lg text-label-lg text-on-primary">Est. 1952<br />Wall Street, NYC</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Practice Areas Bento Grid */}
        <section className="py-section-padding bg-surface-container-low">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="text-center mb-16">
              <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] block mb-4">Our Expertise</span>
              <h2 className="font-headline-lg text-headline-lg">Focused on the Critical Interests of Our Clients</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-6">
              {/* Large Card 1 */}
              <div className="md:col-span-2 md:row-span-2 group relative overflow-hidden bg-white border border-outline-variant hover:border-secondary transition-all duration-500 shadow-sm p-12 flex flex-col justify-between min-h-[350px] md:min-h-[600px]">
                <div className="relative z-10">
                  <span className="material-symbols-outlined text-4xl text-secondary mb-8">corporate_fare</span>
                  <h3 className="font-headline-md text-headline-md mb-4">Corporate &amp; Securities</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-xs">Complex M&amp;A, venture capital, and public offerings for Fortune 500 entities.</p>
                </div>
                <Link
                  href="/practice-areas"
                  className="relative z-10 font-label-lg text-label-lg text-primary prestige-link uppercase tracking-widest mt-8"
                >
                  Explore Practice
                </Link>
                <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                  <span className="material-symbols-outlined text-[200px]">business</span>
                </div>
              </div>

              {/* Small Card 1 */}
              <div className="md:col-span-2 group relative overflow-hidden bg-white border border-outline-variant hover:border-secondary transition-all duration-500 shadow-sm p-8 flex items-center justify-between min-h-[220px]">
                <div className="flex-1">
                  <span className="material-symbols-outlined text-3xl text-secondary mb-4">gavel</span>
                  <h3 className="font-headline-sm text-headline-sm mb-2">High-Stakes Litigation</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">Defense and appellate litigation in federal and state courts.</p>
                </div>
                <div className="w-32 h-32 overflow-hidden ml-6 hidden sm:block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-110"
                    alt="Traditional wooden gavel"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZ9wT8p-PfKXXSSleYlwRJ4hvZN-Cbqcin4LYnC0sjCwx6iHG2_4a3icFykAhcBU9YoBCuR9wQMHZZ_-pb3-hYKqD_1e476dQ8vHP0_bsxwYmZcnvOmoFXtRyM4_ukrr7BXKjN4vXY-27LIZATrBu_s99wraFUR_tz9z7XygwnwcC7NUoyM8TdUigpeFBG2eS_cZ3TazQSJWpJQkXnRnDGvBs9raTNnh4UZgPLbtAI3y8f_j_k5lnhYoy0v6ZnWiuINeCR3TaBEsuN"
                  />
                </div>
              </div>

              {/* Small Card 2 */}
              <div className="group relative overflow-hidden bg-white border border-outline-variant hover:border-secondary transition-all duration-500 shadow-sm p-8 flex flex-col justify-between min-h-[220px]">
                <div>
                  <span className="material-symbols-outlined text-3xl text-secondary mb-4">domain</span>
                  <h3 className="font-headline-sm text-headline-sm mb-2">Real Estate</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Navigating NYC&apos;s intricate sky-high landscape.</p>
                </div>
                <Link href="/practice-areas" className="font-label-lg text-label-lg text-primary prestige-link uppercase tracking-widest mt-4">
                  Details
                </Link>
              </div>

              {/* Small Card 3 */}
              <div className="group relative overflow-hidden bg-white border border-outline-variant hover:border-secondary transition-all duration-500 shadow-sm p-8 flex flex-col justify-between min-h-[220px]">
                <div>
                  <span className="material-symbols-outlined text-3xl text-secondary mb-4">shield_person</span>
                  <h3 className="font-headline-sm text-headline-sm mb-2">Private Wealth</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant">Protecting legacies across generations.</p>
                </div>
                <Link href="/practice-areas" className="font-label-lg text-label-lg text-primary prestige-link uppercase tracking-widest mt-4">
                  Details
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Insights */}
        <section className="py-section-padding bg-surface-container-lowest" id="insights">
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div className="max-w-xl">
                <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] block mb-4">Intellectual Capital</span>
                <h2 className="font-headline-lg text-headline-lg">Latest Insights &amp; Market Perspectives</h2>
              </div>
              <Link
                href="/#insights"
                className="font-label-lg text-label-lg text-primary prestige-link uppercase tracking-widest mb-2"
              >
                All Insights
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
              {/* Article 1 */}
              <article className="group cursor-pointer">
                <div className="aspect-[16/9] overflow-hidden mb-6 bg-surface-container">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                    alt="Manhattan skyscrapers"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCZL04NRPwgpm5MBVlWJtWozMDqsAzBXpITPgueFot2NpIPvaUISfVCoaLA7TFfU8OhBE-9k_Bl8sXetJCXRVwcGg_AIqI4dszfSv1Q7ht-uZBXC8xy4jfLOzEhmiOsGTCsuneyaN03MWLYiyAdYgmWGt1EcLwdgfo9-zdXTfJDSkFvSLjuOP5mtBc3j7Avuxlg04d8YmRUczVUl0x_nVlulkmy3iIVrtD-hT0Z9NBaQyc9C2mYr_NCeoVMdeOKuGSsKZb8UPOekdSB"
                  />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">Market Analysis</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span className="font-label-md text-label-md text-on-surface-variant">October 14, 2026</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4 group-hover:text-secondary transition-colors">The Evolution of Private Equity in Post-Pandemic New York</h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">How regulatory shifts are redefining the landscape for institutional investors and family offices alike.</p>
              </article>

              {/* Article 2 */}
              <article className="group cursor-pointer">
                <div className="aspect-[16/9] overflow-hidden mb-6 bg-surface-container">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                    alt="Stack of legal documents tied with ribbon"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv_RAIpC53_WGqN_Q8Lh6A_MjxInMNPA51s3Vb13GjRdVBuIRQknyuKuLQxEW2RpZJXX9pi_PCOWAuVtK_qUzAIAu8_mfdBBK8oucWv72x4mCDN0wL7h19gDWqcDkav6xjymbPEHNVaRiHSQjs1KtIDpOGOXBmVP02dQ1VfMQjWrpEag1XZN0m2oKivvLe8ur-ZfV6BhxG216He9Z_P2v-OKO538-AURa-21356XngawxkThnJLZm3YpuxSjlbLew3OiXCwfHuFOpy"
                  />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">Legislative Update</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span className="font-label-md text-label-md text-on-surface-variant">September 28, 2026</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4 group-hover:text-secondary transition-colors">New Compliance Standards for Multinational Tech Entities</h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">A deep dive into the cross-border implications of recently proposed data sovereignty laws.</p>
              </article>

              {/* Article 3 */}
              <article className="group cursor-pointer">
                <div className="aspect-[16/9] overflow-hidden mb-6 bg-surface-container">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
                    alt="Serous executives in boardroom discussion"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNR-fdO49O5kGjxQZLjOVWGBwn-ofx8yj4IkLReBP4ythgJQC2x1y2SBFRyCJjSGp-1Vi4rfEpy-SG_Q13uWlSGv_1cO_3mQapetmtXQfKAd-z3zA1UU_tKp4iWVPG3K5f0w03-NnhSCRUsIRgz1e8HvH9V78ZlKIVJ8ksSvsaav3XYIssnV9hpm1KCtGrGgJdo7f5i4ep4m-wen0ACP1owrGrMMBnp8PV33VQArWp3CpOXp0EXuWAGdmDVKIUmxN2AbhqXBdDqjJU"
                  />
                </div>
                <div className="flex items-center gap-4 mb-3">
                  <span className="font-label-md text-label-md text-secondary uppercase tracking-widest">Firm News</span>
                  <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                  <span className="font-label-md text-label-md text-on-surface-variant">September 12, 2026</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm mb-4 group-hover:text-secondary transition-colors">Vanguard &amp; Co. LLP Welcomes Four New Global Partners</h3>
                <p className="font-body-md text-body-md text-on-surface-variant line-clamp-2">Strengthening our Corporate and Intellectual Property divisions with world-class talent.</p>
              </article>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-section-padding bg-primary overflow-hidden relative">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary-fixed rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full blur-[100px] translate-y-1/2 -translate-x-1/4"></div>
          </div>
          <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto relative z-10 text-center">
            <h2 className="font-display-lg text-display-lg text-on-primary mb-8 max-w-3xl mx-auto leading-tight">
              Secure Your Legacy with Unrivaled Legal Counsel.
            </h2>
            <p className="font-body-lg text-body-lg text-on-primary/70 mb-12 max-w-xl mx-auto">
              Our partners are ready to discuss your most critical legal challenges with the discretion and depth they deserve.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/contact">
                <button className="w-full sm:w-auto bg-secondary text-on-secondary px-10 py-5 font-label-lg text-label-lg uppercase tracking-[0.2em] hover:bg-on-secondary-container transition-colors cursor-pointer">
                  Request a Private Consultation
                </button>
              </Link>
              <Link href="/contact">
                <button className="w-full sm:w-auto border border-outline text-on-primary px-10 py-5 font-label-lg text-label-lg uppercase tracking-[0.2em] hover:bg-white/5 transition-colors cursor-pointer">
                  Our Office Locations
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
