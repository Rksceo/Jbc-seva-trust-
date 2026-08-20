'use client';

import { useState } from 'react';
import { FAQS } from '@/lib/data';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

export default function FAQsSection() {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  const toggleFAQ = (id: string) => {
    setOpenId(openId === id ? '' : id);
  };

  return (
    <section className="py-16 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/80 px-3 py-1 rounded-sm border border-lime-200 dark:border-lime-800">
          Got Questions?
        </span>
        <h2 className="text-3xl font-black leading-[1.1] text-slate-900 dark:text-white mt-3 tracking-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
          Everything you need to know about JBC SEVA TRUST donations, 80G tax benefits, and volunteer drives.
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((faq, idx) => {
          const isOpen = openId === faq.id;
          return (
            <div
              key={faq.id}
              className="bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs transition-all"
            >
              <button
                type="button"
                onClick={() => toggleFAQ(faq.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-sm text-slate-900 dark:text-white hover:text-lime-700 dark:hover:text-lime-400 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-lime-600 dark:text-lime-400 bg-lime-100 dark:bg-lime-950 px-2 py-0.5 rounded">
                    0{idx + 1}
                  </span>
                  <span>{faq.question}</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-300 shrink-0 ${
                    isOpen ? 'rotate-180 text-lime-600 dark:text-lime-400' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
