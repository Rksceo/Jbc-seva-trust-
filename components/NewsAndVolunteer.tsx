'use client';

import { useState } from 'react';
import { NEWS_AND_DRIVES, NewsItem, saveVolunteerRegistration } from '@/lib/data';
import { Calendar, MapPin, Users, CheckCircle2, ArrowUpRight, X, Sparkles, UserPlus, Newspaper } from 'lucide-react';

interface NewsAndVolunteerProps {
  onOpenVolunteerModalWithDrive?: (driveTitle?: string) => void;
}

export default function NewsAndVolunteer({ onOpenVolunteerModalWithDrive }: NewsAndVolunteerProps) {
  const [selectedDriveTitle, setSelectedDriveTitle] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Registration Form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interestArea, setInterestArea] = useState('Green Eco Tree Plantation');
  const [availability, setAvailability] = useState('Weekends');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const volunteerDrives = NEWS_AND_DRIVES.filter((item) => item.isVolunteerDrive);
  const pressNews = NEWS_AND_DRIVES.filter((item) => !item.isVolunteerDrive);

  const handleOpenRegistration = (title?: string) => {
    if (title) {
      setSelectedDriveTitle(title);
      setInterestArea(title);
    }
    setIsModalOpen(true);
    setIsSuccess(false);
    setErrorMsg('');
  };

  const handleSubmitVolunteer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !city.trim()) {
      setErrorMsg('Please fill in your name, email, phone, and city.');
      return;
    }

    saveVolunteerRegistration({
      fullName,
      email,
      phone,
      interestArea,
      availability,
      city,
      notes,
    });

    setIsSuccess(true);
    setErrorMsg('');
  };

  return (
    <section id="news" className="py-16 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-lime-700 dark:text-lime-400 bg-lime-100 dark:bg-lime-950/80 px-3 py-1 rounded-sm border border-lime-200 dark:border-lime-800">
          Get Involved & Latest News
        </span>
        <h2 className="text-3xl sm:text-4xl font-black leading-[1.1] text-slate-900 dark:text-white mt-3 tracking-tight">
          Upcoming Volunteer Drives & Press Highlights
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
          Lend your hands and heart to our weekend eco drives, old age home visits, and wedding support events.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Upcoming Volunteer Drives (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-lime-600 dark:text-lime-400" />
              <span>Upcoming Volunteer Opportunities</span>
            </h3>

            <button
              onClick={() => handleOpenRegistration()}
              className="text-xs font-bold text-lime-700 dark:text-lime-400 hover:underline flex items-center gap-1"
            >
              General Registration <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-4">
            {volunteerDrives.map((drive) => {
              const spotsLeft = (drive.spotsTotal || 30) - (drive.spotsFilled || 0);
              const filledPct = Math.round(((drive.spotsFilled || 0) / (drive.spotsTotal || 30)) * 100);

              return (
                <div
                  key={drive.id}
                  className="bg-white dark:bg-slate-900 rounded-sm p-5 border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-[11px] font-bold text-lime-700 dark:text-lime-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{drive.eventDate}</span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-lime-700 dark:group-hover:text-lime-400 transition-colors">
                      {drive.title}
                    </h4>

                    <p className="text-xs text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span>{drive.location}</span>
                    </p>

                    {/* Spots progress */}
                    <div className="pt-2 max-w-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-500 font-bold mb-1">
                        <span>{drive.spotsFilled} / {drive.spotsTotal} Volunteer Slots Registered</span>
                        <span className="text-lime-600 dark:text-lime-400 font-bold">{spotsLeft} spots left</span>
                      </div>
                      <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-sm h-1.5 overflow-hidden">
                        <div
                          className="bg-lime-500 h-1.5 rounded-sm"
                          style={{ width: `${filledPct}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => handleOpenRegistration(drive.title)}
                    className="w-full sm:w-auto px-4 py-2.5 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-xs flex items-center justify-center gap-1.5 shrink-0 shadow-xs transition-all hover:scale-105"
                  >
                    <span>Register to Join</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Press Releases & News (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
            <Newspaper className="w-5 h-5 text-lime-600 dark:text-lime-400" />
            <span>News & Press Releases</span>
          </h3>

          <div className="space-y-4">
            {pressNews.map((news) => (
              <div
                key={news.id}
                className="bg-white dark:bg-slate-900 rounded-sm p-5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-sm">
                    {news.category}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium">{news.date}</span>
                </div>

                <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {news.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                  {news.summary}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Volunteer Registration Form Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
          <div className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-sm border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden my-auto p-6 space-y-5">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-lime-400 text-slate-950 flex items-center justify-center font-bold">
                  <UserPlus className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-black text-base text-slate-900 dark:text-white">
                    Join JBC Seva Volunteer Brigade
                  </h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Be the change in your local community
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-sm bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {isSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  Registration Successful!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-sm mx-auto">
                  Thank you, <span className="font-bold text-slate-900 dark:text-white">{fullName}</span>! Our volunteer coordinator will reach out via WhatsApp/Email with event coordinates and guidelines.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="mt-4 px-6 py-2.5 rounded-sm bg-lime-400 text-slate-950 font-bold text-xs"
                >
                  Close Window
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitVolunteer} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-lime-500"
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
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="priya@example.com"
                      className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-lime-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-lime-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Primary Interest Area *
                    </label>
                    <select
                      value={interestArea}
                      onChange={(e) => setInterestArea(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none"
                    >
                      <option value="Green Eco Tree Plantation">Green Eco Tree Plantation</option>
                      <option value="Anand Dham Senior Companion">Anand Dham Senior Companion</option>
                      <option value="Girl Marriage & Skill Event">Girl Marriage & Skill Event</option>
                      <option value="Child Teaching & Mentorship">Child Teaching & Mentorship</option>
                      <option value="General Event Operations">General Event Operations</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      City / Location *
                    </label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. New Delhi / Chhatarpur"
                      className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none focus:border-lime-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Availability
                  </label>
                  <select
                    value={availability}
                    onChange={(e) => setAvailability(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs focus:outline-none"
                  >
                    <option value="Weekends Only">Weekends Only</option>
                    <option value="Weekdays">Weekdays</option>
                    <option value="Flexible / On-Call">Flexible / On-Call</option>
                  </select>
                </div>

                {errorMsg && <p className="text-xs text-rose-500 font-bold">{errorMsg}</p>}

                <button
                  type="submit"
                  className="w-full py-3 rounded-sm bg-lime-400 hover:bg-lime-300 text-slate-950 font-black text-xs shadow-md transition-all mt-2"
                >
                  Submit Volunteer Application
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
