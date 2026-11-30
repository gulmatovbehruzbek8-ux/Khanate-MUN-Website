import type { Metadata } from "next";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import { site } from "@/content/site";
import { getDict, getLang } from "@/lib/i18n";
import { getSettings } from "@/lib/settings";
import { getSeasons } from "@/lib/seasons";
import { getAlternates } from "@/lib/seo";
import Gallery from "@/components/Gallery";

export const revalidate = 600;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDict(lang);
  return {
    title: "KhanateMUN",
    description: d.lead,
    alternates: getAlternates(lang, ""),
    openGraph: {
      title: "KhanateMUN",
      description: d.lead,
      url: `/${lang}`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "KhanateMUN",
      description: d.lead,
      images: ["/og.jpg"],
    },
  };
}

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const d = getDict(lang);
  const { nextSeasonStart } = await getSettings();
  const seasons = await getSeasons();
  const upcoming = seasons.find((s) => s.upcoming);
  const withPhotos = seasons.find((s) => !s.upcoming && s.images && s.images.length > 0);
  const tiles = [
    {
      href: "about",
      t: d.t1,
      s: d.t1d,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4" />
          <path d="M12 8h.01" />
        </svg>
      ),
    },
    {
      href: "committees",
      t: d.t2,
      s: d.t2d,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M2 12h20" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
    {
      href: "register",
      t: d.t3,
      s: d.t3d,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 20h9" />
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
        </svg>
      ),
    },
    {
      href: "team",
      t: d.t4,
      s: d.t4d,
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];
  return (
    <>
      <header className="hero">
        <div className="wrap">
          <div>
            <div className="eyebrow">{d.eyebrow}</div>
            <h1>{d.h1}</h1>
            <p className="lead">{d.lead}</p>
            <div className="cta">
              <Link className="btn" href={`/${lang}/register`}>{d.cta1}</Link>
              <Link className="btn ghost" href={`/${lang}/committees`}>{d.cta2}</Link>
            </div>
            <div className="hero-social">
              <a href={site.social.telegram} target="_blank" rel="noopener noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 2-7 20-4-9-9-4Z" />
                  <path d="M22 2 11 13" />
                </svg>
                <span>Telegram · @KhanateMUN_Official</span>
              </a>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <span>Instagram · @khanatemun_official</span>
              </a>
            </div>
          </div>
          <div className="crest">
            <img
              alt={
                lang === "uz"
                  ? "KhanateMUN ramzi: yarim oy va zaytun gulchambari ichida Kalta Minor va Juma minorasi"
                  : "KhanateMUN emblem: Kalta Minor and Juma minaret inside a crescent and olive wreath"
              }
              src="/logo.jpg"
              width={660}
              height={660}
            />
          </div>
        </div>
      </header>
      {nextSeasonStart && new Date(nextSeasonStart).getTime() > Date.now() ? (
        <Countdown lang={lang} dict={d} startsAt={nextSeasonStart} />
      ) : (
        <div className="cdband soon">
          <div className="wrap">
            <div>
              <div className="eyebrow">{d.soon_l}</div>
              <div className="soon-t">{d.soon}</div>
            </div>
            <a className="btn" href={site.social.telegram}>{d.soon_cta}</a>
          </div>
        </div>
      )}
      {upcoming && (
        <section className="next-home">
          <div className="wrap">
            <div className="next-card">
              <div className="next-tag">{d.soon_l}</div>
              <h2>{upcoming.title[lang]}{upcoming.date[lang] ? ` · ${upcoming.date[lang]}` : ""}</h2>
              {upcoming.venue[lang] && (
                <div className="next-venue" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {upcoming.venue[lang]}
                </div>
              )}
              {upcoming.summary[lang] && <p>{upcoming.summary[lang]}</p>}
              <div className="cta">
                <Link className="btn" href={`/${lang}/register`}>{d.cta1}</Link>
                <Link className="btn ghost" href={`/${lang}/seasons/${upcoming.slug}`}>{d.view_details}</Link>
              </div>
            </div>
          </div>
        </section>
      )}
      <section>
        <div className="wrap">
          <div className="head"><div className="eyebrow">{d.explore}</div></div>
          <div className="tiles">
            {tiles.map((t) => (
              <Link key={t.href} className="tile" href={`/${lang}/${t.href}`}>
                <span className="tile-icon">{t.icon}</span>
                <b>{t.t}</b>
                <span>{t.s}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {withPhotos && (
        <section className="moments">
          <div className="wrap">
            <div className="head" style={{ marginBottom: 22 }}>
              <div className="eyebrow" style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                  <circle cx="9" cy="9" r="2" />
                  <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                </svg>
                {d.moments_h} {withPhotos.title[lang]}
              </div>
            </div>
            <Gallery
              items={withPhotos.images!.slice(0, 6).map((im) => ({ url: im.url, caption: im.caption?.[lang] }))}
            />
            <Link className="btn ghost" href={`/${lang}/seasons/${withPhotos.slug}`}>{d.moments_cta}</Link>
          </div>
        </section>
      )}
      <section className="qa">
        <div className="wrap">
          <div>
            <h2 style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
              </svg>
              {d.qa_h}
            </h2>
            <p>{d.qa_p}</p>
          </div>
          <Link className="btn" href={`/${lang}/faq`}>{d.qa_cta}</Link>
        </div>
      </section>
    </>
  );
}
