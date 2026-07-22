import { FaMosque, FaBook, FaPenNib, FaHandshake, FaBookOpen } from 'react-icons/fa';
// constants.js — Single source of truth for categories, districts, UI text

export const DISTRICTS_EN = [
  "Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh",
  "Comilla","Feni","Brahmanbaria","Rangamati","Noakhali","Chandpur","Lakshmipur",
  "Cox's Bazar","Khagrachhari","Bandarban","Habiganj","Moulvibazar","Sunamganj",
  "Narsingdi","Gazipur","Shariatpur","Narayanganj","Tangail","Kishoreganj","Manikganj",
  "Munshiganj","Rajbari","Madaripur","Gopalganj","Faridpur","Netrokona","Jamalpur",
  "Sherpur","Pabna","Sirajganj","Natore","Joypurhat","Chapainawabganj",
  "Naogaon","Bogra","Narail","Satkhira","Meherpur","Kushtia","Chuadanga","Jessore",
  "Jhenaidah","Magura","Bagerhat","Bhola","Jhalakathi","Patuakhali",
  "Pirojpur","Barguna","Dinajpur","Thakurgaon","Panchagarh","Nilphamari","Lalmonirhat",
  "Kurigram","Gaibandha",
];

// বাংলা জেলা নাম — dropdown-এ দেখানোর জন্য (value সবসময় English থাকে, backend match-এর জন্য)
export const DISTRICTS_BN = {
  "Dhaka":"ঢাকা","Chittagong":"চট্টগ্রাম","Rajshahi":"রাজশাহী","Khulna":"খুলনা",
  "Barisal":"বরিশাল","Sylhet":"সিলেট","Rangpur":"রংপুর","Mymensingh":"ময়মনসিংহ",
  "Comilla":"কুমিল্লা","Feni":"ফেনী","Brahmanbaria":"ব্রাহ্মণবাড়িয়া","Rangamati":"রাঙ্গামাটি",
  "Noakhali":"নোয়াখালী","Chandpur":"চাঁদপুর","Lakshmipur":"লক্ষ্মীপুর","Cox's Bazar":"কক্সবাজার",
  "Khagrachhari":"খাগড়াছড়ি","Bandarban":"বান্দরবান","Habiganj":"হবিগঞ্জ","Moulvibazar":"মৌলভীবাজার",
  "Sunamganj":"সুনামগঞ্জ","Narsingdi":"নরসিংদী","Gazipur":"গাজীপুর","Shariatpur":"শরীয়তপুর",
  "Narayanganj":"নারায়ণগঞ্জ","Tangail":"টাঙ্গাইল","Kishoreganj":"কিশোরগঞ্জ","Manikganj":"মানিকগঞ্জ",
  "Munshiganj":"মুন্সিগঞ্জ","Rajbari":"রাজবাড়ী","Madaripur":"মাদারীপুর","Gopalganj":"গোপালগঞ্জ",
  "Faridpur":"ফরিদপুর","Netrokona":"নেত্রকোনা","Jamalpur":"জামালপুর","Sherpur":"শেরপুর",
  "Pabna":"পাবনা","Sirajganj":"সিরাজগঞ্জ","Natore":"নাটোর","Joypurhat":"জয়পুরহাট",
  "Chapainawabganj":"চাঁপাইনবাবগঞ্জ","Naogaon":"নওগাঁ","Bogra":"বগুড়া","Narail":"নড়াইল",
  "Satkhira":"সাতক্ষীরা","Meherpur":"মেহেরপুর","Kushtia":"কুষ্টিয়া","Chuadanga":"চুয়াডাঙ্গা",
  "Jessore":"যশোর","Jhenaidah":"ঝিনাইদহ","Magura":"মাগুরা","Bagerhat":"বাগেরহাট",
  "Bhola":"ভোলা","Jhalakathi":"ঝালকাঠি","Patuakhali":"পটুয়াখালী","Pirojpur":"পিরোজপুর",
  "Barguna":"বরগুনা","Dinajpur":"দিনাজপুর","Thakurgaon":"ঠাকুরগাঁও","Panchagarh":"পঞ্চগড়",
  "Nilphamari":"নীলফামারী","Lalmonirhat":"লালমনিরহাট","Kurigram":"কুড়িগ্রাম","Gaibandha":"গাইবান্ধা",
};

// Helper — lang 'bn' হলে বাংলা নাম, নাহলে English (value change হয় না)
export const districtLabel = (d, lang) => (lang === 'bn' ? (DISTRICTS_BN[d] || d) : d);

export const TOP_DISTRICTS = [
  "Dhaka","Chittagong","Rajshahi","Khulna","Barisal","Sylhet","Rangpur","Mymensingh",
];

// 5 Main Categories with full subcategory lists
export const JOB_CATEGORY_MAP = {
  masjid: {
    id:      'masjid',
    label:   'Masjid',
    labelBn: 'মসজিদ চাকরি',
    labelBl: 'Masjid Chakri',
    icon:    FaMosque,
    colorBg: 'bg-emerald-100',
    colorText: 'text-emerald-800',
    colorBorder: 'border-emerald-200',
    colorAccent: '#059669',
    subcategories: [
      'Imam','Muazzin','Khadem (Caretaker)','Cleaner','Security / Darowan','Mosque Manager',
    ],
    subcategoriesBn: {
      'Imam':'ইমাম','Muazzin':'মুয়াজ্জিন','Khadem (Caretaker)':'খাদেম (কেয়ারটেকার)',
      'Cleaner':'পরিষ্কারক','Security / Darowan':'নিরাপত্তা / দারোয়ান','Mosque Manager':'মসজিদ ম্যানেজার',
    },
  },
  madrasha: {
    id:      'madrasha',
    label:   'Madrasha',
    labelBn: 'মাদ্রাসা চাকরি',
    labelBl: 'Madrasha Chakri',
    icon:    FaBook,
    colorBg: 'bg-blue-100',
    colorText: 'text-blue-800',
    colorBorder: 'border-blue-200',
    colorAccent: '#2563EB',
    subcategories: [
      'Hifz Teacher','Kitab Teacher','Nazera Teacher','Arabic Teacher','Tafsir/Hadith Teacher',
      'General Teacher (English/Math)','Muhatamim (Principal)','Assistant Muhatamim',
      'Office Staff','Accountant','Hostel Supervisor','Cook (Baburchi)','Khadem','Security (Darowan)',
    ],
    subcategoriesBn: {
      'Hifz Teacher':'হিফজ শিক্ষক','Kitab Teacher':'কিতাব শিক্ষক','Nazera Teacher':'নাজেরা শিক্ষক',
      'Arabic Teacher':'আরবি শিক্ষক','Tafsir/Hadith Teacher':'তাফসির/হাদিস শিক্ষক',
      'General Teacher (English/Math)':'সাধারণ শিক্ষক (ইংরেজি/গণিত)',
      'Muhatamim (Principal)':'মুহতামিম (অধ্যক্ষ)','Assistant Muhatamim':'সহকারী মুহতামিম',
      'Office Staff':'অফিস স্টাফ','Accountant':'হিসাবরক্ষক','Hostel Supervisor':'হোস্টেল সুপারভাইজার',
      'Cook (Baburchi)':'বাবুর্চি','Khadem':'খাদেম','Security (Darowan)':'নিরাপত্তা (দারোয়ান)',
    },
  },
  publishing: {
    id:      'publishing',
    label:   'Islamic Publishing',
    labelBn: 'ইসলামিক প্রকাশনী',
    labelBl: 'Islamic Prokashoni',
    icon:    FaPenNib,
    colorBg: 'bg-violet-100',
    colorText: 'text-violet-800',
    colorBorder: 'border-violet-200',
    colorAccent: '#7C3AED',
    subcategories: [
      'Islamic Writer','Arabic-Bangla Translator','Editor','Proofreader',
      'Graphic Designer (Book Cover)','Layout Designer','Calligraphy Designer',
      'Printing Operator','Press Manager','Sales Executive','Marketing Officer',
      'Social Media Manager','SEO Specialist','E-book Creator',
    ],
    subcategoriesBn: {
      'Islamic Writer':'ইসলামিক লেখক','Arabic-Bangla Translator':'আরবি-বাংলা অনুবাদক',
      'Editor':'সম্পাদক','Proofreader':'প্রুফরিডার','Graphic Designer (Book Cover)':'গ্রাফিক ডিজাইনার',
      'Layout Designer':'লেআউট ডিজাইনার','Calligraphy Designer':'ক্যালিগ্রাফি ডিজাইনার',
      'Printing Operator':'প্রিন্টিং অপারেটর','Press Manager':'প্রেস ম্যানেজার',
      'Sales Executive':'সেলস এক্সিকিউটিভ','Marketing Officer':'মার্কেটিং অফিসার',
      'Social Media Manager':'সোশ্যাল মিডিয়া ম্যানেজার','SEO Specialist':'এসইও স্পেশালিস্ট',
      'E-book Creator':'ই-বুক ক্রিয়েটর',
    },
  },
  ngo: {
    id:      'ngo',
    label:   'Islamic NGO',
    labelBn: 'ইসলামিক এনজিও',
    labelBl: 'Islamic NGO',
    icon:    FaHandshake,
    colorBg: 'bg-amber-100',
    colorText: 'text-amber-800',
    colorBorder: 'border-amber-200',
    colorAccent: '#D97706',
    subcategories: [
      'Field Officer','Project Coordinator','Teacher (NGO School)',"Da'wah Worker",
      'Volunteer Coordinator','Fundraising Officer','Admin Officer','Accountant','Social Worker',
    ],
    subcategoriesBn: {
      'Field Officer':'ফিল্ড অফিসার','Project Coordinator':'প্রজেক্ট কোঅর্ডিনেটর',
      'Teacher (NGO School)':'শিক্ষক (এনজিও স্কুল)',"Da'wah Worker":'দাওয়াহ কর্মী',
      'Volunteer Coordinator':'স্বেচ্ছাসেবী সমন্বয়কারী','Fundraising Officer':'ফান্ডরেইজিং অফিসার',
      'Admin Officer':'অ্যাডমিন অফিসার','Accountant':'হিসাবরক্ষক','Social Worker':'সামাজিক কর্মী',
    },
  },
  tuition: {
    id:      'tuition',
    label:   'Tuition',
    labelBn: 'টিউশন / কোরআন শিক্ষা',
    labelBl: 'Tuition / Quran Shikkha',
    icon:    FaBookOpen,
    colorBg: 'bg-rose-100',
    colorText: 'text-rose-800',
    colorBorder: 'border-rose-200',
    colorAccent: '#E11D48',
    subcategories: [
      'Quran Teacher (Home)','Quran Teacher (Online)','Arabic Tutor','Hifz Tutor',
      'Female Quran Teacher (Hujurni)','Male Quran Teacher','Islamic Studies Tutor','Kids Quran Teacher',
    ],
    subcategoriesBn: {
      'Quran Teacher (Home)':'কোরআন শিক্ষক (বাড়িতে)','Quran Teacher (Online)':'কোরআন শিক্ষক (অনলাইন)',
      'Arabic Tutor':'আরবি টিউটর','Hifz Tutor':'হিফজ টিউটর',
      'Female Quran Teacher (Hujurni)':'মহিলা কোরআন শিক্ষক (হুজুরনি)',
      'Male Quran Teacher':'পুরুষ কোরআন শিক্ষক','Islamic Studies Tutor':'ইসলামিক স্টাডিজ টিউটর',
      'Kids Quran Teacher':'শিশু কোরআন শিক্ষক',
    },
  },
};

// Ordered list of 5 main category IDs (for rendering)
export const MAIN_CATEGORY_IDS = ['masjid', 'madrasha', 'publishing', 'ngo', 'tuition'];

// Helper: get subcategories for a given category id
export function getSubcategories(categoryId) {
  return JOB_CATEGORY_MAP[categoryId]?.subcategories || [];
}

// Helper: get category label in given lang
export function getCategoryLabel(categoryId, lang = 'en') {
  const cat = JOB_CATEGORY_MAP[categoryId];
  if (!cat) return categoryId;
  if (lang === 'bn') return cat.labelBn;
  if (lang === 'bl') return cat.labelBl;
  return cat.label;
}

// Helper: get subcategory label in given lang
export function getSubcategoryLabel(categoryId, subcategory, lang = 'en') {
  if (lang !== 'bn') return subcategory;
  return JOB_CATEGORY_MAP[categoryId]?.subcategoriesBn?.[subcategory] || subcategory;
}

// Legacy flat list (kept for any existing code that imports JOB_CATEGORIES)
// Category ID list for select options (value = ID, display = label)
export const JOB_CATEGORIES = MAIN_CATEGORY_IDS; // ['masjid','madrasha','publishing','ngo','tuition']

// Legacy category color map (kept for JobCard etc.)
export const CATEGORY_COLORS = {
  masjid:     'bg-emerald-100 text-emerald-800',
  madrasha:   'bg-blue-100    text-blue-800',
  publishing: 'bg-violet-100  text-violet-800',
  ngo:        'bg-amber-100   text-amber-800',
  tuition:    'bg-rose-100    text-rose-800',
  // Keep old labels for backward compat
  'Masjid':            'bg-emerald-100 text-emerald-800',
  'Madrasha':          'bg-blue-100    text-blue-800',
  'Islamic Publishing':'bg-violet-100  text-violet-800',
  'Islamic NGO':       'bg-amber-100   text-amber-800',
  'Tuition':           'bg-rose-100    text-rose-800',
};

export const CATEGORY_ICONS = {
  masjid:     FaMosque,
  madrasha:   FaBook,
  publishing: FaPenNib,
  ngo:        FaHandshake,
  tuition:    FaBookOpen,
};

// Kept for legacy usage
export const HOME_CATEGORIES  = MAIN_CATEGORY_IDS;
export const PUBLISHING_SUBCATEGORIES = JOB_CATEGORY_MAP.publishing.subcategories;
export const EMPLOYER_TYPES   = ['Mosque', 'Madrasa', 'Publishing House', 'NGO', 'Organization'];
export const JOB_TYPES_LIST   = ['Full-time', 'Part-time', 'Contract', 'Remote'];

// Bengali/Banglish labels for backward compat
export const JOB_CATEGORIES_BN = {
  masjid: 'মসজিদ চাকরি', madrasha: 'মাদ্রাসা চাকরি',
  publishing: 'ইসলামিক প্রকাশনী', ngo: 'ইসলামিক এনজিও', tuition: 'টিউশন / কোরআন শিক্ষা',
};
export const JOB_CATEGORIES_BL = {
  masjid: 'Masjid Chakri', madrasha: 'Madrasha Chakri',
  publishing: 'Islamic Prokashoni', ngo: 'Islamic NGO', tuition: 'Tuition',
};
export const SUBCATEGORIES_BN = Object.values(JOB_CATEGORY_MAP).reduce((acc, cat) => {
  Object.assign(acc, cat.subcategoriesBn || {});
  return acc;
}, {});

export const EMPLOYER_TYPES_BN = {
  'Mosque':'মসজিদ','Madrasa':'মাদ্রাসা','Publishing House':'প্রকাশনা প্রতিষ্ঠান',
  'NGO':'এনজিও','Organization':'সংগঠন',
};
export const JOB_TYPES_BN = {
  'Full-time':'পূর্ণকালীন','Part-time':'আংশিককালীন','Contract':'চুক্তিভিত্তিক','Remote':'রিমোট',
};
// Keep old export name
export const JOB_TYPES = JOB_TYPES_LIST;

export const JOB_TYPE_COLORS = {
  'Full-time': 'bg-green-100 text-green-700',
  'Part-time':  'bg-yellow-100 text-yellow-700',
  'Contract':   'bg-orange-100 text-orange-700',
  'Remote':     'bg-purple-100 text-purple-700',
};

// UI Text (trilingual)
export const UI_TEXT = {
  bn: {
    appName:"iRooji", tagline:"বাংলাদেশের ইসলামিক জব প্ল্যাটফর্ম",
    home:"হোম", jobs:"চাকরি", login:"লগইন", register:"নিবন্ধন",
    logout:"লগআউট", dashboard:"ড্যাশবোর্ড", profile:"প্রোফাইল",
    blog:"ব্লগ", contact:"যোগাযোগ", howItWorks:"কীভাবে কাজ করে",
    companies:"কোম্পানিসমূহ",
    postJob:"চাকরি পোস্ট করুন", search:"খুঁজুন",
    allDistricts:"সকল জেলা", allCategories:"সকল বিভাগ",
    allJobTypes:"সকল ধরন", allSubcategories:"সকল সাবক্যাটাগরি",
    apply:"আবেদন করুন", call:"কল করুন",
    save:"সংরক্ষণ", saved:"সংরক্ষিত",
    noJobs:"কোনো চাকরি পাওয়া যায়নি", loading:"লোড হচ্ছে...",
    viewAll:"সব দেখুন →", urgentJobs:"জরুরি নিয়োগ",
    latestJobs:"সর্বশেষ চাকরি", featuredJobs:"ফিচার্ড চাকরি",
    byDistrict:"জেলা অনুযায়ী চাকরি", browseByRole:"বিভাগ অনুযায়ী খুঁজুন",
    searchPlaceholder:"চাকরির নাম লিখুন...",
    heroTitle:"হালাল পেশা খুঁজুন", heroSub:"উম্মাহর সেবা করুন",
    step1:"নাম ও তথ্য", step2:"লগইন তথ্য",
    blogPageLabel:"iRooji ব্লগ", blogPageTitle:"ইসলামিক নিয়োগে নতুন ধারণা",
    blogPageSub:"বাংলাদেশের প্রথম ইসলামিক ক্যারিয়ার ইকোসিস্টেম নিয়ে গল্প, গাইড ও আপডেট।",
    readDetails:"বিস্তারিত পড়ুন",
    contactLabel:"যোগাযোগ", contactTitle:"iRooji-র সাথে কথা বলুন",
    contactSub:"নিয়োগকর্তা সাপোর্ট, চাকরিপ্রার্থী সহায়তা, পার্টনারশিপ বা ফিডব্যাকের জন্য আমাদের টিমের সাথে যোগাযোগ করুন।",
    yourName:"আপনার নাম", phoneOrEmail:"ফোন বা ইমেইল",
    subject:"বিষয়", message:"বার্তা লিখুন", sendMessage:"বার্তা পাঠান",
    contactRequired:"নাম এবং বার্তা লিখুন।",
    contactError:"কিছু একটা সমস্যা হয়েছে, আবার চেষ্টা করুন।",
    contactSent:"বার্তা পাঠানো হয়েছে!",
    contactSentSub:"১–২ কার্যদিবসের মধ্যে আমরা যোগাযোগ করব।",
    filterSidebar:"ফিল্টার", clearFilters:"ফিল্টার সরান",
    jobType:"চাকরির ধরন", employerType:"প্রতিষ্ঠানের ধরন",
    subcategory:"সাবক্যাটাগরি", featured:"ফিচার্ড",
    postAsEmployer:"চাকরি পোস্ট করুন / নিয়োগকর্তা হিসেবে পোস্ট",
    gender:"লিঙ্গ", male:"পুরুষ", female:"মহিলা", other:"অন্যান্য",
    popularCategories:"জনপ্রিয় ক্যাটাগরি", viewOpenings:"চাকরি দেখুন",
    rolesAvailable:"টি পদ",
  },
  en: {
    pricing: 'Pricing',
    jobAlerts: 'Job Alerts',
    reportJob: 'Report Job',
    publicProfile: 'Public Profile',
    verifiedBadge: 'Verified',
    uploadCV: 'Upload CV',
    salaryRange: 'Salary Range',
    experienceLevel: 'Experience',
    appName:"iRooji", tagline:"Bangladesh's Islamic Job Platform",
    home:"Home", jobs:"Jobs", login:"Login", register:"Register",
    logout:"Logout", dashboard:"Dashboard", profile:"Profile",
    blog:"Blog", contact:"Contact", howItWorks:"How It Works",
    companies:"Companies",
    postJob:"Post Job", search:"Search",
    allDistricts:"All Districts", allCategories:"All Categories",
    allJobTypes:"All Types", allSubcategories:"All Subcategories",
    apply:"Apply Now", call:"Call Now",
    save:"Save", saved:"Saved",
    noJobs:"No jobs found", loading:"Loading...",
    viewAll:"View all →", urgentJobs:"Urgent Openings",
    latestJobs:"Latest Jobs", featuredJobs:"Featured Jobs",
    byDistrict:"Jobs by District", browseByRole:"Browse by Role",
    searchPlaceholder:"Search job title...",
    heroTitle:"Find Your Purpose", heroSub:"Serve the Ummah",
    step1:"Basic Info", step2:"Login Info",
    blogPageLabel:"iRooji Blog", blogPageTitle:"Ideas for better Islamic hiring",
    blogPageSub:"Stories, guides, and platform updates about building Bangladesh's first dedicated Islamic career ecosystem.",
    readDetails:"Read Details",
    contactLabel:"Contact", contactTitle:"Talk to iRooji",
    contactSub:"For employer support, candidate help, partnerships, or platform feedback, reach out to our team.",
    yourName:"Your name", phoneOrEmail:"Phone or email",
    subject:"Subject", message:"Write your message", sendMessage:"Send Message",
    contactRequired:"Please enter your name and message.",
    contactError:"Something went wrong, please try again.",
    contactSent:"Message sent!",
    contactSentSub:"We will get back to you within 1-2 business days.",
    filterSidebar:"Filters", clearFilters:"Clear Filters",
    jobType:"Job Type", employerType:"Employer Type",
    subcategory:"Subcategory", featured:"Featured",
    postAsEmployer:"Post a Job / Post as Employer",
    gender:"Gender", male:"Male", female:"Female", other:"Other",
    popularCategories:"Popular Categories", viewOpenings:"View openings",
    rolesAvailable:" roles",
  },
  bl: {
    appName:"iRooji", tagline:"Bangladesher Islamic Job Platform",
    home:"Home", jobs:"Chakri", login:"Login", register:"Nibandhon",
    logout:"Logout", dashboard:"Dashboard", profile:"Profile",
    blog:"Blog", contact:"Jogajog", howItWorks:"Kivabe Kaj Kore",
    companies:"Companies",
    postJob:"Chakri Post Korun", search:"Khujun",
    allDistricts:"Sob Jela", allCategories:"Sob Bibhag",
    allJobTypes:"Sob Dhoron", allSubcategories:"Sob Subcategory",
    apply:"Abedon Korun", call:"Call Korun",
    save:"Songrokkhon", saved:"Songrokkhito",
    noJobs:"Kono Chakri Paoa Jaini", loading:"Load Hocche...",
    viewAll:"Sob Dekhun →", urgentJobs:"Joruri Niyog",
    latestJobs:"Shorsho Chakri", featuredJobs:"Featured Chakri",
    byDistrict:"Jela Onujai Chakri", browseByRole:"Bibhag Onujai Khujun",
    searchPlaceholder:"Chakrir Nam Likhun...",
    heroTitle:"Halal Pesa Khujun", heroSub:"Ummahr Seba Korun",
    step1:"Nam o Tottho", step2:"Login Tottho",
    blogPageLabel:"iRooji Blog", blogPageTitle:"Islamic Hiring er Notun Dharona",
    blogPageSub:"Bangladesher prothom Islamic career ecosystem niye golpo, guide o update.",
    readDetails:"Bistharito Porun",
    contactLabel:"Jogajog", contactTitle:"iRooji Shathe Kotha Bolun",
    contactSub:"Employer support, candidate help, partnership ba feedback er jonno amader team er shathe jogajog korun.",
    yourName:"Apnar Nam", phoneOrEmail:"Phone ba Email",
    contactRequired:"Nam ebong barta likhun.",
    contactError:"Kichu ekta somossa hoyeche, abar chesta korun.",
    contactSent:"Barta pathano hoyeche!",
    contactSentSub:"1-2 karjodiboser moddhe amra jogajog korbo.",
    subject:"Bishoy", message:"Barta Likhun", sendMessage:"Barta Pathaan",
    filterSidebar:"Filter", clearFilters:"Filter Sorao",
    jobType:"Chakrir Dhoron", employerType:"Protishtaner Dhoron",
    subcategory:"Subcategory", featured:"Featured",
    postAsEmployer:"Chakri Post Korun / Employer Hisebe",
    gender:"Lingo", male:"Purush", female:"Mohila", other:"Onnanno",
    popularCategories:"Popular Category", viewOpenings:"Job Dekhun",
    rolesAvailable:"ti pod",
  },
};

// English labels for category IDs (for select dropdowns)
export const JOB_CATEGORY_MAP_EN = {
  masjid:     'Masjid',
  madrasha:   'Madrasha',
  publishing: 'Islamic Publishing',
  ngo:        'Islamic NGO',
  tuition:    'Tuition / Quran Teaching',
};
