'use client';

import { useState, useEffect } from 'react';
import { 
  Heart, 
  Menu, 
  X, 
  ShieldCheck, 
  Cloud, 
  Eye, 
  Type, 
  Sparkles,
  Phone,
  ArrowUpRight,
  User as UserIcon
} from 'lucide-react';
import { getCloudSyncTime } from '@/lib/data';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

interface NavbarProps {
  onOpenDonate: (causeId?: string) => void;
  onOpenCloudLedger: () => void;
  onOpenSEOInspector: () => void;
  fontSizeClass: string;
  setFontSizeClass: (cls: string) => void;
  highContrast: boolean;
  setHighContrast: (v: boolean) => void;
}

export default function Navbar({
  onOpenDonate,
  onOpenCloudLedger,
  onOpenSEOInspector,
  fontSizeClass,
  setFontSizeClass,
  highContrast,
  setHighContrast,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cloudSyncTime, setCloudSyncTime] = useState(() => {
    if (typeof window !== 'undefined') {
      return getCloudSyncTime();
    }
    return '';
  });
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    
    const unsubscribeAuth = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribeAuth();
    };
  }, []);

  const formatSyncTime = (iso: string) => {
    try {
      const d = new Date(iso);
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } catch {
      return 'Synced';
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Impact Areas', href: '#causes' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Volunteer & News', href: '#news' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-3 sm:px-6 pt-3 transition-all duration-300">
      {/* Accessibility & Quick Info Top Mini Bar */}
      <div className="max-w-7xl mx-auto mb-2 hidden md:flex items-center justify-between text-xs px-4 py-1.5 bg-slate-900/90 text-slate-200 rounded-sm backdrop-blur-md shadow-sm border border-slate-800">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1 text-lime-400 font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            Registered NGO • 80G Tax Exempt
          </span>
          <span className="text-slate-400">|</span>
          <span className="flex items-center gap-1 text-slate-300">
            <Phone className="w-3 h-3 text-lime-400" />
            Helpline: +91 98765 43210
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Cloud Sync Status */}
          {user?.email === 'ravikantsoniceo@gmail.com' && (
            <>
              <button
                onClick={onOpenCloudLedger}
                title="View Cloud Server Ledger & Backup Status"
                className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-lime-300 transition-colors"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-500"></span>
                </span>
                <Cloud className="w-3 h-3 text-lime-400" />
                <span>Cloud Sync: {formatSyncTime(cloudSyncTime)}</span>
              </button>

              <button
                onClick={onOpenSEOInspector}
                title="Open SEO & Accessibility Inspector"
                className="flex items-center gap-1 px-2.5 py-0.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-lime-300 transition-colors"
              >
                <Sparkles className="w-3 h-3 text-lime-400" />
                <span>SEO Inspector</span>
              </button>
            </>
          )}

          {/* Font Resizer */}
          <div className="flex items-center gap-1 bg-slate-800 px-2 py-0.5 rounded-sm text-slate-300">
            <Type className="w-3 h-3 text-slate-400" />
            <button
              onClick={() => setFontSizeClass('text-sm')}
              className={`px-1 rounded ${fontSizeClass === 'text-sm' ? 'bg-lime-500 text-slate-950 font-bold' : 'hover:text-white'}`}
            >
              A-
            </button>
            <button
              onClick={() => setFontSizeClass('text-base')}
              className={`px-1 rounded ${fontSizeClass === 'text-base' ? 'bg-lime-500 text-slate-950 font-bold' : 'hover:text-white'}`}
            >
              A
            </button>
            <button
              onClick={() => setFontSizeClass('text-lg')}
              className={`px-1 rounded ${fontSizeClass === 'text-lg' ? 'bg-lime-500 text-slate-950 font-bold' : 'hover:text-white'}`}
            >
              A+
            </button>
          </div>

          {/* Contrast Toggle */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            title="Toggle High Contrast Mode"
            className={`p-1 rounded-sm transition-colors ${highContrast ? 'bg-lime-400 text-slate-950' : 'bg-slate-800 text-slate-300 hover:text-white'}`}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Pill Navbar matching Design Reference */}
      <nav
        className={`max-w-7xl mx-auto px-4 py-2.5 rounded-sm transition-all duration-300 flex items-center justify-between shadow-sm ${
          scrolled
            ? 'bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200 dark:border-slate-800'
            : 'bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm border border-slate-200/80 dark:border-slate-800'
        }`}
      >
        {/* Left Brand Logo Pill */}
        <a href="#home" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-black shadow-sm group-hover:scale-105 transition-transform">
            <Heart className="w-5 h-5 fill-slate-950 text-slate-950" />
          </div>
          <div>
            <span className="font-black text-lg text-slate-900 dark:text-white tracking-tight flex items-center gap-1">
              JBC SEVA <span className="text-lime-600 dark:text-lime-400 font-bold">TRUST</span>
            </span>
          </div>
        </a>

        {/* Center Desktop Navigation Links Pill */}
        <div className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 px-4 py-1.5 rounded-sm border border-slate-200/60 dark:border-slate-700/60">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-3 py-1 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white rounded-sm hover:bg-white dark:hover:bg-slate-700 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-2.5">
          <button
            onClick={() => onOpenDonate()}
            className="px-4 py-2 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-sm flex items-center gap-1.5 shadow-sm transition-all hover:scale-105 active:scale-95"
          >
            <span>Donate Now</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </button>

          <a
            href="/dashboard"
            className="px-4 py-2 rounded-sm bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold text-sm flex items-center gap-1.5 transition-colors"
          >
            <UserIcon className="w-4 h-4" />
            <span>{user ? 'Dashboard' : 'Login'}</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => onOpenDonate()}
            className="px-3 py-1.5 text-xs rounded-sm bg-lime-400 text-slate-950 font-bold flex items-center gap-1"
          >
            Donate
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden mt-2 max-w-7xl mx-auto p-4 bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 rounded-sm text-slate-800 dark:text-slate-200 hover:bg-lime-50 dark:hover:bg-slate-800 font-medium text-sm flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ArrowUpRight className="w-4 h-4 text-slate-400" />
              </a>
            ))}

            <a
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="px-4 py-2.5 rounded-sm text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold text-sm flex items-center justify-between bg-slate-50 dark:bg-slate-800/50"
            >
              <span className="flex items-center gap-2"><UserIcon className="w-4 h-4" /> {user ? 'Dashboard' : 'Login'}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-400" />
            </a>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDonate();
                }}
                className="w-full py-3 rounded-sm bg-lime-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>Make a Tax-Exempt Donation</span>
                <Heart className="w-4 h-4 fill-slate-950" />
              </button>

              {user?.email === 'ravikantsoniceo@gmail.com' && (
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 px-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenCloudLedger();
                    }}
                    className="flex items-center gap-1 text-lime-600 dark:text-lime-400 font-medium"
                  >
                    <Cloud className="w-3.5 h-3.5" />
                    Cloud Backup Ledger
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenSEOInspector();
                    }}
                    className="flex items-center gap-1 text-slate-600 dark:text-slate-300"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-lime-500" />
                    SEO Inspector
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
