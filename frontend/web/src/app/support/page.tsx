"use client";

import React, { useState } from "react";
import FAQAccordion from "@/components/FAQAccordion";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function SupportPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    orderNumber: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = "Name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) newErrors.message = "Message is required.";
    return newErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
    setErrors({});
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[e.target.name];
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Page Header */}
      <div className="bg-black py-14 px-6 text-center">
        <h1 className="oregon text-white text-[44px] tracking-[0.15em] leading-none">
          SUPPORT CENTER
        </h1>
      </div>

      {/* Quick Links Grid */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              icon: "fa-headset",
              title: "Contact Us",
              desc: "Reach our grilling experts by phone, email, or live chat.",
            },
            {
              icon: "fa-circle-question",
              title: "FAQs",
              desc: "Quick answers to the most common questions about our products.",
            },
            {
              icon: "fa-file-lines",
              title: "Manuals & Registration",
              desc: "Download product manuals and register your grill.",
            },
            {
              icon: "fa-shield-halved",
              title: "Warranty Claims",
              desc: "Start a warranty claim or check the status of an existing one.",
            },
          ].map((link, i) => (
            <a
              key={i}
              href="#"
              className="group bg-[#F8F8F8] border border-gray-200 p-8 text-center hover:border-[#D8272D] hover:bg-white transition-colors"
            >
              <i
                className={`fa-solid ${link.icon} text-[#D8272D] text-2xl mb-4 block group-hover:scale-110 transition-transform duration-300`}
              />
              <h3 className="oregon text-[14px] tracking-wide mb-2">{link.title}</h3>
              <p className="text-[12px] text-gray-500 leading-[1.7]">{link.desc}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Contact Us Section */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 pb-20">
        <h2 className="oregon text-[32px] tracking-wide mb-12">CONTACT US</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Form */}
          <div>
            {submitted ? (
              <div className="bg-green-50 border border-green-200 p-8 text-center">
                <i className="fa-solid fa-circle-check text-green-600 text-4xl mb-4 block" />
                <h3 className="oregon text-[20px] tracking-wide mb-3">MESSAGE SENT</h3>
                <p className="text-[13px] text-gray-600 leading-[1.8]">
                  Thank you for reaching out. A NiceCooker grilling expert will get back to you
                  within 1–2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                      Name <span className="text-[#D8272D]">*</span>
                    </label>
                    <input
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your Full Name"
                      className={`w-full border px-4 py-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#D8272D] transition-colors ${
                        errors.name ? "border-[#D8272D]" : "border-gray-300"
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] text-[#D8272D] mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                      Email <span className="text-[#D8272D]">*</span>
                    </label>
                    <input
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="YOUR.NAME@EMAIL.COM"
                      className={`w-full border px-4 py-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#D8272D] transition-colors ${
                        errors.email ? "border-[#D8272D]" : "border-gray-300"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] text-[#D8272D] mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                      Order Number <span className="text-gray-300">(optional)</span>
                    </label>
                    <input
                      name="orderNumber"
                      type="text"
                      value={form.orderNumber}
                      onChange={handleChange}
                      placeholder="NC-12345-67890"
                      className="w-full border border-gray-300 px-4 py-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#D8272D] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-2">
                      Message <span className="text-[#D8272D]">*</span>
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={6}
                      placeholder="How can we help you?"
                      className={`w-full border px-4 py-3 text-[13px] bg-white focus:outline-none focus:ring-2 focus:ring-[#D8272D] transition-colors resize-none ${
                        errors.message ? "border-[#D8272D]" : "border-gray-300"
                      }`}
                    />
                    {errors.message && (
                      <p className="text-[11px] text-[#D8272D] mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary px-10 py-4 text-[11px] uppercase tracking-widest"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="bg-[#1B322E] text-white p-10">
            <h3 className="oregon text-[20px] tracking-wide mb-8">GET IN TOUCH</h3>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <i className="fa-solid fa-phone text-[#D8272D] text-lg mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    Phone
                  </p>
                  <p className="text-[14px] font-bold">1-800-NICECOO (642-3266)</p>
                  <p className="text-[12px] text-gray-300 mt-1">Toll-free, US &amp; Canada</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <i className="fa-solid fa-envelope text-[#D8272D] text-lg mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    Email
                  </p>
                  <p className="text-[14px] font-bold">support@nicecooker.com</p>
                  <p className="text-[12px] text-gray-300 mt-1">
                    We respond within 1–2 business days
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <i className="fa-solid fa-clock text-[#D8272D] text-lg mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">
                    Business Hours
                  </p>
                  <div className="text-[13px] text-gray-200 space-y-1">
                    <p>Monday – Friday: 7:00 AM – 6:00 PM PST</p>
                    <p>Saturday: 8:00 AM – 4:00 PM PST</p>
                    <p>Sunday: Closed</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <i className="fa-solid fa-location-dot text-[#D8272D] text-lg mt-0.5 shrink-0" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">
                    Mail
                  </p>
                  <p className="text-[13px] text-gray-200 leading-[1.8]">
                    NiceCooker Customer Care
                    <br />
                    1200 Grillmaster Drive
                    <br />
                    Portland, OR 97201
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-[#F8F8F8] py-20 px-4">
        <div className="max-w-[1300px] mx-auto">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-3 text-center">
            Frequently Asked
          </p>
          <h2 className="oregon text-[32px] tracking-wide mb-12 text-center">FAQ</h2>
          <div className="max-w-[800px] mx-auto">
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* Warranty Info */}
      <section className="bg-black py-20 px-6">
        <div className="max-w-[1300px] mx-auto">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D8272D] mb-3 text-center">
            Coverage
          </p>
          <h2 className="oregon text-[32px] tracking-wide mb-12 text-center text-white">
            WARRANTY INFORMATION
          </h2>
          <div className="max-w-[900px] mx-auto">
            <table className="w-full text-white">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Product Type
                  </th>
                  <th className="text-left py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    Coverage Period
                  </th>
                  <th className="text-left py-4 px-6 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    What&apos;s Covered
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {[
                  {
                    type: "Gas Grills",
                    period: "10 Years",
                    coverage: "Cookbox, burners, and flame tamers",
                  },
                  {
                    type: "Pellet Smokers",
                    period: "5 Years",
                    coverage: "Main body, cooking chamber, and hopper",
                  },
                  {
                    type: "Burners",
                    period: "3 Years",
                    coverage: "All burner components and ignition",
                  },
                  {
                    type: "Cooking Grates",
                    period: "1 Year",
                    coverage: "Cast iron and stainless steel grates",
                  },
                  {
                    type: "Accessories",
                    period: "90 Days",
                    coverage: "All grilling tools and accessories",
                  },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-800 hover:bg-white/5">
                    <td className="py-5 px-6 font-bold text-white">{row.type}</td>
                    <td className="py-5 px-6">
                      <span className="bg-[#D8272D] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-wider">
                        {row.period}
                      </span>
                    </td>
                    <td className="py-5 px-6 text-gray-300">{row.coverage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Manuals Section */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 py-20">
        <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-3 text-center">
          Resources
        </p>
        <h2 className="oregon text-[32px] tracking-wide mb-12 text-center">PRODUCT MANUALS</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { name: "Daytona Gas Grill 4-Burner", sku: "DAY-4B" },
            { name: "Oakford Pellet Smoker", sku: "OAK-PEL" },
            { name: "Gourmet Griddle Pro 36\"", sku: "GRP-36" },
            { name: "Fuse Hybrid Gas/Charcoal", sku: "FUSE-HYB" },
            { name: "Daytona Griddle 22\"", sku: "DAY-GRP" },
            { name: "Oakford Gas Grill 3-Burner", sku: "OAK-3B" },
            { name: "Gourmet Griddle 22\"", sku: "GRP-22" },
            { name: "Grill Brush & Scraper Set", sku: "ACC-BRS" },
          ].map((manual, i) => (
            <div
              key={i}
              className="border border-gray-200 p-6 hover:border-[#D8272D] transition-colors group"
            >
              <i className="fa-solid fa-file-pdf text-[#D8272D] text-3xl mb-4 block" />
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold mb-2">
                {manual.sku}
              </p>
              <h4 className="text-[13px] font-bold uppercase leading-tight mb-4">
                {manual.name}
              </h4>
              <a
                href="#"
                className="text-[10px] font-bold uppercase tracking-widest text-[#D8272D] group-hover:underline"
              >
                Download Manual <i className="fa-solid fa-download ml-1 text-[9px]" />
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
