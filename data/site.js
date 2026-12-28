const l = (s) => s.split("|");
const yr = (names, suffix) => l(names).map((n) => `${n} ${suffix}`);

export const site = { name: "SARKARI SUCHNA PORTAL", domain: "Independent Job Information Website" };
export const nav = l("Home|Latest Job|Admit Card|Result|Admission|Syllabus|Answer Key");
export const more = l("Documents|10th/ITI Jobs|Outsourcing Jobs");

export const highlights = [
  ["#ff0000", "CM Kamal Yojana Online Form 2026"],
  ["#ff5500", "Railway RRB Group D Form (35,600 Posts)"],
  ["#e600c9", "Daily 5 Minutes Meditation & Crack Exams"],
  ["#0000aa", "UP Polytechnic JEECUP Admission Form 2027"],
  ["#808000", "UP Police Constable Form (2954 Posts)"],
  ["#0080ff", "UP Police SI Online Form (1668 Posts)"],
  ["#5c0000", "SSC CHSL 10+2 Tier-I Admit Card 2026"],
  ["#006b1b", "UPTET February Online Form 2027"],
];

const exams = "SSC CGL|SSC CHSL|SSC MTS|SSC GD Constable|UPSC NDA|UPSC CDS|IBPS PO|IBPS Clerk|SBI PO|RRB NTPC|RRB ALP|UP Police Constable|Bihar Police Constable|CTET|UPTET|UGC NET|CSIR NET|Rajasthan CET";

export const categories = {
  "Results": yr(exams, "Result 2026"),
  "Admit Cards": yr(exams, "Admit Card 2026"),
  "Latest Jobs": yr(exams, "Online Form 2026"),
  "Answer Key": yr("SSC CGL|RRB NTPC|CTET|UPTET|UGC NET|UP Police SI|Bihar STET|JEE Main", "Answer Key 2026"),
  "Documents": l("Aadhaar Card Download|PAN Card Apply Online|Voter ID Registration|Passport Application|UP Income Certificate|Caste Certificate Apply|Domicile Certificate|Driving Licence Apply"),
  "Admission": yr("UP Polytechnic JEECUP|UP B.Ed JEE|CUET UG|JEE Main|NEET UG|CLAT|DU UG|Navodaya Class 6", "Admission Form 2027"),
  "10th/ITI Jobs": l("Railway RRB Group D Form (35,600 Posts)|India Post GDS Online Form 2026|SSC MTS Havaldar Form 2026|Railway Apprentice Form 2026|ISRO Technician Form 2026|DRDO Technician Form 2026|BHEL ITI Apprentice 2026|Indian Navy Tradesman 2026"),
  "Outsourcing Jobs": l("UP Outsourcing Computer Operator|UP Outsourcing Peon Vacancy|Bihar Data Entry Operator|NHM UP Contract Staff|Smart Meter Technician|Sewayojan Office Assistant|Anganwadi Helper Vacancy|District Court Contract Clerk"),
  "Syllabus": yr("SSC CGL|SSC CHSL|SSC GD|UP Police Constable|UP Police SI|RRB Group D|IBPS PO|UPTET", "Syllabus 2026"),
};

export const quickLinks = l("Bharat Result|Up Police Result|Bihar Police Result|Sarkari Exam|Sarkari Result 2027|Sarkari Naukri|Sarkari Result 10+2|Sarkari Result SSC|Railway Result|Bank Result|UPSC Result|UPSSSC Result|Bihar Board Result|UP Board Result|Police Admit Card");

export const faqs = [
  ["What is Sarkari Result?", "“Sarkari result” is a common phrase for results, vacancies and notices from government recruitment bodies and exam boards."],
  ["How can I check the latest government job vacancies?", "Open the Latest Jobs box or search by exam name. Always confirm dates and eligibility in the official notification before applying."],
  ["Is this an official government website?", "No. This is an independent information portal. Apply only through the recruiting body’s own website."],
];

// Apni social/WhatsApp links aur email yahan bharein
export const social = { X: "", Telegram: "", WhatsApp: "", Instagram: "", Facebook: "", YouTube: "", "Mobile App": "" };
export const contactEmail = "";

// Kisi entry ka exact apply/result link: "Title": "https://..."
export const direct = {};

// Pehla match jeetta hai
const sites = [
  [/UPSSSC/i, "upsssc.gov.in"], [/SSC (CGL|CHSL|MTS|GD)|Result SSC|SSC Exam/i, "ssc.gov.in"],
  [/UPSC/i, "upsc.gov.in"], [/IBPS|Bank Result/i, "www.ibps.in"], [/SBI/i, "sbi.co.in/web/careers"],
  [/RRB|Railway/i, "www.rrbapply.gov.in"], [/Bihar Police/i, "csbc.bihar.gov.in"],
  [/UP Police (Constable|SI)/i, "uppbpb.gov.in"], [/UP Police|Police/i, "uppolice.gov.in"],
  [/UPTET/i, "upessc.up.gov.in"], [/CTET/i, "ctet.nic.in"], [/UGC NET/i, "ugcnet.nta.nic.in"],
  [/CSIR/i, "csirnet.nta.nic.in"], [/Rajasthan/i, "rssb.rajasthan.gov.in"],
  [/JEECUP/i, "jeecup.admissions.nic.in"], [/JEE Main/i, "jeemain.nta.nic.in"], [/NEET/i, "neet.nta.nic.in"],
  [/CUET/i, "cuet.nta.nic.in"], [/CLAT/i, "consortiumofnlus.ac.in"], [/DU UG/i, "admission.uod.ac.in"],
  [/Navodaya/i, "navodaya.gov.in"], [/Bihar (STET|Board)/i, "biharboardonline.bihar.gov.in"],
  [/Aadhaar/i, "myaadhaar.uidai.gov.in"], [/PAN Card/i, "www.incometax.gov.in"], [/Voter/i, "voters.eci.gov.in"],
  [/Passport/i, "www.passportindia.gov.in"], [/Certificate|B\.Ed/i, "edistrict.up.gov.in"], [/Driving/i, "parivahan.gov.in"],
  [/GDS/i, "indiapostgdsonline.gov.in"], [/ISRO/i, "www.isro.gov.in"], [/DRDO/i, "www.drdo.gov.in"],
  [/BHEL/i, "www.bhel.com"], [/Navy/i, "www.joinindiannavy.gov.in"], [/NHM/i, "upnrhm.gov.in"],
  [/Outsourcing|Sewayojan|Data Entry|Smart Meter/i, "sewayojan.up.nic.in"], [/Anganwadi/i, "balvikasup.gov.in"],
  [/District Court/i, "districts.ecourts.gov.in"], [/UP Board/i, "upresults.nic.in"], [/BPSC/i, "bpsc.bihar.gov.in"],
];
export const officialUrl = (t) => direct[t] ?? "https://" + (sites.find(([r]) => r.test(t))?.[1] ?? "www.ncs.gov.in");

export const aliases = {
  "Latest Job": "Latest Jobs", "Admit Card": "Admit Cards", "admit card": "Admit Cards", Result: "Results",
  "govt jobs": "Latest Jobs", "Latest Job Listings": "Latest Jobs", "Sarkari Naukri": "Latest Jobs",
  "Sarkari Exam": "Latest Jobs", "Bharat Result": "Results", "Sarkari Result 2027": "Results",
  "Sarkari Result 10+2": "Latest Jobs", "Exam Preparation Materials": "Syllabus", Prospectus: "Admission",
};

export const pages = {
  Tools: "Photo and signature resizing tools are not added yet. Use the size limits given in the official notification.",
  "Online Form Filling": "Keep your photo, signature, ID and certificates ready. Open a listing, go to the official website and check the last date before paying any fee.",
  Affirmation: "Study a little every day and keep revising. Steady work counts.",
  "Contact Us": "Contact details have not been added yet.",
  "Privacy Policy": "This website has no sign-up form and does not ask for personal details. External websites follow their own policies.",
  Disclaimer: "This is not an official government website. Verify every detail on the recruiting body's website.",
};

// Popup ke bajaye Latest Jobs box par le jaata hai
aliases["Online Form Filling"] = "Latest Jobs";
