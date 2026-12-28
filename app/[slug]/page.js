import { site, officialUrl } from "../../data/site";
import { topics } from "../../data/topics";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(topics).map((slug) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: `${topics[slug]?.name} | ${site.name}` };
}

export default async function Topic({ params }) {
  const { name, text, items } = topics[(await params).slug];
  return (
    <main className="mx-auto min-h-screen max-w-[1100px] border-x border-gray-200">
      <header className="bg-brand py-3 text-center text-2xl font-bold text-white"><a href="/">{site.name}</a></header>
      <div className="bg-navy px-3 py-2 text-sm font-bold text-white"><a href="/">← Home</a></div>
      <section className="m-3 border border-head">
        <h1 className="bg-head py-2 text-center text-xl font-bold capitalize text-white">{name}</h1>
        <p className="p-3 text-sm">{text}</p>
        <ul className="list-disc space-y-2 pb-4 pl-8 pr-3">
          {items.map((t) => <li key={t}><a href={officialUrl(t)} className="text-link underline">{t}</a></li>)}
        </ul>
      </section>
    </main>
  );
}
