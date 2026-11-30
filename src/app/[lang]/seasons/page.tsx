import type { Metadata } from "next";
import Link from "next/link";
import { getSeasons } from "@/lib/seasons";
import { getDict, getLang } from "@/lib/i18n";
import { focusStyle } from "@/lib/focus";
import { getAlternates } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDict(lang);
  const title = `${d.n_seasons} · KhanateMUN`;
  const description = `${d.seasons_h}: ${d.s2_t}, ${d.s1_t}. ${d.s2_d}`;
  return {
    title: d.n_seasons,
    description,
    alternates: getAlternates(lang, "/seasons"),
    openGraph: {
      title,
      description,
      url: `/${lang}/seasons`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og.jpg"],
    },
  };
}

export default async function Seasons({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const d = getDict(lang);
  const seasons = await getSeasons();
  const upcoming = seasons.filter((s) => s.upcoming);
  const past = seasons.filter((s) => !s.upcoming);
  return (
    <section className="inner">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">{d.n_seasons}</div>
          <h2>{d.seasons_h}</h2>
        </div>
        {upcoming.length > 0 && (
          <div className="committees next-wrap">
            {upcoming.map((s) => (
              <Link className="com next" key={s.slug} href={`/${lang}/seasons/${s.slug}`}>
                {s.images?.[0] && <img className="cover-thumb" src={s.images[0].url} alt="" loading="lazy" style={focusStyle(s.images[0].focus)} />}
                <small>{d.soon_l}</small>
                <h3>{s.title[lang]} · {s.date[lang]}</h3>
                <p>{s.summary[lang]}</p>
                <span className="more">{d.view_details}</span>
              </Link>
            ))}
          </div>
        )}
        <div className="committees">
          {past.map((s, i) => (
            <Link className="com" key={s.slug} href={`/${lang}/seasons/${s.slug}`}>
              {s.images?.[0] && <img className="cover-thumb" src={s.images[0].url} alt="" loading="lazy" style={focusStyle(s.images[0].focus)} />}
              <small>{i === 0 ? d.latest_l : d.past_l}</small>
              <h3>{s.title[lang]} · {s.date[lang]}</h3>
              <p>{s.summary[lang]}</p>
              <span className="more">{d.view_details}</span>
            </Link>
          ))}
        </div>

        <div className="head" style={{ margin: "64px 0 24px" }}>
          <div className="eyebrow">{d.n_com}</div>
          <h2>{d.c_h}</h2>
          <p>{d.c_p}</p>
        </div>
        {seasons.map((s, i) => (
          <div key={`com-${s.slug}`} className={s.upcoming ? "next-section" : undefined}>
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
