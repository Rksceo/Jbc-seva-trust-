'use client';

import { useState, useEffect } from 'react';
import { Heart, ShieldCheck, ArrowUpRight, Trees, Cloud } from 'lucide-react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

interface FooterProps {
  onOpenDonate: () => void;
  onOpenCloudLedger: () => void;
  onOpenSEOInspector: () => void;
}

export default function Footer({ onOpenDonate, onOpenCloudLedger, onOpenSEOInspector }: FooterProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribeAuth();
  }, []);

  const isAdmin = user?.email === 'ravikantsoniceo@gmail.com';

  return (
    <footer className="bg-slate-950 text-white border-t border-slate-800 pt-16 pb-12 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Top Banner Callout */}
        <div className="p-8 rounded-sm bg-lime-400 text-slate-950 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
          <div>
            <span className="text-xs font-black uppercase tracking-widest bg-slate-950 text-lime-400 px-3 py-1 rounded-sm">
              Make a Lasting Impact
            </span>
            <h2 className="text-2xl sm:text-3xl font-black leading-[1.1] mt-2 tracking-tight">
              Support JBC SEVA TRUST Today & Get 80G Tax Exemption
            </h2>
            <p className="text-xs sm:text-sm font-medium text-slate-900 mt-1 max-w-xl">
              100% of your contributions directly fund tree plantation, old age home shelter, and underprivileged girl marriages.
            </p>
          </div>

          <button
            onClick={onOpenDonate}
            className="px-8 py-4 rounded-sm bg-slate-950 hover:bg-slate-900 text-lime-400 font-black text-sm flex items-center gap-2 shrink-0 transition-transform hover:scale-105 shadow-md"
          >
            <span>Donate Now & Get Tax Receipt</span>
            <ArrowUpRight className="w-5 h-5" />
          </button>
        </div>

        {/* Links & Info Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 text-xs text-slate-400">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-black">
                <Heart className="w-4 h-4 fill-slate-950" />
              </div>
              <span className="font-black text-lg text-white tracking-tight">
                JBC SEVA <span className="text-lime-400">TRUST</span>
              </span>
            </div>

            <p className="leading-relaxed font-normal text-slate-300">
              JBC SEVA TRUST is a registered non-profit charitable trust dedicated to environmental preservation, senior citizen care at Anand Dham, girl child marriage assistance, and youth education.
            </p>

            <div className="p-3 rounded-sm bg-slate-900 border border-slate-800 space-y-1">
              <p className="text-lime-400 font-bold flex items-center gap-1.5 text-[11px]">
                <ShieldCheck className="w-4 h-4" />
                Regd No: TRUST/DEL/80G/2021
              </p>
              <p className="text-[10px] text-slate-400">
                PAN: AAATJ9012E • All donations qualify for 80G tax exemption.
              </p>
            </div>
          </div>

          {/* Col 2: Causes */}
          <div className="space-y-2">
            <h4 className="font-black text-white text-sm mb-3">Impact Initiatives</h4>
            <ul className="space-y-2">
              <li><a href="#causes" className="hover:text-lime-400 transition-colors">Green Eco Tree Plantation</a></li>
              <li><a href="#causes" className="hover:text-lime-400 transition-colors">Anand Dham Old Age Home</a></li>
              <li><a href="#causes" className="hover:text-lime-400 transition-colors">Girl Marriage & Skill Kits</a></li>
              <li><a href="#causes" className="hover:text-lime-400 transition-colors">Child Vidya & Midday Meals</a></li>
              <li><a href="#causes" className="hover:text-lime-400 transition-colors">Divine Temple Construction</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Navigation */}
          <div className="space-y-2">
            <h4 className="font-black text-white text-sm mb-3">Quick Navigation</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-lime-400 transition-colors">Home</a></li>
              <li><a href="#gallery" className="hover:text-lime-400 transition-colors">Past Events Gallery</a></li>
              <li><a href="#news" className="hover:text-lime-400 transition-colors">Upcoming Volunteer Drives</a></li>
              <li><a href="#contact" className="hover:text-lime-400 transition-colors">Contact & Outreach</a></li>
              {isAdmin && (
                <>
                  <li>
                    <button onClick={onOpenCloudLedger} className="text-lime-400 hover:underline font-bold flex items-center gap-1">
                      <Cloud className="w-3 h-3" /> Cloud Backup Ledger
                    </button>
                  </li>
                  <li>
                    <button onClick={onOpenSEOInspector} className="text-slate-300 hover:text-white flex items-center gap-1">
                      SEO & Schema Inspector
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="space-y-2">
            <h4 className="font-black text-white text-sm mb-3">Helpline & Hours</h4>
            <p className="text-slate-300">Helpline: +91 98765 43210</p>
            <p className="text-slate-300">Email: contact@jbcsevatrust.org</p>
            <p className="text-slate-300">Mon - Sat: 9:00 AM - 6:00 PM</p>
            <p className="text-slate-400 text-[11px] pt-1">Visitors welcome at Anand Dham Campus with prior appointment.</p>
          </div>

        </div>

        {/* Bottom Legal bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} JBC SEVA TRUST. All Rights Reserved. Non-Profit Community Welfare Organization.</p>
          
          <div className="flex items-center gap-4 text-[11px]">
            <a href="#home" className="hover:text-slate-300">Privacy Policy</a>
            <span>•</span>
            <a href="#home" className="hover:text-slate-300">Terms of Service</a>
            <span>•</span>
            <a href="#home" className="hover:text-slate-300">80G Tax Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
