'use client';

import { Heart, ShieldCheck, CheckCircle2, Phone, Mail } from 'lucide-react';

export default function FounderNote() {
  return (
    <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto">
      <div className="bg-gradient-to-br from-lime-50/80 via-white to-amber-50/40 dark:from-slate-900 dark:via-slate-900 dark:to-lime-950/30 rounded-sm p-6 sm:p-10 border border-lime-200/80 dark:border-slate-800 shadow-sm relative overflow-hidden">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Left Avatar & Credentials (4 cols) */}
          <div className="md:col-span-4 flex flex-col items-center text-center space-y-3">
            <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-lime-400 shadow-md">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop"
                alt="Managing Trustee & Founder"
                className="w-full h-full object-cover"
              />
            </div>

            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                Ravikant Soni & Board of Trustees
              </h3>
              <p className="text-xs font-bold text-lime-700 dark:text-lime-400">
                Founding Managing Trustees, JBC SEVA TRUST
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                Serving Rural Delhi & NCR Communities Since 2021
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-800 px-3 py-1 rounded-sm border border-slate-200 dark:border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-lime-600" />
                Audited NGO
              </span>
            </div>
          </div>

          {/* Right Heartfelt Letter (8 cols) */}
          <div className="md:col-span-8 space-y-4 text-slate-800 dark:text-slate-200">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-800 dark:text-lime-400 bg-lime-200/60 dark:bg-lime-950 px-3 py-1 rounded-sm">
              A Personal Note of Gratitude
            </span>

            <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
              &ldquo;True Seva is honoring the dignity in every living being and every inch of our Earth.&rdquo;
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              When we founded JBC SEVA TRUST, our goal was never to become an abstract organization with large desks and sterile numbers. We wanted to be with the people—sitting with elderly mothers and fathers who felt forgotten, holding hands with rural brides starting new lives with hope, and getting our hands dirty planting native saplings in parched village soil.
            </p>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Every single rupee you donate is treated as sacred trust. Whether you give ₹500 to plant trees or volunteer your weekend afternoon reading to a grandfather at Anand Dham, you become an irreplaceable part of this family.
            </p>

            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
              <div className="font-serif italic text-sm text-slate-900 dark:text-lime-300 font-bold">
                With humble pranam & gratitude,
                <br />
                <span className="font-sans text-xs not-italic text-slate-600 dark:text-slate-400">
                  The Volunteer & Trustee Family of JBC SEVA TRUST
                </span>
              </div>

              <div className="flex items-center gap-3 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                <a href="tel:+919876543210" className="hover:text-lime-600 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-lime-600" /> Direct Desk
                </a>
                <span>•</span>
                <a href="mailto:contact@jbcsevatrust.org" className="hover:text-lime-600 flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-lime-600" /> Email Trustee
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
