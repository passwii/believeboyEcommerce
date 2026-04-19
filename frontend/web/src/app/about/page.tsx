import React from "react";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "About NiceCooker - Quality Grills. Unbelievable Value.",
  description:
    "Learn about NiceCooker's 30-year journey in crafting quality outdoor cooking equipment that makes grilling accessible for everyone.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=2000&q=80"
          alt="BBQ grilling"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative z-10 text-center text-white px-6">
          <h1 className="oregon text-[48px] md:text-[80px] leading-[0.9] tracking-[0.12em] mb-6 drop-shadow-lg">
            ABOUT NICECOOKER
          </h1>
          <p className="text-[15px] md:text-[18px] text-gray-200 tracking-wide max-w-xl mx-auto">
            Quality Grills. Unbelievable Value.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="max-w-[1300px] mx-auto px-4 md:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
          <div>
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D8272D] mb-4">
              Our Story
            </p>
            <h2 className="oregon text-[38px] md:text-[52px] leading-[0.95] tracking-wide mb-8">
              BUILT FROM THE GRILL UP
            </h2>
            <div className="space-y-5 text-[14px] text-gray-600 leading-[1.9]">
              <p>
                NiceCooker was founded in 1995 by a group of backyard grilling enthusiasts who
                believed great outdoor cooking shouldn&apos;t require a second mortgage. What started
                in a modest warehouse in the Pacific Northwest has grown into one of the most
                trusted names in outdoor cooking equipment.
              </p>
              <p>
                For over 30 years, we&apos;ve been committed to one mission: making professional-grade
                grilling accessible to every household. We design, engineer, and stand behind
                every grill that carries our name. No shortcuts. No compromises. Just honest,
                reliable cooking equipment built to last.
              </p>
              <p>
                From our award-winning Daytona gas grills to our innovative Oakford pellet smokers,
                every NiceCooker product is a testament to three decades of refinement. We listen
                to our community, we test relentlessly, and we never stop pushing for better.
              </p>
            </div>
          </div>
          <div className="relative">
            <div className="relative w-full aspect-[4/3] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80"
                alt="NiceCooker grill lifestyle"
                fill
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-[#D8272D] text-white p-6 w-44">
              <p className="oregon text-[32px] leading-none mb-1">30+</p>
              <p className="text-[11px] uppercase tracking-wider font-bold">Years of Innovation</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-[#F8F8F8] py-20 px-4">
        <div className="max-w-[1300px] mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-400 mb-3">
              What We Stand For
            </p>
            <h2 className="oregon text-[38px] md:text-[48px] tracking-wide">THE NICECOOKER WAY</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#1B322E] rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-fire text-white text-2xl" />
              </div>
              <h3 className="oregon text-[20px] tracking-wide mb-4">QUALITY</h3>
              <p className="text-[13px] text-gray-500 leading-[1.8]">
                Every NiceCooker product is built with commercial-grade components, rigorously
                tested in real grilling conditions. We use premium stainless steel, precision-cast
                burners, and heavy-duty cooking grates that go the distance.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#1B322E] rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-tags text-white text-2xl" />
              </div>
              <h3 className="oregon text-[20px] tracking-wide mb-4">VALUE</h3>
              <p className="text-[13px] text-gray-500 leading-[1.8]">
                We believe everyone deserves to cook like a pro. That&apos;s why we engineer our grills
                to deliver professional results at prices that won&apos;t break the bank. No gimmicks —
                just honest performance for every budget.
              </p>
            </div>
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-[#1B322E] rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fa-solid fa-users text-white text-2xl" />
              </div>
              <h3 className="oregon text-[20px] tracking-wide mb-4">COMMUNITY</h3>
              <p className="text-[13px] text-gray-500 leading-[1.8]">
                Grilling is about gathering. Since day one, we&apos;ve built our brand around the
                community of outdoor cooking enthusiasts who share tips, recipes, and a love for
                great food off the grill. You&apos;re at the heart of everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="bg-white py-16 px-4 border-t border-gray-100">
        <div className="max-w-[1300px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { number: "30+", label: "Years Experience" },
            { number: "10,000+", label: "Happy Grillers" },
            { number: "5-Star", label: "Rated" },
            { number: "50+", label: "Products" },
          ].map((stat, i) => (
            <div key={i}>
              <p className="oregon text-[36px] md:text-[52px] text-[#D8272D] leading-none mb-2">
                {stat.number}
              </p>
              <p className="text-[11px] font-bold uppercase tracking-widest text-gray-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Team / Brand Promise Section */}
      <section className="bg-[#1B322E] py-20 px-6 text-white text-center">
        <div className="max-w-[900px] mx-auto">
          <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#D8272D] mb-4">
            Our Promise
          </p>
          <h2 className="oregon text-[38px] md:text-[52px] leading-none tracking-wide mb-10">
            THE NICECOOKER PROMISE
          </h2>
          <div className="space-y-6 text-[14px] text-gray-200 max-w-[700px] mx-auto">
            {[
              {
                icon: "fa-shield-halved",
                text: "Every grill is backed by one of the most comprehensive warranties in the industry — because we build products we're proud to stand behind.",
              },
              {
                icon: "fa-headset",
                text: "Our US-based customer support team is made up of real grilling experts, not call center scripts. We pick up the phone and we solve problems.",
              },
              {
                icon: "fa-leaf",
                text: "We&apos;re committed to sustainability — from responsible packaging initiatives to supporting reforestation programs with every grill sold.",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 text-left bg-white/5 px-6 py-5 border border-white/10">
                <i className={`fa-solid ${item.icon} text-[#D8272D] text-xl mt-0.5 shrink-0`} />
                <p className="leading-[1.8]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-black py-20 px-6 text-center text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="oregon text-[40px] md:text-[60px] leading-none tracking-wide mb-8">
            READY TO GRILL?
          </h2>
          <a
            href="/shop"
            className="btn-primary px-12 py-4 text-[11px] uppercase tracking-widest inline-block"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
