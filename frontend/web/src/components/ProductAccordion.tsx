'use client';

import { useState } from 'react';

interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

interface ProductAccordionProps {
  items: AccordionItem[];
}

export default function ProductAccordion({ items }: ProductAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border-t border-b border-gray-200">
      {items.map((item, index) => (
        <div key={index} className="border-b border-gray-200 last:border-b-0">
          <button
            className="w-full flex items-center justify-between py-4 text-left"
            onClick={() => setOpenIndex(openIndex === index ? null : index)}
            aria-expanded={openIndex === index}
          >
            <span className="text-sm font-bold uppercase tracking-wider text-black">
              {item.title}
            </span>
            <i
              className={`fa-solid fa-plus text-[10px] text-gray-500 transition-transform duration-300 ${
                openIndex === index ? 'rotate-45' : ''
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="pb-5 text-sm text-gray-700 leading-relaxed">
              {item.content}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
