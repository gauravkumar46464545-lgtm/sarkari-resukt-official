const l = (s) => s.split("|");
const yr = (names, suffix) => l(names).map((n) => `${n} ${suffix}`);

export const site = { name: "NAUKRI SUCHNA", domain: "NaukriSuchna.example" };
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
