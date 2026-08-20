'use client';

import { useState } from 'react';
import { 
  X, 
  Heart, 
  ShieldCheck, 
  QrCode, 
  CreditCard, 
  Building2, 
  CheckCircle2, 
  Download, 
  Printer, 
  Lock, 
  Sparkles, 
  Trees, 
  Users, 
  GraduationCap,
  ArrowRight
} from 'lucide-react';
import { INITIAL_CAUSES, DonationRecord } from '@/lib/data';
import { auth, db } from '@/lib/firebase';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

interface DonationPortalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedCauseId?: string;
  onDonationSuccess?: (record: DonationRecord) => void;
}

export default function DonationPortal({
  isOpen,
  onClose,
  selectedCauseId,
  onDonationSuccess,
}: DonationPortalProps) {
  const [causeId, setCauseId] = useState<string>(selectedCauseId || INITIAL_CAUSES[0].id);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedAmount, setSelectedAmount] = useState<number>(2500);
  const [customAmount, setCustomAmount] = useState<string>('');
  
  // Form fields
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [panNumber, setPanNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  
  // Dummy Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Processing & Receipt States
  const [step, setStep] = useState<'amount' | 'details' | 'payment' | 'processing' | 'receipt'>('amount');
  const [receiptRecord, setReceiptRecord] = useState<DonationRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const activeCause = INITIAL_CAUSES.find((c) => c.id === causeId) || INITIAL_CAUSES[0];
  const finalAmount = customAmount ? parseFloat(customAmount) || 0 : selectedAmount;

  const handleNextToDetails = () => {
    if (finalAmount <= 0) {
      setErrorMsg('Please select or enter a valid donation amount.');
      return;
    }
    setErrorMsg('');
    setStep('details');
  };

  const handleNextToPayment = () => {
    if (!donorName.trim() || !donorEmail.trim() || !donorPhone.trim()) {
      setErrorMsg('Please fill in your name, email, and phone number.');
      return;
    }
    if (!donorEmail.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setStep('payment');
  };

  const handleProcessPayment = async () => {
    if (paymentMethod === 'card' && (!cardNumber || !cardExpiry || !cardCvv)) {
      setErrorMsg('Please fill in card details.');
      return;
    }
    setErrorMsg('');
    setStep('processing');

    try {
      let user = auth.currentUser;
      if (!user) {
        const provider = new GoogleAuthProvider();
        const cred = await signInWithPopup(auth, provider);
        user = cred.user;
      }

      // Save to Firestore
      const docRef = await addDoc(collection(db, 'donations'), {
        userId: user.uid,
        amount: finalAmount,
        causeId: activeCause.id,
        donorName: donorName,
        panNumber: panNumber || 'NOT_PROVIDED',
        status: 'pending',
        createdAt: serverTimestamp()
      });

      setTimeout(() => {
        const record = {
          id: docRef.id,
          receiptNumber: `JBC/80G/2026/${Math.floor(1000 + Math.random() * 9000)}`,
          transactionHash: `TXN-0x${Math.random().toString(16).substring(2, 12)}`,
          donorName,
          amount: finalAmount,
          causeTitle: activeCause.title,
          timestamp: new Date().toISOString(),
          panNumber: panNumber || 'NOT_PROVIDED',
        } as any;

        setReceiptRecord(record);
        setStep('receipt');
        if (onDonationSuccess) {
          onDonationSuccess(record);
        }
      }, 1500);
    } catch (e) {
      console.error(e);
      setErrorMsg("Authentication required or payment failed.");
      setStep('payment');
    }
  };

  const getImpactMessage = (amt: number, category: string) => {
    if (category === 'eco') {
      const trees = Math.floor(amt / 100);
      return `Your ₹${amt.toLocaleString()} funds planting, geotagging, and 3-year organic care for ${trees > 0 ? trees : 5} native fruit & shade trees.`;
    }
    if (category === 'elder') {
      if (amt >= 5000) return `Your ₹${amt.toLocaleString()} provides 1 full month of dignified shelter, specialized nursing, 3 daily meals, and doctor checkups for a senior at Anand Dham.`;
      if (amt >= 2500) return `Your ₹${amt.toLocaleString()} funds 15 days of warm meals, physiotherapy, and medicines for an elder resident.`;
      return `Your ₹${amt.toLocaleString()} sponsors hot nutritious meals and essential daily hygiene supplies for our elderly residents.`;
    }
    if (category === 'marriage') {
      if (amt >= 10000) return `Your ₹${amt.toLocaleString()} gifts a complete household startup kit, bridal trousseau, and a heavy-duty sewing machine for independent livelihood.`;
      return `Your ₹${amt.toLocaleString()} helps sponsor marriage ceremony essentials and skill starter kits for underprivileged daughters.`;
    }
    if (amt >= 5000) return `Your ₹${amt.toLocaleString()} provides 2 children with school uniforms, backpacks, textbook sets, and 1 year of digital evening classes.`;
    return `Your ₹${amt.toLocaleString()} provides school bags, stationery kits, and protein-rich breakfast meals for underprivileged students.`;
  };

  const presetAmounts = [500, 1000, 2500, 5000, 10000];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold">
              <Heart className="w-4 h-4 fill-slate-950" />
            </div>
            <div>
              <h3 className="font-black text-base text-white tracking-tight">
                JBC SEVA TRUST • Official Donation Portal
              </h3>
              <p className="text-[11px] text-lime-400 font-medium">
                100% Tax Exempt under 80G • Instant Receipt
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-sm bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">

          {/* STEP 1: Amount & Cause Selection */}
          {step === 'amount' && (
            <div className="space-y-6">
              {/* Cause Selection Pills */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">
                  Select Cause / Initiative
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {INITIAL_CAUSES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setCauseId(c.id)}
                      className={`p-3 rounded-sm border text-left transition-all flex items-start gap-3 ${
                        causeId === c.id
                          ? 'border-lime-500 bg-lime-50 dark:bg-lime-950/60 ring-2 ring-lime-400'
                          : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                      }`}
                    >
                      <div className={`p-2 rounded-sm shrink-0 ${causeId === c.id ? 'bg-lime-400 text-slate-950' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
                        {c.category === 'eco' && <Trees className="w-4 h-4" />}
                        {c.category === 'elder' && <Heart className="w-4 h-4" />}
                        {c.category === 'marriage' && <Users className="w-4 h-4" />}
                        {c.category === 'education' && <GraduationCap className="w-4 h-4" />}
                      </div>
                      <div className="overflow-hidden">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{c.title}</p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1">{c.badge}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Cause Impact Progress Bar */}
              <div className="p-4 rounded-sm bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white mb-1.5">
                  <span>{activeCause.title}</span>
                  <span className="text-lime-600 dark:text-lime-400">
                    ₹{activeCause.raisedAmount.toLocaleString()} / ₹{activeCause.targetAmount.toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-sm h-2 overflow-hidden">
                  <div
                    className="bg-lime-500 h-2 rounded-sm transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.round((activeCause.raisedAmount / activeCause.targetAmount) * 100))}%` }}
                  ></div>
                </div>
              </div>

              {/* Frequency Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">
                  Donation Frequency
                </label>
                <div className="grid grid-cols-2 gap-2 bg-slate-100 dark:bg-slate-800 p-1 rounded-sm">
                  <button
                    type="button"
                    onClick={() => setFrequency('one-time')}
                    className={`py-2 text-xs font-bold rounded-sm transition-all ${
                      frequency === 'one-time'
                        ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    One-Time Gift
                  </button>
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`py-2 text-xs font-bold rounded-sm transition-all ${
                      frequency === 'monthly'
                        ? 'bg-lime-400 text-slate-950 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    Monthly Seva Supporter
                  </button>
                </div>
              </div>

              {/* Amount Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400 mb-2">
                  Select Amount (INR ₹)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 mb-3">
                  {presetAmounts.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSelectedAmount(amt);
                        setCustomAmount('');
                      }}
                      className={`py-2.5 rounded-sm font-black text-sm border transition-all ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-lime-400 text-slate-950 border-lime-500 shadow-xs'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-lime-400'
                      }`}
                    >
                      ₹{amt.toLocaleString()}
                    </button>
                  ))}
                </div>

                {/* Custom Amount Input */}
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-400">
                    ₹
                  </span>
                  <input
                    type="number"
                    value={customAmount}
                    onChange={(e) => {
                      setCustomAmount(e.target.value);
                      setSelectedAmount(0);
                    }}
                    placeholder="Enter custom amount (e.g. 15000)"
                    className="w-full pl-8 pr-4 py-3 rounded-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white font-bold text-sm focus:outline-none focus:border-lime-500"
                  />
                </div>
              </div>

              {/* Impact Callout Box */}
              {finalAmount > 0 && (
                <div className="p-3.5 rounded-sm bg-lime-100/80 dark:bg-lime-950/60 border border-lime-300 dark:border-lime-800 flex items-center gap-2 text-xs font-medium text-slate-900 dark:text-lime-300">
                  <Sparkles className="w-4 h-4 text-lime-600 dark:text-lime-400 shrink-0" />
                  <span>{getImpactMessage(finalAmount, activeCause.category)}</span>
                </div>
              )}

              {errorMsg && (
                <p className="text-xs text-rose-500 font-bold">{errorMsg}</p>
              )}

              <button
                type="button"
                onClick={handleNextToDetails}
                className="w-full py-3.5 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <span>Proceed to Donor Information</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* STEP 2: Donor Details */}
          {step === 'details' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Donor Details & 80G Tax Exemption</h4>
                <span className="text-xs font-bold text-lime-600 dark:text-lime-400 bg-lime-100 dark:bg-lime-950 px-2.5 py-1 rounded-sm">
                  Amount: ₹{finalAmount.toLocaleString()}
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="e.g. Ramesh Chandra"
                  className="w-full px-4 py-2.5 rounded-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-lime-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    placeholder="ramesh@example.com"
                    className="w-full px-4 py-2.5 rounded-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-lime-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Mobile Phone *
                  </label>
                  <input
                    type="tel"
                    required
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2.5 rounded-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:outline-none focus:border-lime-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  PAN Number (Optional - Required for 80G Tax Exemption Certificate)
                </label>
                <input
                  type="text"
                  value={panNumber}
                  onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
                  maxLength={10}
                  placeholder="ABCDE1234F"
                  className="w-full px-4 py-2.5 rounded-sm bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm font-mono tracking-wider uppercase focus:outline-none focus:border-lime-500"
                />
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                  Providing your PAN ensures your tax exemption certificate can be claimed directly with the Income Tax Department.
                </p>
              </div>

              {errorMsg && (
                <p className="text-xs text-rose-500 font-bold">{errorMsg}</p>
              )}

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('amount')}
                  className="w-1/3 py-3 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm"
                >
                  Back
                </button>

                <button
                  type="button"
                  onClick={handleNextToPayment}
                  className="w-2/3 py-3 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-sm flex items-center justify-center gap-1.5 shadow-md"
                >
                  <span>Select Payment Method</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Payment Method & Details */}
          {step === 'payment' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">Secure Payment Option</h4>
                <div className="flex items-center gap-1 text-xs text-slate-500 font-medium">
                  <Lock className="w-3.5 h-3.5 text-lime-500" />
                  256-bit Encrypted
                </div>
              </div>

              {/* Tabs */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'upi'
                      ? 'border-lime-500 bg-lime-50 dark:bg-lime-950/60 ring-2 ring-lime-400'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <QrCode className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">UPI / QR</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'card'
                      ? 'border-lime-500 bg-lime-50 dark:bg-lime-950/60 ring-2 ring-lime-400'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <CreditCard className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">Card</span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`p-3 rounded-sm border text-center transition-all flex flex-col items-center gap-1 ${
                    paymentMethod === 'netbanking'
                      ? 'border-lime-500 bg-lime-50 dark:bg-lime-950/60 ring-2 ring-lime-400'
                      : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <Building2 className="w-5 h-5 text-lime-600 dark:text-lime-400" />
                  <span className="text-xs font-bold text-slate-900 dark:text-white">NetBanking</span>
                </button>
              </div>

              {/* UPI Tab */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-sm bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 text-center space-y-3">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                    Scan with GPay, PhonePe, Paytm, BHIM or any UPI App
                  </p>
                  
                  {/* Generated QR Placeholder */}
                  <div className="w-36 h-36 mx-auto bg-white p-2 rounded-sm shadow-inner border border-slate-200 flex flex-col items-center justify-center">
                    <QrCode className="w-24 h-24 text-slate-900" />
                    <span className="text-[10px] font-mono text-slate-600 font-bold mt-1">jbcseva@upi</span>
                  </div>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    Or click below to simulate instant payment verification.
                  </p>
                </div>
              )}

              {/* Card Tab */}
              {paymentMethod === 'card' && (
                <div className="space-y-3 p-4 rounded-sm bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Card Number
                    </label>
                    <input
                      type="text"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4111 2222 3333 4444"
                      className="w-full px-4 py-2 rounded-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        MM / YY
                      </label>
                      <input
                        type="text"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="12/28"
                        className="w-full px-4 py-2 rounded-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        CVV
                      </label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="***"
                        className="w-full px-4 py-2 rounded-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* NetBanking Tab */}
              {paymentMethod === 'netbanking' && (
                <div className="p-4 rounded-sm bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                    Select Your Bank
                  </label>
                  <select className="w-full px-4 py-2.5 rounded-sm bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs font-medium focus:outline-none">
                    <option>State Bank of India (SBI)</option>
                    <option>HDFC Bank</option>
                    <option>ICICI Bank</option>
                    <option>Axis Bank</option>
                    <option>Punjab National Bank</option>
                    <option>Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {errorMsg && (
                <p className="text-xs text-rose-500 font-bold">{errorMsg}</p>
              )}

              <div className="flex flex-col gap-2 pt-2">
                <p className="text-center text-[11px] text-slate-500 font-medium">You will be asked to sign in securely with Google to complete your donation and access your dashboard receipts.</p>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setStep('details')}
                    className="w-1/3 py-3 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-sm"
                  >
                    Back
                  </button>

                  <button
                    type="button"
                    onClick={handleProcessPayment}
                    className="w-2/3 py-3 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-sm flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Complete Payment ₹{finalAmount.toLocaleString()}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Processing Animation */}
          {step === 'processing' && (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-lime-100 dark:bg-lime-950 text-lime-600 dark:text-lime-400 flex items-center justify-center animate-spin">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-black text-slate-900 dark:text-white">
                Verifying Transaction & Issuing 80G Certificate...
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                Connecting securely with gateway servers and syncing record to encrypted cloud backup storage.
              </p>
            </div>
          )}

          {/* STEP 5: Official 80G Tax Exemption Receipt Modal View */}
          {step === 'receipt' && receiptRecord && (
            <div className="space-y-4">
              <div className="p-3 rounded-sm bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800 text-center text-emerald-800 dark:text-emerald-300 text-xs font-black flex items-center justify-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Donation Successful & Backed Up to Cloud Server!</span>
              </div>

              {/* Printable Official Tax Certificate Card */}
              <div id="tax-receipt-certificate" className="p-6 bg-amber-50/40 dark:bg-slate-950 rounded-sm border-2 border-dashed border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 space-y-4">
                
                {/* Certificate Header */}
                <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div>
                    <h2 className="font-black text-base text-slate-900 dark:text-white tracking-tight">
                      JBC SEVA TRUST
                    </h2>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400">
                      Regd. Public Charitable Trust • Reg No: TRUST/DEL/80G/2021
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      PAN: AAATJ9012E • 80G Exemption Approval Order
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-lime-800 dark:text-lime-400 bg-lime-100 dark:bg-lime-950 px-2 py-0.5 rounded">
                      Official Receipt
                    </span>
                    <p className="text-xs font-mono font-bold mt-1 text-slate-700 dark:text-slate-300">
                      {receiptRecord.receiptNumber}
                    </p>
                  </div>
                </div>

                {/* Certificate Details Grid */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Donor Name</span>
                    <p className="font-bold text-slate-900 dark:text-white">{receiptRecord.donorName}</p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Donor PAN</span>
                    <p className="font-mono font-bold text-slate-900 dark:text-white">{receiptRecord.panNumber}</p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Amount Donated</span>
                    <p className="text-base font-black text-lime-700 dark:text-lime-400">
                      ₹{receiptRecord.amount.toLocaleString()} INR
                    </p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Earmarked Cause</span>
                    <p className="font-bold text-slate-900 dark:text-white truncate">{receiptRecord.causeTitle}</p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Transaction Reference</span>
                    <p className="font-mono text-[11px] text-slate-700 dark:text-slate-300">{receiptRecord.transactionHash}</p>
                  </div>

                  <div>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400 block font-bold">Date & Time</span>
                    <p className="text-[11px] text-slate-700 dark:text-slate-300">
                      {new Date(receiptRecord.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Footnote & Stamp */}
                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                  <p className="max-w-xs">
                    This receipt qualifies for 50% deduction under Section 80G of Income Tax Act 1961.
                  </p>

                  <div className="text-center font-serif text-slate-800 dark:text-slate-200">
                    <div className="border-b border-slate-400 pb-0.5 text-xs italic font-bold">
                      JBC Seva Treasurer
                    </div>
                    <span className="text-[9px]">Authorized Digital Stamp</span>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-3 rounded-sm bg-slate-900 text-white hover:bg-slate-800 font-bold text-xs flex items-center justify-center gap-2"
                >
                  <Printer className="w-4 h-4 text-lime-400" />
                  <span>Print Receipt / Save PDF</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-6 py-3 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-xs"
                >
                  Done
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
