"use client";

import React, { useState } from "react";

interface FAQ {
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    question: "What are your shipping times and options?",
    answer:
      "Standard shipping typically takes 5–7 business days. Express shipping (2–3 business days) is available at checkout. Free standard shipping is automatically applied to orders over $99. All grills ship via freight carrier and are delivered curbside.",
  },
  {
    question: "What does the NiceCooker warranty cover?",
    answer:
      "Our warranty coverage varies by product: Grills carry a 10-year warranty on burners and cookbox, 3 years on ignition systems, and 1 year on cooking grates. Accessories are covered for 90 days. The warranty covers defects in materials and workmanship under normal residential use.",
  },
  {
    question: "How do I register my product?",
    answer:
      "Register your NiceCooker product online at nicecooker.com/register. You'll need your order number, product model, and serial number (found on the inside of the door or on the cookbox). Registration activates your warranty and unlocks exclusive benefits.",
  },
  {
    question: "Can I get help with grill assembly?",
    answer:
      "Yes! All NiceCooker grills come with detailed step-by-step assembly instructions. You can also access video tutorials on our YouTube channel. If you need further assistance, our support team can connect you with an authorized assembly partner in your area.",
  },
  {
    question: "Where can I find replacement parts?",
    answer:
      "Replacement parts for all NiceCooker products are available at nicecooker.com/parts. Use our parts finder tool by entering your grill model and serial number. Parts orders are typically processed within 1–2 business days.",
  },
  {
    question: "What is your return policy?",
    answer:
      "Unused products in original packaging may be returned within 30 days of delivery for a full refund. Grills that have been assembled or used are not eligible for standard returns but are covered under our warranty. Please contact support to initiate a return or warranty claim.",
  },
  {
    question: "Why is my grill not reaching proper cooking temperatures?",
    answer:
      "Low temperatures are most commonly caused by clogged burners or gas flow issues. Check that the gas tank has an adequate supply, inspect the burner ports for blockages (spider webs are a common culprit), and ensure all connections are tight. If issues persist, contact our support team.",
  },
  {
    question: "Which fuel type is right for my grill?",
    answer:
      "NiceCooker offers propane, natural gas, and pellet-fueled grills. Propane is ideal for portability and high heat output. Natural gas is best for permanent outdoor kitchen setups. Pellet grills offer superior smoke flavor and versatility for low-and-slow cooking. Choose based on your setup and cooking preferences.",
  },
  {
    question: "Do you offer financing options?",
    answer:
      "Yes! NiceCooker partners with Affirm and Klarna to offer flexible financing options. You can split your purchase into monthly payments with rates as low as 0% APR depending on eligibility. Financing is available at checkout for orders over $300.",
  },
  {
    question: "How do I clean my cooking grates?",
    answer:
      "After each use while the grates are still warm, use a high-quality grill brush to remove food residue. For deep cleaning, heat the grill on high for 15 minutes to烧掉 residue, then brush thoroughly. Apply a thin coat of cooking oil to prevent rusting. Never use harsh chemicals on cooking surfaces.",
  },
];

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex((prev) => (prev === i ? null : i));
  };

  return (
    <div className="divide-y divide-gray-200 border-t border-b border-gray-200">
      {faqs.map((faq, i) => (
        <div key={i}>
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between py-6 text-left hover:text-[#D8272D] transition-colors"
          >
            <span className="font-bold text-[13px] uppercase tracking-wide pr-6">
              {faq.question}
            </span>
            <i
              className={`fa-solid fa-chevron-down text-[#D8272D] text-[10px] shrink-0 transition-transform duration-300 ${
                openIndex === i ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === i && (
            <div className="pb-6 text-[13px] text-gray-500 leading-[1.9]">
              {faq.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
