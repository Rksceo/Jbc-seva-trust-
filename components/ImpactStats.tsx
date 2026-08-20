'use client';

import { ShieldCheck, Heart, Trees, Users, Award } from 'lucide-react';

export default function ImpactStats() {
  const stats = [
    {
      percentage: '85%',
      title: 'Enrolled Program Impact',
      desc: 'Elderly citizens receiving medical care & children progressing in schooling through JBC Seva support.',
      icon: Users,
    },
    {
      percentage: '3,250+',
      title: 'Green Trees & Wedding Kits',
      desc: 'Trees planted and household kits provided to underprivileged couples for dignified livelihoods.',
      icon: Trees,
    },
    {
      percentage: '69%',
      title: 'Healthcare & Education Access',
      desc: 'Beneficiaries gaining regular health checkups, nutrition, and secondary school retention.',
      icon: Heart,
    },
    {
      percentage: '100%',
      title: '80G Tax Exemption Certified',
      desc: 'All contributions generate immediate official 80G tax certificates for full income tax deduction.',
      icon: ShieldCheck,
    },
  ];

  return (
    <section className="py-12 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-black leading-[1.1] text-slate-900 dark:text-white tracking-tight">
          Give Hope & Build Sustainability Today
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto mt-1">
          Measurable, transparent, and audited community impact metrics across all JBC SEVA TRUST programs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((item, index) => {
          const IconComponent = item.icon;
          return (
            <div
              key={index}
              className="bg-white dark:bg-slate-900 rounded-sm p-6 border border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl sm:text-4xl font-black leading-[1.1] text-slate-900 dark:text-white group-hover:text-lime-600 dark:group-hover:text-lime-400 transition-colors">
                    {item.percentage}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-lime-100 dark:bg-lime-950 text-lime-700 dark:text-lime-400 flex items-center justify-center">
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                  {item.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-1.5 text-[11px] font-bold text-lime-700 dark:text-lime-400">
                <Award className="w-3.5 h-3.5" />
                <span>Audited Transparency</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
