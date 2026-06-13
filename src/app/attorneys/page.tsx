"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useMemo } from "react";
import Link from "next/link";

interface Attorney {
  name: string;
  position: "Managing Partner" | "Senior Partner" | "Partner" | "Senior Associate" | "Associate";
  practiceArea: "Corporate Law" | "Litigation" | "Intellectual Property" | "Real Estate" | "Private Wealth";
  tags: string[];
  image: string;
}

const ATTORNEYS_DATA: Attorney[] = [
  {
    name: "Alexander Vanguard",
    position: "Managing Partner",
    practiceArea: "Corporate Law",
    tags: ["Corporate Mergers", "Private Equity"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuByr9mVP35dURQPWsXtY8PtHq3PpYC7D0M2tffx6ozJuGGiRIPkBDfSwIAdKnAOs9qZM9sh79TyQo5usPUVcY3725XRWiAv6-JB0UAx93JuW8ZeKdMhjFMPgIR7O6FY3L68UcYR66-3xGrNaq3H8-v-swl6J1LQVINDoW6D6TP8aLNqcYe5u21rva1bQI1_rtyYGxivwEs9fwZ7Hkw7XXoadNy7U5npYZt8YPP7xax0-WqowjA2YYaCcIeNcqBniZwxP0Pgh2U4Cdyh",
  },
  {
    name: "Eleanor Sterling",
    position: "Senior Partner",
    practiceArea: "Litigation",
    tags: ["International Arbitration"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCZzbLF9PauFtKEexlpuNb3w8a1i6EQCpxjVYcvlbQFEtn-fF4S5iVKMfefmRVbiiFDGXiVpn6hKnSsdYdEl2Lewyefa-8p1Ws7fz9yKIk7KHMthO6oGKspdeEyZtPNrjhBg9aPMrjg7cNDsNWCRMAZwxrDL8B9meqndKWtQFaoughTn95sebjX0aagtIwuwYD-hwkifCi9HbZHxFbbAZSmRc0qheTK47773EGkewoaDHZG-tg28Eg2tG0PmzoXgXwAno2oiibU528e",
  },
  {
    name: "Julian Thorne",
    position: "Partner",
    practiceArea: "Intellectual Property",
    tags: ["Intellectual Property", "Tech Litigation"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBV-4iYJ9duGKwkIf9F-MSaayl5qZIsAE71U003XyvDw1WYiwIl-ggL36aM2Xr-i73221dUbqwRNcJEJv3wgyXSs5ZvwrGEe2deCn-Hpnc0RxMiTBr7orcKftiGvGWJb2eoaIcBy4EJidA8W0GW79tQTcnDA5G7kc76cOBoTRv1njoDwPfBBOWUWv-aevCB_j-f-_9gCq9TRU-8a9xV0bZUBm-7PQaomqq4nLk2dD_DC4tVDl-c4N6gIkSyyWY_dt1X5wQvWTf_NuTf",
  },
  {
    name: "Clara Montgomery",
    position: "Senior Associate",
    practiceArea: "Private Wealth",
    tags: ["Asset Protection", "Tax Law"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAy5o4qhL2y0P1ECZi3034vNlf0OYEeqzlQvoFwDkTjuGtdS-PJmkRbqmavyvytAl9fDsFBKiloRS6mLGZxuv9evMY_G2Ov6BzsrZadJz-By9OajlSPBLiqFd4xPI-Dl59WgNLCvEBkIG9xfsci8HODIQfmlK3hE2e4XElv0bZPAEeMYB7PMr1qLxbn7TQCuRNWuyj7Zx7StFVogA_b6XpYqnuCdOCvBfko-kDs6BYYpwqxVbMlImPHGIurkVIND2RQ5mwhMFM4UOWF",
  },
  {
    name: "Marcus Holloway",
    position: "Partner",
    practiceArea: "Real Estate",
    tags: ["Real Estate Finance"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBDFeO0lw5gcw20ERI8YMsST9Zn_RGkpxwsXXe1O3-ZpCheGwFxi5pZvsPzEzBsGMl3Z_sCQ5UqW5hhVFCVMcjB17UD_Qi6swbPvMddNMKrHhExAKHZw2D872yMXVJ8qs7opWOzJg69EekbP_5yn_pg2uHGs9wHdbs_cyAIpb4KVYm2VYzWLyrsArRXHXUinG6jvRpmpi9KwHpMO_txGW1HqMrrazLRLtCU5UAfws2q2J5LXfHdPm7jZnsNHdROmO2z-qj9LbG8DzmV",
  },
  {
    name: "Sophia Rossi",
    position: "Associate",
    practiceArea: "Corporate Law",
    tags: ["Employment Law", "Compliance"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCnW8yUrvglw6j-0G5Ze9P6zRQMEO3TPh1vgdS0TTJgDz2HSb39vOR1k3vQjnEluECAzpnIpgsWWEC5fSADsmOco2RrIvu8QTeDi2bEJzZy9qy5RC7EE0tfgGxiJM7NIRay8yUZDDFqHqknAybzFaypsXn87qcSrx0iFPSGMJpZ7m52vuSQCV97bp6xImjQkqb1wLw5djr2NRLs9VDpBe_2q5E7iAQM3lF2nRPjvmGtwNngS-IAwevCCK4XRZClB1kDX3mcu5o3-OgZ",
  },
  {
    name: "David Chen",
    position: "Partner",
    practiceArea: "Corporate Law",
    tags: ["Venture Capital"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBiyuhXZ-hKPUxonZslLrgyRjcSvkNp25s2cf8oZPWxHS3n4bffrYINO4nPSY2NopVwwG8wPvS35v3PNvc6VFPOSPQ4iHsiGwXBNnyuW-ADQQb5G6R_6nVCdS8Qw_HlJjaU6rnlNraldH27VFNFUqfG0BWfWJbxq9Gye0NOJ6UFR23j0p7fM2a-KH2hVWz2LVta-Dmm1E01UEhDNqTxV1nHS1cQUTbDoFfJJywbM_Xk5J1phqBlazNvDAGKxeWcBlVaLhm33Fr81qPv",
  },
  {
    name: "Isabella Vance",
    position: "Senior Associate",
    practiceArea: "Private Wealth",
    tags: ["Trusts & Estates", "Philanthropy"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDXqq_OX2PHSHLkiB-tOLlZsVXCdEAE_oysfYuXwsttNQbwljgPtyhQxKHwP5XgRkPUw6jKVfkLErmMa-2sPkYY58M3IlMDssQ1D4Om1VGermINUfn-dZr5-1QjLPPJUdehNlHzHHSaSYjm6F_ax602TNS59AfbHOBDAaK96QzDC3QWiM3r1dScdV9AXOACwq0GJAnVETd15dcihMIo3-5aMzEpiU-3ULLSu467SDD1alTTp_7n7ekO716X8wMk1-YuLIdEp4sOFG_3",
  },
];

export default function Attorneys() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("Position (All)");
  const [selectedPractice, setSelectedPractice] = useState("Practice Area (All)");
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredAttorneys = useMemo(() => {
    return ATTORNEYS_DATA.filter((attorney) => {
      const matchesSearch =
        attorney.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        attorney.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        attorney.position.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPosition =
        selectedPosition === "Position (All)" || attorney.position === selectedPosition;

      const matchesPractice =
        selectedPractice === "Practice Area (All)" || attorney.practiceArea === selectedPractice;

      return matchesSearch && matchesPosition && matchesPractice;
    });
  }, [searchQuery, selectedPosition, selectedPractice]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedPosition("Position (All)");
    setSelectedPractice("Practice Area (All)");
    setVisibleCount(6);
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <>
      <Navbar />

      <main className="pt-32 pb-section-padding flex-1">
        {/* Hero Section */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-end">
            <div className="md:col-span-8">
              <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] mb-4 block">Our Expertise</span>
              <h1 className="font-headline-lg text-headline-lg text-primary mb-6">Distinguished Counsel for a Complex World.</h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
                Our attorneys are recognized leaders in their fields, committed to providing the highest level of legal advocacy and strategic guidance for corporate entities and private estates.
              </p>
            </div>
            <div className="md:col-span-4 flex justify-start md:justify-end mt-6 md:mt-0">
              <div className="text-left md:text-right">
                <div className="font-headline-md text-headline-md text-primary font-bold">120+</div>
                <div className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider">World-Class Attorneys</div>
              </div>
            </div>
          </div>
        </section>

        {/* Search & Filter System */}
        <section className="sticky top-20 z-40 bg-surface/90 backdrop-blur-md border-y border-outline-variant py-6">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="flex flex-col md:flex-row gap-6 items-center">
              {/* Search Input */}
              <div className="relative w-full md:w-1/3 group">
                <span className="material-symbols-outlined absolute left-0 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-secondary transition-colors">
                  search
                </span>
                <input
                  className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-outline-variant focus:border-secondary outline-none font-body-md transition-all placeholder:text-outline-variant"
                  placeholder="Search by name or keyword"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Filters */}
              <div className="flex flex-wrap items-center gap-4 w-full md:w-2/3 md:justify-end">
                <div className="flex items-center gap-2">
                  <span className="font-label-md text-label-md text-outline uppercase">Filter by:</span>
                  <select
                    className="bg-transparent border border-outline-variant px-4 py-2 font-label-md text-label-md text-on-surface focus:border-secondary outline-none rounded-none cursor-pointer"
                    value={selectedPosition}
                    onChange={(e) => setSelectedPosition(e.target.value)}
                  >
                    <option>Position (All)</option>
                    <option>Managing Partner</option>
                    <option>Senior Partner</option>
                    <option>Partner</option>
                    <option>Senior Associate</option>
                    <option>Associate</option>
                  </select>
                </div>
                
                <div className="flex items-center gap-2">
                  <select
                    className="bg-transparent border border-outline-variant px-4 py-2 font-label-md text-label-md text-on-surface focus:border-secondary outline-none rounded-none cursor-pointer"
                    value={selectedPractice}
                    onChange={(e) => setSelectedPractice(e.target.value)}
                  >
                    <option>Practice Area (All)</option>
                    <option>Corporate Law</option>
                    <option>Litigation</option>
                    <option>Intellectual Property</option>
                    <option>Real Estate</option>
                    <option>Private Wealth</option>
                  </select>
                </div>

                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 font-label-md text-label-md text-secondary hover:text-primary transition-colors uppercase cursor-pointer"
                >
                  <span className="material-symbols-outlined text-[18px]">filter_list</span> Clear Filters
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Attorneys Grid */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-16">
          {filteredAttorneys.length === 0 ? (
            <div className="text-center py-20 border border-outline-variant bg-white">
              <span className="material-symbols-outlined text-5xl text-outline mb-4">search_off</span>
              <p className="font-headline-sm text-headline-sm text-primary">No counsel found matching your criteria</p>
              <button
                onClick={clearFilters}
                className="mt-6 bg-primary text-on-primary px-6 py-3 font-label-lg text-label-lg uppercase tracking-wider hover:bg-secondary cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-gutter gap-y-16">
              {filteredAttorneys.slice(0, visibleCount).map((attorney, idx) => (
                <article key={idx} className="attorney-card group cursor-pointer">
                  <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-surface-container">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="attorney-image w-full h-full object-cover transition-transform duration-700"
                      alt={`Professional portrait of ${attorney.name}`}
                      src={attorney.image}
                    />
                    <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-1 group-hover:text-secondary transition-colors">
                    {attorney.name}
                  </h3>
                  <p className="font-label-md text-label-md text-on-surface-variant uppercase tracking-widest mb-4">
                    {attorney.position}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {attorney.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 bg-surface-container-low text-on-surface-variant font-label-md text-[10px] uppercase tracking-wider"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {filteredAttorneys.length > visibleCount && (
            <div className="mt-20 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="flex items-center gap-4 text-secondary hover:text-primary transition-all group font-label-lg text-label-lg uppercase tracking-widest cursor-pointer"
              >
                Load more distinguished counsel
                <div className="w-12 h-px bg-secondary group-hover:w-20 transition-all duration-500"></div>
              </button>
            </div>
          )}
        </section>

        {/* Recruitment CTA */}
        <section className="mt-24 bg-surface-container-lowest py-20 border-y border-outline-variant">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop text-center">
            <h2 className="font-headline-md text-headline-md text-primary mb-6">Join Our Ranks.</h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto mb-10">
              We are always seeking exceptional legal talent to join our multi-disciplinary teams in New York, London, and Hong Kong.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-outline-variant px-10 py-4 font-label-lg text-label-lg uppercase tracking-widest hover:border-secondary hover:text-secondary transition-all"
            >
              Explore Careers
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
