'use client';

import { useState } from 'react';
import { saveContactMessage } from '@/lib/data';
import { Mail, Phone, MapPin, Send, CheckCircle2, ShieldCheck, Heart, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [type, setType] = useState<'General Inquiry' | 'Volunteer Interest' | 'CSR / Major Donation' | 'Event Support'>('General Inquiry');
  const [message, setMessage] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    saveContactMessage({
      name,
      email,
      phone,
      type,
      message,
    });

    setSubmitted(true);
    setErrorMsg('');
  };

  return (
    <section id="contact" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      <div className="bg-slate-900 text-white rounded-sm p-6 sm:p-10 border border-slate-800 shadow-sm overflow-hidden relative">
        
        {/* Background Decorative Gradient Circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-lime-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-lime-400/5 rounded-full blur-2xl pointer-events-none"></div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 items-start">
          
          {/* Left Info Panel (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-400 bg-slate-800 px-3 py-1 rounded-sm border border-slate-700">
                Reach Out & Connect
              </span>
              <h2 className="text-3xl font-black leading-[1.1] text-white mt-3 tracking-tight">
                Together We Can Restore & Protect
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed font-normal">
                Whether you wish to sponsor a tree plantation, partner for corporate CSR, offer elder care supplies, or inquire about volunteer drives—our team is here for you.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-slate-800/80 border border-slate-700">
                <div className="p-2 rounded-sm bg-lime-400 text-slate-950 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Headquarters & Sanctuary</p>
                  <p className="text-xs text-slate-300">JBC Seva Dham, Eco Sector Green Belt, Chhatarpur, New Delhi - 110074</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-slate-800/80 border border-slate-700">
                <div className="p-2 rounded-sm bg-lime-400 text-slate-950 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Helpline & Volunteer Desk</p>
                  <p className="text-xs text-slate-300">+91 98765 43210 / +91 11 2345 6789</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-sm bg-slate-800/80 border border-slate-700">
                <div className="p-2 rounded-sm bg-lime-400 text-slate-950 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">Email Outreach</p>
                  <p className="text-xs text-slate-300">contact@jbcsevatrust.org / csr@jbcsevatrust.org</p>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-sm bg-lime-950/80 border border-lime-800 text-xs text-lime-300 space-y-1">
              <p className="font-black flex items-center gap-1.5 text-lime-400">
                <ShieldCheck className="w-4 h-4" />
                80G & FCRA Certified Trust
              </p>
              <p className="text-[11px] text-slate-300">
                All inquiries regarding tax exemption certificates or CSR partnerships are responded to within 24 hours.
              </p>
            </div>
          </div>

          {/* Right Form Panel (7 cols) */}
          <div className="lg:col-span-7 bg-slate-950/80 p-6 sm:p-8 rounded-sm border border-slate-800">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-lime-400 text-slate-950 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-white">Message Received!</h3>
                <p className="text-xs text-slate-300 max-w-md mx-auto">
                  Thank you, <span className="font-bold text-white">{name}</span>. Your inquiry regarding <span className="text-lime-400 font-bold">{type}</span> has been logged and synced to our cloud server. Our team will contact you shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="px-6 py-2.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">Integrated Outreach & Inquiry Form</h3>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Inquiry Type *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      'General Inquiry',
                      'Volunteer Interest',
                      'CSR / Major Donation',
                      'Event Support',
                    ].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setType(t as any)}
                        className={`py-2 px-3 rounded-sm text-xs font-bold transition-all ${
                          type === t
                            ? 'bg-lime-400 text-slate-950'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Vikram Malhotra"
                      className="w-full px-4 py-2.5 rounded-sm bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vikram@example.com"
                      className="w-full px-4 py-2.5 rounded-sm bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Phone Number (Optional)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-sm bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">Your Message / Request *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us how you would like to collaborate or ask your question..."
                    className="w-full px-4 py-2.5 rounded-sm bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-lime-400"
                  ></textarea>
                </div>

                {errorMsg && <p className="text-xs text-rose-400 font-bold">{errorMsg}</p>}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-xs flex items-center justify-center gap-2 shadow-md transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry to JBC Seva Team</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
