import { categories as c, aliases } from "./site";

export const slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const all = Object.values(c).flat();
const mix = (...names) => names.flatMap((n) => c[n]);

// Naya page chahiye to yahan ek entry jodein: [naam, ek line ki jaankari, links]
const list = [
  ...Object.entries(c).map(([n, items]) => [n, `All ${n} links.`, items]),
  ["govt jobs", "Current government job forms.", c["Latest Jobs"]],
  ["Online Form Filling", "Keep your photo, signature, ID and certificates ready. Check the last date before paying any fee.", mix("Latest Jobs", "Admission")],
  ["Admit Card", "Download admit cards from the official website.", c["Admit Cards"]],
  ["Sarkari Exam", "Exam results and answer keys.", mix("Results", "Answer Key")],
  ["Latest Job Listings", "All job openings in one place.", mix("Latest Jobs", "10th/ITI Jobs", "Outsourcing Jobs")],
  ["Exam Preparation Materials", "Syllabus and answer keys for practice.", mix("Syllabus", "Answer Key")],
  ["Sarkari Naukri", "Government and outsourcing vacancies.", mix("Latest Jobs", "Outsourcing Jobs")],
  ["UPSSSC Exam Results", "Results are published on the UPSSSC website.", ["UPSSSC Result"]],
  ["Prospectus", "Read the prospectus on the official website before applying for admission.", c["Admission"]],
  ["SSC Exam Updates", "SSC forms, admit cards, results and syllabus.", all.filter((t) => t.startsWith("SSC"))],
  ["Affirmation", "Study a little every day and keep revising. Steady work counts.", []],
];
export const topics = Object.fromEntries(list.map(([name, text, items]) => [slug(name), { name, text, items }]));

export const linkFor = (t) => {
  for (const k of [slug(t), slug(aliases[t] ?? t)]) if (topics[k]) return "/" + k;
  return null;
};
