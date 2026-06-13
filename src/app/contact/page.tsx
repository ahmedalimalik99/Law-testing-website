"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    practice: "",
    message: "",
  });

  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");

    const { firstName, lastName, email, practice, message } = formData;
    if (!firstName || !lastName || !email || !practice || !message) {
      setFormError("Please fill in all required fields.");
      return;
    }

    // Simulate successful form submission
    setFormSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      practice: "",
      message: "",
    });
  };

  return (
    <>
      <Navbar />

      <main className="pt-20 flex-1">
        {/* Hero Section */}
        <section className="relative py-section-padding hero-pattern overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-2 items-center gap-gutter">
            <div className="z-10">
              <span className="font-label-lg text-label-lg text-secondary uppercase tracking-[0.2em] mb-4 block">
                Connect With Excellence
              </span>
              <h1 className="font-display-lg text-display-lg text-primary mb-8 max-w-lg">
                Strategic counsel for a changing world.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md">
                Whether navigating complex international litigation or securing a legacy, Vanguard &amp; Co. provides the rigorous advocacy required for your most critical legal matters.
              </p>
            </div>
            <div className="relative h-[600px] hidden md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="w-full h-full object-cover shadow-2xl rounded-sm grayscale"
                alt="Golden hour skyline of New York reflecting high-stakes corporate power"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwf9q-SzPsETLHkRhB0cMlKRL_ijgze1B5GO_RXKPx7s7UjJs0GackH9SIiZ8-qx6X5t698siAwT8WeHffhn21KqiWeVjcOHx1ABDJ9iC9ZiNhHyO28pQCT1DfytOa_ugBqYj7jJykgDR1RkEr9A1y8-Zmt5LGlq6q0y6j54lc3XCUohcLUv8VVZS_Zr2Cwr_GhW-JfpzVEjwOwgnBDdndqibSDWMtAs_2xfwMP92We9UUG1_TgcAoQGLQttGkvnwPHv2dl238E11k"
              />
            </div>
          </div>
        </section>

        {/* Contact Form & Details Section */}
        <section className="py-section-padding bg-surface">
          <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
              
              {/* Left Column: Direct Contact Information */}
              <div className="lg:col-span-4 space-y-16">
                <div>
                  <h2 className="font-headline-md text-headline-md text-primary mb-8">Headquarters</h2>
                  <address className="not-italic space-y-4 font-body-md text-body-md text-on-surface-variant">
                    <p className="flex items-start gap-4">
                      <span className="material-symbols-outlined text-secondary">location_on</span>
                      <span>750 Lexington Avenue,<br />New York, NY 10022</span>
                    </p>
                    <p className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-secondary">call</span>
                      <a className="hover:text-secondary transition-colors" href="tel:+12125550198">
                        +1 (212) 555-0198
                      </a>
                    </p>
                    <p className="flex items-center gap-4">
                      <span className="material-symbols-outlined text-secondary">mail</span>
                      <a className="hover:text-secondary transition-colors" href="mailto:contact@vanguard-co.com">
                        contact@vanguard-co.com
                      </a>
                    </p>
                  </address>
                </div>
                
                <div>
                  <h3 className="font-label-lg text-label-lg text-primary uppercase tracking-widest mb-6">Global Presence</h3>
                  <div className="space-y-4">
                    <div className="border-l-2 border-outline-variant pl-4 py-1 hover:border-secondary transition-colors group cursor-default">
                      <p className="font-label-lg text-label-lg text-primary">London</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Mayfair District</p>
                    </div>
                    <div className="border-l-2 border-outline-variant pl-4 py-1 hover:border-secondary transition-colors group cursor-default">
                      <p className="font-label-lg text-label-lg text-primary">Hong Kong</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Central Plaza</p>
                    </div>
                    <div className="border-l-2 border-outline-variant pl-4 py-1 hover:border-secondary transition-colors group cursor-default">
                      <p className="font-label-lg text-label-lg text-primary">Geneva</p>
                      <p className="font-body-md text-body-md text-on-surface-variant">Quai de l&apos;Ile</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Consultation Form */}
              <div className="lg:col-span-8 bg-surface-container-lowest p-8 md:p-12 border border-outline-variant/30 shadow-sm relative">
                {formSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <span className="material-symbols-outlined text-6xl text-secondary mb-6">
                      task_alt
                    </span>
                    <h2 className="font-headline-md text-headline-md text-primary mb-4">
                      Consultation Request Sent
                    </h2>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-8">
                      Thank you for contacting Vanguard &amp; Co. Your inquiry has been encrypted and sent directly to our partners. We will respond within 24 hours.
                    </p>
                    <button
                      onClick={() => setFormSubmitted(false)}
                      className="bg-primary text-on-primary px-8 py-3 font-label-lg text-label-lg uppercase tracking-wider hover:bg-secondary transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="mb-12">
                      <h2 className="font-headline-md text-headline-md text-primary mb-4">Initial Consultation</h2>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        Please provide a brief overview of your matter. Our partners review all inquiries within 24 hours.
                      </p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-10">
                      <div className="flex flex-col gap-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="firstName">
                          First Name *
                        </label>
                        <input
                          className="form-input-minimal font-body-md text-body-md"
                          id="firstName"
                          placeholder="John"
                          type="text"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="lastName">
                          Last Name *
                        </label>
                        <input
                          className="form-input-minimal font-body-md text-body-md"
                          id="lastName"
                          placeholder="Sterling"
                          type="text"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="email">
                          Professional Email *
                        </label>
                        <input
                          className="form-input-minimal font-body-md text-body-md"
                          id="email"
                          placeholder="j.sterling@firm.com"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="phone">
                          Phone Number
                        </label>
                        <input
                          className="form-input-minimal font-body-md text-body-md"
                          id="phone"
                          placeholder="+1 212 555 0100"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                        />
                      </div>
                      
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="practice">
                          Practice Area *
                        </label>
                        <select
                          className="form-input-minimal font-body-md text-body-md appearance-none rounded-none bg-transparent cursor-pointer"
                          id="practice"
                          value={formData.practice}
                          onChange={handleInputChange}
                          required
                        >
                          <option value="" disabled>Select Interest</option>
                          <option value="corporate">Corporate &amp; Securities</option>
                          <option value="litigation">International Litigation</option>
                          <option value="wealth">Private Wealth Management</option>
                          <option value="realestate">Commercial Real Estate</option>
                          <option value="other">Other Inquiry</option>
                        </select>
                      </div>
                      
                      <div className="flex flex-col gap-2 md:col-span-2">
                        <label className="font-label-md text-label-md text-on-surface-variant uppercase tracking-wider" htmlFor="message">
                          Matter Overview *
                        </label>
                        <textarea
                          className="form-input-minimal font-body-md text-body-md resize-none"
                          id="message"
                          placeholder="Briefly describe your legal requirements..."
                          rows={4}
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                        ></textarea>
                      </div>

                      {formError && (
                        <div className="md:col-span-2 text-error font-label-md text-label-md uppercase tracking-wider">
                          {formError}
                        </div>
                      )}
                      
                      <div className="md:col-span-2 flex flex-col sm:flex-row justify-between items-center gap-6 mt-4">
                        <span className="font-body-md text-body-md text-on-surface-variant italic text-center sm:text-left">
                          All communications are privileged and confidential.
                        </span>
                        <button
                          className="w-full sm:w-auto px-10 py-4 bg-primary text-on-primary font-label-lg text-label-lg uppercase tracking-widest hover:bg-secondary transition-all flex items-center justify-center gap-3 cursor-pointer"
                          type="submit"
                        >
                          Submit Inquiry
                          <span className="material-symbols-outlined">arrow_right_alt</span>
                        </button>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-[500px] relative">
          <div className="w-full h-full bg-surface-container-high flex items-center justify-center grayscale overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="w-full h-full object-cover opacity-60"
              alt="Midtown Manhattan map detailing location on Lexington Avenue"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFaoKmn3_gqNIbLWqjUKXtMWPJaXPV0rkYZ2lWdLSIzBdBMAzQQK33hppEKJzN6qrtAzSNvQ8ZFUk-8RPWm00Gvb7dzpoU7etCVi8CMIOjF3t3C2CntGVmGXa4PS6J7mtfr6k3NZyoLordQJXQCqE5BpiZS7L43TmiCtmkbtCgUgjWFDIDvtEY1iKWtoTovrqEfsqM6mjmLuOoQ_7jSH53viaP1Z0fJp06xU1o0ZMnXNh82p8mDbNkIv-OCQ5dUX3G9YIR8oiT5E7R"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="bg-surface p-6 shadow-xl border border-outline-variant flex flex-col items-center">
                <span className="material-symbols-outlined text-secondary text-4xl mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>
                  location_on
                </span>
                <p className="font-label-lg text-label-lg text-primary">Vanguard &amp; Co. NY</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
