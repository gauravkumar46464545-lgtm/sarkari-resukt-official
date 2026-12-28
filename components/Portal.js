"use client";
import { useEffect, useState } from "react";
import { site, nav, more, highlights, categories, quickLinks, faqs } from "../data/site";

const catFor = { "Latest Job": "Latest Jobs", "Admit Card": "Admit Cards", Result: "Results" };
const link = "text-link underline text-left hover:text-head";
const pill = "rounded-full bg-btn px-4 py-1 text-sm font-bold text-white";

function Discover({ items, open }) {
  return (
    <div className="my-4 border border-gray-200 text-left">
      <div className="bg-[#e8f0fe] px-4 py-2 font-bold text-gray-800">Discover more</div>
      {items.map((t) => (
        <button key={t} onClick={() => open(t)} className="flex w-full justify-between border-t border-gray-200 px-4 py-3 text-left hover:bg-gray-50">
          {t}<span aria-hidden>&gt;</span>
        </button>
      ))}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <section className="mt-4">
      <h2 className="bg-head px-3 py-2 text-center text-lg font-bold text-white">{title}</h2>
      <div className="border border-t-0 border-gray-300 p-4 text-center text-sm leading-6">{children}</div>
    </section>
  );
}

function Modal({ view, open, close }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [close]);
  const list = categories[view];
  const posts = view.match(/\(([\d,]+) Posts\)/)?.[1] ?? "See notification";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={close}>
      <div role="dialog" aria-modal="true" aria-label={view} onClick={(e) => e.stopPropagation()} className="max-h-[85vh] w-full max-w-lg overflow-y-auto border-2 border-head bg-white">
        <div className="flex items-center justify-between bg-head px-4 py-2 font-bold text-white">
          <span>{view}</span><button autoFocus onClick={close} aria-label="Close" className="text-2xl">×</button>
        </div>
        <div className="p-4">
          {list ? (
            <ul className="list-disc space-y-2 pl-5">{list.map((t) => <li key={t}><button className={link} onClick={() => open(t)}>{t}</button></li>)}</ul>
          ) : (
            <>
              <table className="w-full border-collapse text-sm"><tbody>
                {[["Application begins", "To be announced"], ["Last date", "To be announced"], ["Exam date", "To be announced"], ["Total vacancies", posts]].map(([k, v]) => (
                  <tr key={k}><th className="border p-2 text-left">{k}</th><td className="border p-2">{v}</td></tr>
                ))}
              </tbody></table>
              <p className="my-3 text-sm text-gray-600">Sample entry. Add official dates and links before publishing.</p>
              <div className="flex gap-3">
                <button disabled className={`${pill} opacity-60`}>Apply online</button>
                <button disabled className={`${pill} opacity-60`}>Download notification</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Portal() {
  const [view, setView] = useState(null);
  const [q, setQ] = useState("");
  const [search, setSearch] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drop, setDrop] = useState(false);
  const go = (t) => {
    setDrop(false); setMenu(false);
    if (t === "Home") { setView(null); window.scrollTo({ top: 0, behavior: "smooth" }); }
    else setView(catFor[t] ?? t);
  };
  const item = "block w-full px-3 py-2 text-left text-sm font-bold hover:bg-white hover:text-navy md:w-auto";

  return (
    <main className="mx-auto max-w-[1100px] border-x border-gray-200 bg-white">
      <header className="bg-brand px-2 py-4 text-center font-bold text-white">
        <h1 className="text-3xl uppercase sm:text-5xl">{site.name}</h1>
        <p className="mt-1 text-lg">{site.domain}</p>
      </header>

      <nav className="bg-navy text-white">
        <div className="flex items-start justify-between">
          <button className="px-4 py-2 text-xl md:hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>☰</button>
          <div className="hidden flex-wrap md:flex">
            {nav.map((t) => <button key={t} className={item} onClick={() => go(t)}>{t}</button>)}
            <div className="relative">
              <button className={item} aria-expanded={drop} onClick={() => setDrop(!drop)}>More ▾</button>
              {drop && <div className="absolute left-0 z-20 w-48 border border-white/30 bg-navy shadow-lg">{more.map((t) => <button key={t} className={`${item} md:w-full`} onClick={() => go(t)}>{t}</button>)}</div>}
            </div>
          </div>
          <button className="px-4 py-2" aria-label="Search" aria-expanded={search} onClick={() => { setSearch(!search); setQ(""); }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="10" cy="10" r="7" /><path d="m15 15 6 6" /></svg>
          </button>
        </div>
        {menu && <div className="border-t border-white/20 md:hidden">{[...nav, ...more].map((t) => <button key={t} className={item} onClick={() => go(t)}>{t}</button>)}</div>}
        {search && <div className="p-2"><input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search jobs, results, admit cards" aria-label="Search listings" className="w-full bg-white px-3 py-2 text-black" /></div>}
      </nav>

      <div className="px-3 pb-6">
        <div className="space-y-3 py-4 text-center">
          <p><b>{site.name}: independent job updates.</b> Online Form, Results, Admit Card, Answer Key, Syllabus, Career News, Sarkari Yojana, Scholarship and more.</p>
          <span className="inline-flex items-center gap-2 rounded-full border border-black px-4 py-1 text-sm font-bold"><i className="h-2.5 w-2.5 rounded-full bg-red-600" />LIVE</span>
          <div><button onClick={() => go("WhatsApp Channel")} className="rounded-full bg-[#00b300] px-6 py-2 font-bold text-white shadow-md">Join WhatsApp Channel</button></div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button className={`${link} font-bold`} onClick={() => go("Tools")}>SarkariResult Tools</button>
            <button className={pill} onClick={() => go("Online Form Filling")}>✎ Online Form Filling</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-[7px] lg:grid-cols-4">
          {highlights.map(([bg, t]) => <button key={t} style={{ background: bg }} onClick={() => go(t)} className="min-h-20 rounded-sm p-2 font-bold text-white hover:brightness-110">{t}</button>)}
        </div>

        <Discover open={go} items={["govt jobs", "Online Form Filling", "admit card"]} />

        <div className="grid gap-[18px] md:grid-cols-3">
          {Object.entries(categories).map(([name, list]) => {
            const shown = list.filter((t) => t.toLowerCase().includes(q.trim().toLowerCase()));
            return (
              <section key={name} className="flex flex-col border border-head">
                <h2 className="bg-head py-2 text-center text-lg font-bold text-white">{name}</h2>
                <ul className="flex-1 list-disc space-y-1 py-2 pl-7 pr-2 text-sm">
                  {shown.map((t) => <li key={t}><button className={link} onClick={() => go(t)}>{t}</button></li>)}
                  {!shown.length && <li className="list-none">No matches. Try a shorter word.</li>}
                </ul>
                <button className={`${pill} m-2 self-end`} onClick={() => go(name)}>View More</button>
              </section>
            );
          })}
        </div>

        <div className="mt-5 border border-gray-300 p-4 text-center">
          <p className="mb-3 text-sm leading-6">Find every <button className={link} onClick={() => go("Latest Jobs")}>🔗 job</button> update, browse <button className={link} onClick={() => go("Latest Jobs")}>🔗 govt jobs</button> and download your <button className={link} onClick={() => go("Admit Cards")}>🔗 admit card</button> from one page.</p>
          <button className={pill} onClick={() => go("Online Form Filling")}>Online Form Filling</button>
          <h2 className="my-3 text-xl font-bold"><span className="text-green-600">✱</span> Top Sarkari Result Pages <span className="text-green-600">✱</span></h2>
          <div className="grid grid-cols-3 border-l border-t border-gray-300 text-sm">
            {quickLinks.map((t, i) => <button key={t} onClick={() => go(t)} className={`border-b border-r border-gray-300 p-2 underline ${["text-blue-900", "text-purple-800", "text-black"][i % 3]}`}>{t}</button>)}
          </div>
        </div>

        <Section title="Sarkari Results 10+2 Latest Job">
          Jobs open to candidates who have passed class 12, including SSC CHSL, police and railway posts.
          <Discover open={go} items={["Sarkari Exam", "Latest Job Listings", "Exam Preparation Materials"]} />
          <p className="mb-2">Check eligibility and the last date before filling any form.</p>
          <button className={pill} onClick={() => go("Online Form Filling")}>Online Form Filling</button>
        </Section>
        <Section title="Sarkari Results">Results, merit lists and cut-offs from central and state recruitment exams.</Section>
        <Section title="Sarkari Result Bihar">Updates for BPSC, BSSC, Bihar Police and Bihar Board candidates.</Section>
        <Section title="Sarkari Result Hindi"><span lang="hi">सरकारी नौकरी, रिज़ल्ट और एडमिट कार्ड की जानकारी एक जगह।</span></Section>
        <Section title="About this website">
          {site.name} is an independent information portal.
          <Discover open={go} items={["Sarkari Naukri", "Admit Card", "UPSSSC Exam Results"]} />
          <ul className="list-disc border border-gray-300 py-2 pl-8 pr-3 text-left">
            <li>This is not an official government website.</li>
            <li>Verify every detail with the official notification.</li>
          </ul>
        </Section>

        <section className="mt-5 border border-gray-200 p-4 shadow-sm">
          <h2 className="text-xl font-bold text-navy">FAQ – Sarkari Result</h2>
          {faqs.map(([a, b]) => <div key={a} className="mt-3"><h3 className="font-bold">{a}</h3><p className="text-sm leading-6">{b}</p></div>)}
        </section>
        <Discover open={go} items={["Prospectus", "SSC Exam Updates", "Affirmation"]} />
      </div>

      <footer className="bg-[#1c1c1c] p-4 text-center text-white">
        <h2 className="mb-3 text-xl font-bold">Connect With Us</h2>
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-3 rounded border border-white/20 bg-white/5 p-4 text-sm">
          {["X", "Telegram", "WhatsApp", "Instagram", "Facebook", "YouTube", "Mobile App"].map((s) => <a key={s} href="#" className="hover:underline last:col-span-2">{site.name} @{s}</a>)}
        </div>
        <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-white/20 pt-3 text-xs">
          <span>Copyright © 2026 | {site.domain}</span>
          <span className="flex gap-4">{["Home", "Contact Us", "Privacy Policy", "Disclaimer"].map((t) => <button key={t} onClick={() => go(t)}>{t}</button>)}</span>
        </div>
      </footer>

      {view && <Modal view={view} open={go} close={() => setView(null)} />}
    </main>
  );
}
