'use client';

import { useState, useEffect } from 'react';
import { auth, db } from '@/lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { Heart, FileText, LogOut, Loader2, ArrowLeft, Download, ShieldCheck, IndianRupee, HandHeart, Sparkles, Cloud, Users, History } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';

export default function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [donations, setDonations] = useState<any[]>([]);

  const isAdmin = user?.email === 'ravikantsoniceo@gmail.com';

  const fetchDonations = async (currentUser: User) => {
    try {
      setLoading(true);
      const isUserAdmin = currentUser.email === 'ravikantsoniceo@gmail.com';
      
      let q;
      if (isUserAdmin) {
        q = query(collection(db, 'donations'), orderBy('createdAt', 'desc'));
      } else {
        q = query(
          collection(db, 'donations'),
          where('userId', '==', currentUser.uid),
          orderBy('createdAt', 'desc')
        );
      }
      
      const querySnapshot = await getDocs(q);
      const fetchedDonations = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setDonations(fetchedDonations);
    } catch (error) {
      console.error("Error fetching donations:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        await fetchDonations(currentUser);
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  const printReceipt = (donation: any) => {
    const verificationUrl = `https://jbcsevatrust.org/verify?receipt=${donation.id}`;
    const qrCodeUrl = `https://quickchart.io/qr?text=${encodeURIComponent(verificationUrl)}&size=150&margin=1`;
    
    const content = `
      
      <div class="receipt">
        <head>
          <title>Receipt ${donation.id}</title>
          <style>
            body {
              font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
              color: #1e293b;
              padding: 40px;
              background-color: #f8fafc;
              margin: 0;
            }
            .receipt-container {
              max-width: 800px;
              margin: 0 auto;
              background: #ffffff;
              border: 2px dashed #cbd5e1;
              border-radius: 16px;
              padding: 40px;
              box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
            }
            .header {
              display: flex;
              justify-content: space-between;
              align-items: flex-start;
              border-bottom: 2px solid #f1f5f9;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .logo-section {
              display: flex;
              align-items: center;
              gap: 12px;
            }
            .logo-icon {
              width: 48px;
              height: 48px;
              background-color: #a3e635;
              border-radius: 50%;
              display: flex;
              align-items: center;
              justify-content: center;
            }
            .logo-svg {
              width: 24px;
              height: 24px;
              fill: #020617;
            }
            .brand-name {
              font-size: 24px;
              font-weight: 800;
              margin: 0;
              letter-spacing: -0.5px;
            }
            .brand-name span {
              color: #65a30d;
            }
            .brand-sub {
              font-size: 12px;
              color: #64748b;
              margin: 4px 0 0 0;
            }
            .receipt-title-box {
              text-align: right;
            }
            .receipt-title {
              display: inline-block;
              background-color: #ecfccb;
              color: #3f6212;
              padding: 4px 12px;
              border-radius: 4px;
              font-size: 12px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 1px;
              margin-bottom: 8px;
            }
            .receipt-no {
              font-family: monospace;
              font-size: 14px;
              font-weight: 700;
              color: #334155;
              margin: 0;
            }
            .content-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 24px;
              margin-bottom: 40px;
            }
            .data-group {
              margin-bottom: 4px;
            }
            .data-label {
              font-size: 11px;
              font-weight: 600;
              color: #64748b;
              text-transform: uppercase;
              margin-bottom: 4px;
            }
            .data-value {
              font-size: 15px;
              font-weight: 700;
              color: #0f172a;
              margin: 0;
            }
            .amount-value {
              font-size: 24px;
              font-weight: 800;
              color: #4d7c0f;
              margin: 0;
            }
            .qr-section {
              text-align: center;
              padding: 20px;
              background: #f8fafc;
              border-radius: 12px;
              margin-top: 20px;
            }
            .qr-image {
              width: 120px;
              height: 120px;
              border: 4px solid #ffffff;
              border-radius: 8px;
              box-shadow: 0 1px 3px rgba(0,0,0,0.1);
            }
            .qr-text {
              font-size: 11px;
              color: #64748b;
              margin-top: 12px;
              font-weight: 500;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #e2e8f0;
              display: flex;
              justify-content: space-between;
              align-items: flex-end;
            }
            .disclaimer {
              font-size: 11px;
              color: #64748b;
              max-width: 400px;
              line-height: 1.5;
            }
            .stamp-area {
              text-align: center;
            }
            .stamp-line {
              border-bottom: 1px solid #94a3b8;
              padding-bottom: 4px;
              font-size: 14px;
              font-weight: 700;
              font-style: italic;
              color: #334155;
              margin-bottom: 4px;
            }
            .stamp-text {
              font-size: 10px;
              color: #64748b;
            }
            @media print {
              body { background: white; padding: 0; }
              .receipt-container { border: 2px solid #000; box-shadow: none; border-radius: 0; }
            }
          </style>
        </head>
        <div>
          <div class="receipt-container">
            <div class="header">
              <div class="logo-section">
                <div class="logo-icon">
                  <svg class="logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </div>
                <div>
                  <h1 class="brand-name">JBC SEVA <span>TRUST</span></h1>
                  <p class="brand-sub">Regd. Public Charitable Trust • PAN: AAATJ9012E</p>
                </div>
              </div>
              <div class="receipt-title-box">
                <div class="receipt-title">Official 80G Receipt</div>
                <p class="receipt-no">ID: ${donation.id}</p>
              </div>
            </div>

            <div class="content-grid">
              <div class="data-group">
                <div class="data-label">Donor Name</div>
                <p class="data-value">${donation.donorName}</p>
              </div>
              <div class="data-group">
                <div class="data-label">Donor PAN</div>
                <p class="data-value" style="font-family: monospace;">${donation.panNumber || 'NOT PROVIDED'}</p>
              </div>
              <div class="data-group">
                <div class="data-label">Date & Time</div>
                <p class="data-value">${donation.createdAt ? new Date(donation.createdAt.toMillis()).toLocaleString() : new Date().toLocaleString()}</p>
              </div>
              <div class="data-group">
                <div class="data-label">Amount Donated</div>
                <p class="amount-value">₹${(donation.amount || 0).toLocaleString()} INR</p>
              </div>
              <div class="data-group" style="grid-column: span 2;">
                <div class="data-label">Earmarked Cause</div>
                <p class="data-value">${donation.causeTitle || donation.causeId}</p>
              </div>
            </div>

            <div class="qr-section">
              <img src="${qrCodeUrl}" alt="Verification QR Code" class="qr-image" />
              <p class="qr-text">Scan this QR code to verify the authenticity of this official 80G receipt on our secure portal.</p>
            </div>

            <div class="footer">
              <div class="disclaimer">
                This receipt qualifies for 50% deduction under Section 80G of Income Tax Act 1961.<br/>
                Registration No: TRUST/DEL/80G/2021
              </div>
              <div class="stamp-area">
                <div class="stamp-line">JBC Seva Treasurer</div>
                <div class="stamp-text">Authorized Digital Stamp</div>
              </div>
            </div>
          </div>
          <script>
            window.onload = () => setTimeout(() => window.print(), 500);
          </script>
        </div>
      </div>
    `;
    const win = window.open('', '', 'width=800,height=900');
    if (win) {
      win.document.write(content);
      win.document.close();
    }
  };

  const totalDonated = donations.reduce((sum, d) => sum + (d.amount || 0), 0);
  const successfulDonations = donations.filter(d => d.status !== 'failed');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-20">
      {/* Dashboard Header */}
      <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between shadow-sm">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-black shadow-sm group-hover:scale-105 transition-transform">
            <Heart className="w-5 h-5 fill-slate-950" />
          </div>
          <span className="font-black text-lg tracking-tight hidden sm:block">
            JBC SEVA <span className="text-lime-600 dark:text-lime-400 font-bold">TRUST</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm font-bold text-slate-600 dark:text-slate-300 hover:text-lime-600 dark:hover:text-lime-400 transition-colors flex items-center gap-1.5">
            <ArrowLeft className="w-4 h-4" /> Home
          </Link>
          {user && (
            <button onClick={handleLogout} className="text-sm flex items-center gap-1.5 px-4 py-2 rounded-sm bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-slate-700 transition-colors font-bold">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-8 pt-8">
        {loading ? (
          <div className="flex flex-col items-center justify-center py-32">
            <Loader2 className="w-10 h-10 animate-spin text-lime-500 mb-4" />
            <p className="text-slate-500 font-medium">Loading your secure dashboard...</p>
          </div>
        ) : !user ? (
          <div className="max-w-md mx-auto text-center py-20 bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden mt-10">
            <div className="p-8">
              <div className="w-20 h-20 bg-lime-100 dark:bg-lime-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="w-10 h-10 text-lime-600 dark:text-lime-400" />
              </div>
              <h1 className="text-3xl font-black leading-[1.1] mb-3">Secure Login</h1>
              <p className="text-slate-500 dark:text-slate-400 mb-8 leading-relaxed">
                Sign in to view your donation history, download 80G tax receipts, and track your impact.
              </p>
              <button onClick={handleLogin} className="w-full py-4 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black shadow-md transition-all text-lg flex items-center justify-center gap-2">
                <svg className="w-5 h-5 bg-white rounded-full p-0.5" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                Continue with Google
              </button>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 p-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 font-medium">
              Only for JBC Seva Trust registered donors and admins.
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Greeting & Admin Notice */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl sm:text-4xl font-black leading-[1.1] mb-2 tracking-tight">
                  Welcome back, {user.displayName?.split(' ')[0]}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                  {isAdmin ? 'System Administrator Dashboard.' : 'Thank you for your continued support.'}
                </p>
              </div>
              
              {isAdmin && (
                <div className="flex items-center gap-2 bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400 px-4 py-2 rounded-sm font-bold text-sm border border-rose-200 dark:border-rose-800/50">
                  <ShieldCheck className="w-4 h-4" /> Admin Access Granted
                </div>
              )}
            </div>

            {/* Quick Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
              <div className="bg-white dark:bg-slate-900 p-6 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-lime-100 dark:bg-lime-900/40 flex items-center justify-center shrink-0">
                  <IndianRupee className="w-7 h-7 text-lime-600 dark:text-lime-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-1">
                    {isAdmin ? 'Total System Donations' : 'Your Total Impact'}
                  </p>
                  <p className="text-3xl font-black leading-[1.1] text-slate-900 dark:text-white">
                    ₹{totalDonated.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center shrink-0">
                  <HandHeart className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-1">
                    {isAdmin ? 'Total Contributions' : 'Contributions Made'}
                  </p>
                  <p className="text-3xl font-black leading-[1.1] text-slate-900 dark:text-white">
                    {successfulDonations.length}
                  </p>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 p-6 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm flex items-center gap-5">
                <div className="w-14 h-14 rounded-full bg-purple-100 dark:bg-purple-900/40 flex items-center justify-center shrink-0">
                  <History className="w-7 h-7 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] mb-1">Latest Activity</p>
                  <p className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                    {donations.length > 0 && donations[0].createdAt ? format(donations[0].createdAt.toDate(), 'MMM d, yyyy') : 'N/A'}
                  </p>
                </div>
              </div>
            </div>

            {/* Admin Controls Panel */}
            {isAdmin && (
              <div className="bg-slate-900 dark:bg-slate-950 p-6 rounded-sm border border-slate-800 text-white shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-10">
                  <ShieldCheck className="w-32 h-32" />
                </div>
                <h2 className="text-xl font-black mb-2 relative z-10">System Administration</h2>
                <p className="text-slate-400 text-sm mb-6 max-w-xl relative z-10">
                  As an admin, you have access to full ledger data and system management tools. These tools are hidden from standard public users.
                </p>
                <div className="flex flex-wrap gap-4 relative z-10">
                  <Link href="/" className="px-5 py-3 bg-lime-500 hover:bg-lime-400 text-slate-950 font-bold rounded-sm flex items-center gap-2 transition-colors">
                    <Cloud className="w-4 h-4" /> Open Cloud Ledger on Home
                  </Link>
                  <Link href="/" className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-sm flex items-center gap-2 transition-colors border border-white/10">
                    <Sparkles className="w-4 h-4" /> Open SEO Inspector on Home
                  </Link>
                </div>
              </div>
            )}

            {/* Ledger List */}
            <div className="bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
              <div className="px-6 py-5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20 flex items-center justify-between">
                <h2 className="font-bold text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5 text-lime-500" /> 
                  {isAdmin ? 'Global Donation Ledger' : 'Your Donation Ledger'}
                </h2>
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-sm text-xs font-bold text-slate-600 dark:text-slate-300">
                  {donations.length} Records
                </span>
              </div>
              
              <div className="p-0 overflow-x-auto">
                {donations.length === 0 ? (
                  <div className="p-16 text-center">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart className="w-8 h-8 text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-medium text-lg">No records found.</p>
                    {!isAdmin && (
                      <Link href="/" className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold rounded-sm transition-colors">
                        Make a Donation <ArrowLeft className="w-4 h-4 rotate-180" />
                      </Link>
                    )}
                  </div>
                ) : (
                  <table className="w-full text-left border-collapse min-w-[800px]">
                    <thead>
                      <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                        <th className="p-4 pl-6 text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Date & ID</th>
                        {isAdmin && <th className="p-4 text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Donor</th>}
                        <th className="p-4 text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Cause</th>
                        <th className="p-4 text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Amount</th>
                        <th className="p-4 text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Status</th>
                        <th className="p-4 pr-6 text-xs font-black text-slate-500 uppercase tracking-[0.2em] text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {donations.map((d) => (
                        <tr key={d.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors group">
                          <td className="p-4 pl-6 align-middle">
                            <p className="font-bold text-slate-900 dark:text-white">
                              {d.createdAt ? format(d.createdAt.toDate(), 'MMM d, yyyy') : 'Processing...'}
                            </p>
                            <p className="text-xs font-mono text-slate-400 mt-1">{d.id.substring(0, 8)}...</p>
                          </td>
                          {isAdmin && (
                            <td className="p-4 align-middle">
                              <p className="font-bold text-slate-900 dark:text-white">{d.donorName || 'Anonymous'}</p>
                              <p className="text-xs text-slate-500 font-mono">{d.panNumber || 'NO PAN'}</p>
                            </td>
                          )}
                          <td className="p-4 align-middle">
                            <span className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                              {d.causeId}
                            </span>
                          </td>
                          <td className="p-4 align-middle">
                            <p className="font-black text-lg text-lime-600 dark:text-lime-400">₹{(d.amount || 0).toLocaleString()}</p>
                          </td>
                          <td className="p-4 align-middle">
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-black uppercase tracking-wide
                              ${d.status === 'completed' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 
                                d.status === 'pending' ? 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' : 
                                'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400'}`}>
                              <span className={`w-1.5 h-1.5 rounded-full ${d.status === 'completed' ? 'bg-emerald-500' : d.status === 'pending' ? 'bg-amber-500' : 'bg-rose-500'}`}></span>
                              {d.status}
                            </span>
                          </td>
                          <td className="p-4 pr-6 align-middle text-right">
                            <button
                              onClick={() => printReceipt(d)}
                              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold rounded-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-lime-500 hover:text-lime-600 dark:hover:text-lime-400 shadow-sm transition-all group-hover:shadow-md"
                            >
                              <Download className="w-4 h-4" /> 80G Receipt
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
