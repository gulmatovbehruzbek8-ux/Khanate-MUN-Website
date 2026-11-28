import type { Metadata } from "next";
import Link from "next/link";
import { getSeasons } from "@/lib/seasons";
import { getDict, getLang } from "@/lib/i18n";
import { getAlternates } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDict(lang);
  const title = `${d.n_com} · KhanateMUN`;
  return {
    title: d.n_com,
    description: d.c_p,
    alternates: getAlternates(lang, "/committees"),
    openGraph: {
      title,
      description: d.c_p,
      url: `/${lang}/committees`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: d.c_p,
      images: ["/og.jpg"],
    },
  };
}

export default async function Committees({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const d = getDict(lang);
  const seasons = await getSeasons();
  return (
    <section className="flags inner">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">{d.n_com}</div>
          <h2>{d.c_h}</h2>
          <p>{d.c_p}</p>
        </div>
        {seasons.map((s, i) => (
          <div key={s.slug} className={s.upcoming ? "next-section" : undefined}>
            <div className="season-bar" style={i === 0 || s.upcoming ? { marginTop: 0 } : undefined}>
              <div className="subhead">{s.upcoming && <span className="next-tag" style={{ marginRight: 10 }}>{d.soon_l}</span>}{s.title[lang]} · {s.date[lang]}</div>
              <Link className="btn season-btn" href={`/${lang}/seasons/${s.slug}`}>{d.open_season}</Link>
            </div>
            <div className="committees">
              {s.committees.map((c) => (
                <Link className="com" key={c.slug} href={`/${lang}/committees/${c.slug}`}>
                  <small>{c.body[lang]}</small>
                  <h3>{c.agenda[lang]}</h3>
                  <span className="more">{d.view_details}</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
