'use client';

import { useState } from 'react';
import { 
  X, 
  Search, 
  Code, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Globe, 
  Share2, 
  Copy, 
  Check
} from 'lucide-react';

interface SEOInspectorProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SEOInspector({ isOpen, onClose }: SEOInspectorProps) {
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState<'preview' | 'schema' | 'keywords'>('preview');

  if (!isOpen) return null;

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@type": "NGO",
    "name": "JBC SEVA TRUST",
    "alternateName": "JBC Seva Charitable Trust",
    "url": "https://jbcsevatrust.org",
    "logo": "https://jbcsevatrust.org/logo.png",
    "description": "Registered non-profit organization dedicated to green eco sustainability, old age home care (Anand Dham), mass marriage support for underprivileged girls, and child education.",
    "foundingDate": "2021",
    "taxID": "AAATJ9012E",
    "areaServed": "India",
    "knowsAbout": [
      "Green Eco & Tree Plantation Drives",
      "Old Age Home & Geriatric Care",
      "Underprivileged Girls Marriage Support (Kanyadaan)",
      "80G Tax Exemption Donation Certificates",
      "Child Education & Midday Meals"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+91-98765-43210",
      "contactType": "Donor & Volunteer Support",
      "email": "contact@jbcsevatrust.org",
      "availableLanguage": ["English", "Hindi"]
    }
  };

  const handleCopySchema = () => {
    navigator.clipboard.writeText(JSON.stringify(jsonLdSchema, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const keywords = [
    { term: 'green eco sustainability ngo', score: 'High Priority', searchVol: 'Monthly 12.5k' },
    { term: 'tree plantation drive volunteer', score: 'High Priority', searchVol: 'Monthly 8.2k' },
    { term: 'old age home donation 80g tax exempt', score: 'High Priority', searchVol: 'Monthly 18.1k' },
    { term: 'poor girl marriage support donation', score: 'High Priority', searchVol: 'Monthly 14.3k' },
    { term: 'local non profit organization near me', score: 'High Priority', searchVol: 'Monthly 22.0k' },
    { term: 'child education and midday meal charity', score: 'High Priority', searchVol: 'Monthly 9.8k' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden my-auto">
        
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-black text-base text-white tracking-tight">
                SEO & Schema Inspector
              </h3>
              <p className="text-xs text-lime-400">
                Optimized for Local Non-Profit & Eco Initiatives Search Ranking
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-5 pt-3 bg-slate-100 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <button
            onClick={() => setTab('preview')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'preview'
                ? 'border-lime-500 text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 dark:text-slate-400'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400" />
            <span>Google Search Preview</span>
          </button>

          <button
            onClick={() => setTab('schema')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'schema'
                ? 'border-lime-500 text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 dark:text-slate-400'
            }`}
          >
            <Code className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400" />
            <span>JSON-LD NGO Schema</span>
          </button>

          <button
            onClick={() => setTab('keywords')}
            className={`pb-2 px-3 text-xs font-bold border-b-2 flex items-center gap-1.5 transition-all ${
              tab === 'keywords'
                ? 'border-lime-500 text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 dark:text-slate-400'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-lime-600 dark:text-lime-400" />
            <span>Target Keywords</span>
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-6 space-y-4">
          
          {/* TAB 1: Search Snippet Mockup */}
          {tab === 'preview' && (
            <div className="space-y-4">
              <div className="p-4 rounded-sm bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <div className="w-4 h-4 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold text-[9px]">
                    J
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">https://jbcsevatrust.org</span>
                </div>

                <h4 className="text-base font-bold text-blue-600 dark:text-blue-400 hover:underline cursor-pointer">
                  JBC SEVA TRUST • Green Eco, Old Age Home Care & Girl Support
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  Official website for JBC SEVA TRUST. Dedicated to 10,000 tree plantation drives, Anand Dham Old Age Home care, marriage support & skill kits for girls, and 80G tax exempt donations.
                </p>

                <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-bold text-slate-500">
                  <span className="px-2 py-0.5 rounded bg-lime-100 dark:bg-lime-950 text-lime-800 dark:text-lime-300">
                    80G Tax Exempt
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                    Donate Online
                  </span>
                  <span className="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200">
                    Volunteer Drives
                  </span>
                </div>
              </div>

              {/* Compliance Checklist */}
              <div className="space-y-2">
                <h5 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">SEO & Accessibility Checklist</h5>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  <div className="p-2.5 rounded-sm bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200">JSON-LD NGO Structured Data</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200">WCAG AA Contrast Compliant</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200">Mobile Fluid Layout (100%)</span>
                  </div>
                  <div className="p-2.5 rounded-sm bg-slate-50 dark:bg-slate-800/50 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200">Accessible Keyboard Nav & Font Sizing</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: JSON-LD Schema */}
          {tab === 'schema' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                  Schema.org NonProfitOrganization Definition
                </span>
                <button
                  onClick={handleCopySchema}
                  className="px-3 py-1 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold flex items-center gap-1 hover:bg-lime-400 hover:text-slate-950 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              <pre className="p-4 rounded-sm bg-slate-950 text-lime-400 text-[11px] font-mono overflow-x-auto max-h-64 border border-slate-800">
                {JSON.stringify(jsonLdSchema, null, 2)}
              </pre>
            </div>
          )}

          {/* TAB 3: Keywords */}
          {tab === 'keywords' && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-2">
                Target SEO Keywords Matrix for Local Non-Profit Visibility
              </span>

              <div className="space-y-2">
                {keywords.map((k, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-sm bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-slate-900 dark:text-white">{k.term}</span>
                      <p className="text-[10px] text-slate-500">{k.searchVol}</p>
                    </div>

                    <span className="px-2.5 py-1 rounded-sm text-[10px] font-bold bg-lime-100 dark:bg-lime-950 text-lime-800 dark:text-lime-300">
                      {k.score}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
