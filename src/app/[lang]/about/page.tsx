import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getSeasons } from "@/lib/seasons";
import { getDict, getLang } from "@/lib/i18n";
import { focusStyle } from "@/lib/focus";
import { getAlternates } from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDict(lang);
  const title = `${d.n_about} · KhanateMUN`;
  return {
    title: d.n_about,
    description: d.a_p,
    alternates: getAlternates(lang, "/about"),
    openGraph: {
      title,
      description: d.a_p,
      url: `/${lang}/about`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: d.a_p,
      images: ["/og.jpg"],
    },
  };
}

export default async function About({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const d = getDict(lang);
  const seasons = await getSeasons();
  const last = seasons.find((x) => !x.upcoming);
  const s = {
    dateLabel: last?.date[lang] || site.lastSeason.dateLabel,
    city: site.lastSeason.city,
    committeeCount: last ? last.committees.length : site.lastSeason.committeeCount,
  };
  return (
    <section className="inner about">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">{d.n_about}</div>
          <h2>{d.a_h}</h2>
          <p>{d.a_p}</p>
          <p>{d.a_p2}</p>
          <p>{d.a_p3}</p>
        </div>
        <div className="facts">
          <div className="fact"><b>{s.dateLabel}</b><span>{d.f1}</span></div>
          <div className="fact"><b>{s.city}</b><span>{d.f2}</span></div>
          <div className="fact"><b>{s.committeeCount}</b><span>{d.f3}</span></div>
        </div>
        <div className="head" style={{ margin: "56px 0 24px" }}>
          <h2 style={{ fontSize: "clamp(22px,3vw,30px)" }}>{d.seasons_h}</h2>
        </div>
        {seasons.some((s) => s.upcoming) && (
          <div className="committees next-wrap">
            {seasons.filter((s) => s.upcoming).map((s) => (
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
          {seasons.filter((s) => !s.upcoming).map((s, i) => (
            <Link className="com" key={s.slug} href={`/${lang}/seasons/${s.slug}`}>
              {s.images?.[0] && <img className="cover-thumb" src={s.images[0].url} alt="" loading="lazy" style={focusStyle(s.images[0].focus)} />}
              <small>{i === 0 ? d.latest_l : d.past_l}</small>
              <h3>{s.title[lang]} · {s.date[lang]}</h3>
              <p>{s.summary[lang]}</p>
              <span className="more">{d.view_details}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
