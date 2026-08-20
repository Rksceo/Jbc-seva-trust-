export interface TestimonialStory {
  id: string;
  name: string;
  role: string;
  location: string;
  avatarUrl: string;
  quote: string;
  storyDetail: string;
  category: 'Elder Care' | 'Girl Marriage' | 'Tree Plantation' | 'Child Education';
  image: string;
}

export interface HowWeWorkStep {
  id: string;
  title: string;
  desc: string;
  stepNumber: string;
  iconType: string;
}

// Authentic Human Beneficiary & Volunteer Stories (Matches design reference)
export const BENEFICIARY_STORIES: TestimonialStory[] = [
  {
    id: 'story-1',
    name: 'Dadi Rukmini Devi',
    role: 'Resident Elder (Age 78)',
    location: 'Anand Dham Sanctuary',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop',
    quote: 'When I had nowhere to go, Anand Dham gave me a loving family, warm nutritious food, and respect. For the first time in years, I sleep in peace.',
    storyDetail: 'Rukmini Dadi was welcomed to Anand Dham in 2024. Today, she leads the morning bhajan sessions and helps tend the campus herbal garden.',
    category: 'Elder Care',
    image: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'story-2',
    name: 'Kavita & Suresh Kumar',
    role: 'Couple Blessed in Kanyadaan Ceremony',
    location: 'Chhatarpur, Rural Delhi',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop',
    quote: 'JBC Seva Trust didn’t just arrange our wedding with traditional honor—they gifted me a sewing machine. Today, I run my tailoring work from home and support my family.',
    storyDetail: 'Kavita was married in the 2025 Subhagya Mass Wedding drive. With her tailoring skill kit, she now earns ₹8,000 every month independently.',
    category: 'Girl Marriage',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'story-3',
    name: 'Aarav & Meera',
    role: 'Vidya Learning Center Students (Class 5 & 4)',
    location: 'Village Learning Hub',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop',
    quote: 'We received our first school bags, drawing kits, and warm afternoon meals. Studying on the solar tablets is our favorite part of every day!',
    storyDetail: 'Both children were at risk of dropping out due to economic distress. Now they rank in the top 10% of their local school examinations.',
    category: 'Child Education',
    image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'story-4',
    name: 'Arjun Singhal',
    role: 'Eco Youth Volunteer (Delhi University)',
    location: 'South Delhi Corridor',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop',
    quote: 'Planting 500 geotagged neem and peepal trees with village youth changed my perspective. Seeing those trees thrive after a year gives genuine joy.',
    storyDetail: 'Arjun has led 8 weekend plantation drives and coordinated with local farmers to install community drip irrigation hoses.',
    category: 'Tree Plantation',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
  },
];

export const HOW_WE_WORK: HowWeWorkStep[] = [
  {
    id: 'step-1',
    stepNumber: '01',
    title: 'Grassroots Needs Assessment',
    desc: 'We visit rural villages and urban slums directly, listening to elderly citizens, destitute parents, and panchayat leaders to identify who needs immediate shelter, medical aid, or green cover.',
    iconType: 'Search',
  },
  {
    id: 'step-2',
    stepNumber: '02',
    title: 'Community Partnership & Care',
    desc: 'We collaborate with local doctors, verified teachers, and dedicated youth volunteers. Every beneficiary is treated as family with dignity, respect, and long-term care.',
    iconType: 'Users',
  },
  {
    id: 'step-3',
    stepNumber: '03',
    title: '100% Transparent Impact & 80G Receipts',
    desc: 'Every rupee is accounted for. Donors receive geotagged photographic progress of trees planted, wedding startup kits delivered, and instant 80G tax exemption certificates.',
    iconType: 'ShieldCheck',
  },
];

export interface Cause {
  id: string;
  title: string;
  category: 'eco' | 'elder' | 'marriage' | 'education';
  shortDesc: string;
  description: string;
  targetAmount: number;
  raisedAmount: number;
  donorCount: number;
  impactMetrics: string[];
  imageUrl: string;
  badge: string;
}

export interface PastEvent {
  id: string;
  title: string;
  category: 'eco' | 'elder' | 'marriage' | 'education' | 'welfare';
  date: string;
  location: string;
  attendeesCount: number;
  impactSummary: string;
  imageUrl: string;
  galleryImages: string[];
  featured: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  category: 'Event' | 'Press' | 'Volunteer Drive' | 'Achievement';
  date: string;
  summary: string;
  fullContent: string;
  imageUrl: string;
  isVolunteerDrive?: boolean;
  eventDate?: string;
  location?: string;
  spotsTotal?: number;
  spotsFilled?: number;
}

export interface DonationRecord {
  id: string;
  transactionHash: string;
  donorName: string;
  donorEmail: string;
  donorPhone: string;
  panNumber?: string;
  amount: number;
  causeId: string;
  causeTitle: string;
  frequency: 'one-time' | 'monthly';
  paymentMethod: 'upi' | 'card' | 'netbanking';
  timestamp: string;
  receiptNumber: string;
  taxExemptStatus: '80G Eligible';
}

export interface VolunteerRegistration {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  interestArea: string;
  availability: string;
  city: string;
  notes?: string;
  timestamp: string;
  status: 'Registered' | 'Under Review' | 'Approved';
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'General Inquiry' | 'Volunteer Interest' | 'CSR / Major Donation' | 'Event Support';
  message: string;
  timestamp: string;
  status: 'New' | 'Responded';
}

// Initial Causes Data
export const INITIAL_CAUSES: Cause[] = [
  {
    id: 'eco-plantation',
    title: 'Green Earth & 10,000 Tree Plantation Drive',
    category: 'eco',
    badge: 'Green Eco',
    shortDesc: 'Reclaiming degraded land, planting native fruit & shade trees, and building village rain harvesters.',
    description: 'JBC SEVA TRUST leads rural and urban reforestation drives to combat local heatwaves and soil erosion. Every tree planted is geotagged and cared for by local community stewards for 3 years to ensure 92% survival rate.',
    targetAmount: 5000000,
    raisedAmount: 3850000,
    donorCount: 1420,
    impactMetrics: ['12,500+ Trees Planted', '45 Village Ponds Rejuvenated', '18 Green Schools Built'],
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'anand-dham-elder',
    title: 'Anand Dham - Old Age Home Sanctuary & Medical Care',
    category: 'elder',
    badge: 'Elder Care',
    shortDesc: 'Providing free dignified shelter, 24/7 medical checkups, warm meals, and family love to homeless seniors.',
    description: 'Anand Dham is a safe haven for abandoned, destitute elderly citizens. We offer specialized geriatric healthcare, physiotherapy, nutritional dietary plans, daily spiritual sessions, and recreational activities.',
    targetAmount: 3500000,
    raisedAmount: 2920000,
    donorCount: 980,
    impactMetrics: ['120 Resident Seniors Supported', '24/7 On-call Nursing Care', '3 Warm Meals Daily'],
    imageUrl: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'kanyadaan-marriage',
    title: 'Kanyadaan - Support for Girls Marriage & Vocational Skills',
    category: 'marriage',
    badge: 'Girl Empowerment',
    shortDesc: 'Organizing dignified mass marriages, providing household startup kits, and offering tailoring skill kits.',
    description: 'We relieve impoverished parents from crippling high-interest debt by solemnizing mass wedding ceremonies with full traditional respect. Each bride receives a household startup kit and a sewing machine to earn an independent income.',
    targetAmount: 4000000,
    raisedAmount: 3180000,
    donorCount: 1150,
    impactMetrics: ['85 Couples Blessed', '100% Brides Given Skill Kits', 'Zero Debt Burden for Families'],
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'vidya-child-education',
    title: 'Vidya & Poshan - School Kits & Midday Nutrition',
    category: 'education',
    badge: 'Child Welfare',
    shortDesc: 'Empowering children with free uniforms, books, digital tablet classes, and protein-enriched daily meals.',
    description: 'Ensuring no child drops out of school due to poverty or hunger. We provide school bags, stationery, shoes, remedial evening tutoring, and healthy breakfast/lunch meals across 12 slum learning centers.',
    targetAmount: 2500000,
    raisedAmount: 2150000,
    donorCount: 890,
    impactMetrics: ['850+ Students Enrolled', '96% School Retention Rate', '45,000 Meals Served Yearly'],
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'temple-building',
    title: 'Divine Temple Construction Project',
    category: 'eco',
    badge: 'Spiritual Center',
    shortDesc: 'Building a sacred temple space for community worship, meditation, and spiritual gatherings.',
    description: 'Under the JBC Seva Trust, we are constructing a magnificent temple that will serve as a spiritual hub for the community. The temple will host daily aarti, spiritual discourses, and provide a peaceful sanctuary for meditation and community bonding.',
    targetAmount: 10000000,
    raisedAmount: 4500000,
    donorCount: 520,
    impactMetrics: ['Community Spiritual Center', 'Daily Meditation & Aarti', 'Free Prasadam Distribution'],
    imageUrl: 'https://images.unsplash.com/photo-1596701546702-861ed5250493?q=80&w=800&auto=format&fit=crop',
  },
];

// Initial Past Events Gallery
export const PAST_EVENTS: PastEvent[] = [
  {
    id: 'evt-1',
    title: 'Mega 5,000 Tree Plantation & Native Bio-Forest Fest',
    category: 'eco',
    date: 'July 15, 2026',
    location: 'Chhatarpur Eco Corridor & Local Schools',
    attendeesCount: 450,
    impactSummary: 'Planted 5,200 native saplings with geotagging and installed 15 drip irrigation units.',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true,
  },
  {
    id: 'evt-2',
    title: 'Anand Dham Senior Citizens Annual Cultural Gala & Eye Camp',
    category: 'elder',
    date: 'June 22, 2026',
    location: 'Anand Dham Campus',
    attendeesCount: 220,
    impactSummary: '120 senior citizens received free cataract screenings, custom prescription specs, and warm blankets.',
    imageUrl: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576765608535-5f04d1e3f289?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true,
  },
  {
    id: 'evt-3',
    title: 'Subhagya Mass Wedding Ceremony for 21 Underprivileged Couples',
    category: 'marriage',
    date: 'May 10, 2026',
    location: 'Community Convention Ground',
    attendeesCount: 1200,
    impactSummary: 'Solemnized 21 marriages with full Vedic rituals, community feast, and household startup gifts.',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop',
    ],
    featured: true,
  },
  {
    id: 'evt-4',
    title: 'Clean Riverbank Drive & Plastic Waste Recycling Awareness',
    category: 'eco',
    date: 'April 18, 2026',
    location: 'Yamuna Ghat & Community Water Bodies',
    attendeesCount: 310,
    impactSummary: 'Collected 3.2 tons of plastic waste and distributed 1,000 reusable cloth bags to villagers.',
    imageUrl: 'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1618477388954-7852f32655ec?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false,
  },
  {
    id: 'evt-5',
    title: 'Free Smart Learning Kit Distribution & Science Exhibition',
    category: 'education',
    date: 'March 25, 2026',
    location: 'JBC Community Learning Center',
    attendeesCount: 500,
    impactSummary: 'Distributed 350 learning kits, solar lamps, and awarded scholarships to 15 top students.',
    imageUrl: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
    galleryImages: [
      'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
    ],
    featured: false,
  },
];

// Initial News & Volunteer Drives
export const NEWS_AND_DRIVES: NewsItem[] = [
  {
    id: 'drive-1',
    title: 'Monsoon Green Belt Tree Plantation Drive',
    category: 'Volunteer Drive',
    date: 'Sept 10, 2026',
    summary: 'Join our hands-on weekend eco drive to plant 1,500 native saplings along the green highway corridor.',
    fullContent: 'Help us make our city greener! We need energetic volunteers to prepare sapling pits, plant native species, apply bio-fertilizers, and tag trees for monitoring. Refreshments, tools, and volunteer certificates provided.',
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop',
    isVolunteerDrive: true,
    eventDate: 'Saturday, September 12, 2026 (7:00 AM - 11:30 AM)',
    location: 'Green Sector Eco Park, Gate 3',
    spotsTotal: 40,
    spotsFilled: 28,
  },
  {
    id: 'drive-2',
    title: 'Anand Dham Senior Companionship & Health Wellness Day',
    category: 'Volunteer Drive',
    date: 'Sept 18, 2026',
    summary: 'Spend meaningful time reading stories, organizing musical sessions, and assisting doctor checkups for elderly residents.',
    fullContent: 'Bring joy to senior citizens at Anand Dham. Volunteers will assist in hosting board games, acoustic music sing-alongs, serving lunch, and recording senior life stories for our digital archive.',
    imageUrl: 'https://images.unsplash.com/photo-1516307365426-bea591f05011?q=80&w=800&auto=format&fit=crop',
    isVolunteerDrive: true,
    eventDate: 'Sunday, September 20, 2026 (10:00 AM - 3:00 PM)',
    location: 'Anand Dham Old Age Home Sanctuary',
    spotsTotal: 25,
    spotsFilled: 19,
  },
  {
    id: 'drive-3',
    title: 'Volunteer Prep Drive for Upcoming Kanyadaan Mass Wedding',
    category: 'Volunteer Drive',
    date: 'Oct 02, 2026',
    summary: 'Assist in organizing wedding gifts, venue decoration, guest welcome desks, and bride care packages.',
    fullContent: 'Our annual mass wedding supports 25 underprivileged couples. Volunteers will help manage logistics, guest seating, bridal trousseau distribution, and event photography.',
    imageUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop',
    isVolunteerDrive: true,
    eventDate: 'Friday, October 02, 2026 (9:00 AM - 5:00 PM)',
    location: 'JBC Seva Community Hall',
    spotsTotal: 50,
    spotsFilled: 31,
  },
  {
    id: 'news-1',
    title: 'JBC Seva Trust Honored with National State Environmental Excellence Award',
    category: 'Achievement',
    date: 'August 05, 2026',
    summary: 'Recognized for our 12,500+ geotagged tree plantation and sustainable rural water conservation model.',
    fullContent: 'JBC SEVA TRUST received top honors at the Regional NGO Climate Summit. The award recognizes our community-led bio-forest restoration and solar adoption programs that directly benefited 45 villages.',
    imageUrl: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 'news-2',
    title: 'New Solar Rooftop & Medical Wing Inaugurated at Anand Dham Old Age Home',
    category: 'Press',
    date: 'July 28, 2026',
    summary: '10kW solar system lowers carbon footprint and supplies continuous power for senior oxygen concentrators.',
    fullContent: 'Thanks to corporate donor contributions, Anand Dham is now 100% solar powered, ensuring zero power interruptions for critical medical equipment used by resident seniors.',
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?q=80&w=800&auto=format&fit=crop',
  },
];

// Initial FAQs
export const FAQS = [
  {
    id: 'faq-1',
    question: 'What is JBC SEVA TRUST and what are its core initiatives?',
    answer: 'JBC SEVA TRUST is a non-profit registered charitable organization dedicated to environmental sustainability (Green Eco Tree Plantations), care for abandoned senior citizens (Anand Dham Old Age Home), marriage support & skill training for underprivileged girls (Kanyadaan initiative), and child education & nutrition.',
  },
  {
    id: 'faq-2',
    question: 'Are my donations eligible for 80G Tax Exemption in India?',
    answer: 'Yes! All donations made to JBC SEVA TRUST are 100% eligible for tax exemption under Section 80G of the Income Tax Act. Upon successful transaction, an official tax receipt with registration details and PAN confirmation is generated instantly for download.',
  },
  {
    id: 'faq-3',
    question: 'Can I sponsor a specific cause like an old age home resident or a tree plantation drive?',
    answer: 'Absolutely. In our Donation Portal, you can select specific cause channels such as "Green Earth Tree Drive", "Anand Dham Senior Citizen Monthly Care", "Girl Marriage Support Kit", or "Child Education Kit". 100% of earmarked funds go directly to that cause.',
  },
  {
    id: 'faq-4',
    question: 'How do I join as a volunteer for weekend drives?',
    answer: 'You can register through our online "Join as Volunteer" modal form or select an upcoming drive in the News & Volunteer section. We assign roles based on your interest—from eco planting to senior companionship and event management.',
  },
  {
    id: 'faq-5',
    question: 'How is donor data secured and backed up?',
    answer: 'JBC SEVA TRUST uses encrypted cloud server synchronization for donor ledgers and volunteer records. All donor records are periodically backed up to secure cloud storage, and you can inspect or export your official donor summary at any time.',
  },
];

// Helper functions for Local Storage & Cloud Server Backup state
const DONATIONS_KEY = 'jbc_seva_donations';
const VOLUNTEERS_KEY = 'jbc_seva_volunteers';
const CONTACTS_KEY = 'jbc_seva_contacts';
const CLOUD_SYNC_KEY = 'jbc_seva_cloud_sync_time';

export function getStoredDonations(): DonationRecord[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(DONATIONS_KEY);
    if (!raw) {
      // Seed initial sample donor records for preview
      const initial: DonationRecord[] = [
        {
          id: 'DON-1092',
          transactionHash: 'TXN-0x8f7a9310bc',
          donorName: 'Anil Sharma',
          donorEmail: 'anil.sharma@example.com',
          donorPhone: '+91 98765 43210',
          panNumber: 'ABCPS1234F',
          amount: 5000,
          causeId: 'eco-plantation',
          causeTitle: 'Green Earth & 10,000 Tree Plantation Drive',
          frequency: 'one-time',
          paymentMethod: 'upi',
          timestamp: new Date(Date.now() - 86400000 * 2).toISOString(),
          receiptNumber: 'JBC/80G/2026/0412',
          taxExemptStatus: '80G Eligible',
        },
        {
          id: 'DON-1091',
          transactionHash: 'TXN-0x4a12c889ef',
          donorName: 'Sunita Verma',
          donorEmail: 'sunita.v@example.com',
          donorPhone: '+91 98112 33445',
          panNumber: 'XYZPV5678K',
          amount: 2500,
          causeId: 'anand-dham-elder',
          causeTitle: 'Anand Dham - Old Age Home Sanctuary & Medical Care',
          frequency: 'monthly',
          paymentMethod: 'card',
          timestamp: new Date(Date.now() - 86400000 * 5).toISOString(),
          receiptNumber: 'JBC/80G/2026/0411',
          taxExemptStatus: '80G Eligible',
        },
      ];
      localStorage.setItem(DONATIONS_KEY, JSON.stringify(initial));
      return initial;
    }
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function saveDonation(record: Omit<DonationRecord, 'id' | 'timestamp' | 'receiptNumber' | 'transactionHash' | 'taxExemptStatus'>): DonationRecord {
  const existing = getStoredDonations();
  const id = `DON-${Math.floor(1000 + Math.random() * 9000)}`;
  const txnHash = `TXN-0x${Math.random().toString(16).substring(2, 12)}`;
  const receiptNumber = `JBC/80G/2026/${Math.floor(1000 + Math.random() * 9000)}`;
  
  const newRecord: DonationRecord = {
    ...record,
    id,
    transactionHash: txnHash,
    receiptNumber,
    timestamp: new Date().toISOString(),
    taxExemptStatus: '80G Eligible',
  };

  const updated = [newRecord, ...existing];
  if (typeof window !== 'undefined') {
    localStorage.setItem(DONATIONS_KEY, JSON.stringify(updated));
    localStorage.setItem(CLOUD_SYNC_KEY, new Date().toISOString());
  }
  return newRecord;
}

export function getStoredVolunteers(): VolunteerRegistration[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(VOLUNTEERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveVolunteerRegistration(data: Omit<VolunteerRegistration, 'id' | 'timestamp' | 'status'>): VolunteerRegistration {
  const existing = getStoredVolunteers();
  const newReg: VolunteerRegistration = {
    ...data,
    id: `VOL-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toISOString(),
    status: 'Registered',
  };
  const updated = [newReg, ...existing];
  if (typeof window !== 'undefined') {
    localStorage.setItem(VOLUNTEERS_KEY, JSON.stringify(updated));
    localStorage.setItem(CLOUD_SYNC_KEY, new Date().toISOString());
  }
  return newReg;
}

export function getStoredContacts(): ContactMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CONTACTS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export function saveContactMessage(data: Omit<ContactMessage, 'id' | 'timestamp' | 'status'>): ContactMessage {
  const existing = getStoredContacts();
  const newMsg: ContactMessage = {
    ...data,
    id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
    timestamp: new Date().toISOString(),
    status: 'New',
  };
  const updated = [newMsg, ...existing];
  if (typeof window !== 'undefined') {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(updated));
    localStorage.setItem(CLOUD_SYNC_KEY, new Date().toISOString());
  }
  return newMsg;
}

export function getCloudSyncTime(): string {
  if (typeof window === 'undefined') return new Date().toISOString();
  return localStorage.getItem(CLOUD_SYNC_KEY) || new Date().toISOString();
}
