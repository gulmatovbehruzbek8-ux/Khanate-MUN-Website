import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSeason, getSeasons } from "@/lib/seasons";
import { getDict, getLang } from "@/lib/i18n";
import { getAlternates } from "@/lib/seo";
import Gallery, { CoverImage } from "@/components/Gallery";

type P = { params: Promise<{ lang: string; slug: string }> };

// Seasons and committees are added from the admin panel; cached with ISR (and revalidated on admin save).
export const revalidate = 3600;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang(params);
  const s = await getSeason(slug);
  if (!s) return { title: "Not found" };
  const title = `${s.title[lang]} · ${s.date[lang]}`;
  const description = s.summary[lang];
  return {
    title,
    description,
    alternates: getAlternates(lang, `/seasons/${slug}`),
    openGraph: {
      title: `${title} · KhanateMUN`,
      description,
      url: `/${lang}/seasons/${slug}`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · KhanateMUN`,
      description,
      images: ["/og.jpg"],
    },
  };
}

const fmt = (n: number) => `${n.toLocaleString("en-US").replace(/,/g, " ")} UZS`;

const iconWrap = { display: "inline-flex", alignItems: "center", gap: 6 } as const;
const iconColor = { display: "inline-flex", color: "var(--accent)", flexShrink: 0 } as const;

const CalendarIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
);

const PinIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const GlobeIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M2 12h20" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </svg>
);

const SparkleIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 12l2 2 4-4" />
    <circle cx="12" cy="12" r="10" />
  </svg>
);

const TagIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
    <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
  </svg>
);

const ClockIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
);

export default async function SeasonPage({ params }: P) {
  const lang = await getLang(params);
  const s = await getSeason((await params).slug);
  if (!s) notFound();
  const d = getDict(lang);

  return (
    <section className="inner">
      <div className="wrap">
        <Link className="crumb" href={`/${lang}/seasons`}>← {d.all_seasons}</Link>
        <div className="head" style={{ marginTop: 22 }}>
          {s.upcoming && <div className="next-tag">{d.soon_l}</div>}
          <div className="eyebrow">{s.date[lang]}</div>
          <h2>{s.title[lang]}</h2>
          <p>{s.summary[lang]}</p>
          {s.upcoming && <Link className="btn" href={`/${lang}/register`} style={{ marginTop: 18 }}>{d.cta1}</Link>}
        </div>

        {s.images?.[0] && (
          <figure className="cover">
            <CoverImage item={{ url: s.images[0].url, caption: s.images[0].caption?.[lang] || s.title[lang], focus: s.images[0].focus }} />
          </figure>
        )}

        <div className="detail">
          <div>
            <section>
              <h3 style={iconWrap}><span style={iconColor}><GlobeIcon /></span>{d.committees_l}</h3>
              <div className="committees" style={{ gridTemplateColumns: "1fr" }}>
                {s.committees.map((c) => (
                  <Link className="com" key={c.slug} href={`/${lang}/committees/${c.slug}`}>
                    <small>{c.body[lang]}</small>
                    <h3>{c.agenda[lang]}</h3>
                    <span className="more">{d.view_details}</span>
                  </Link>
                ))}
              </div>
            </section>
            <section>
              <h3 style={iconWrap}><span style={iconColor}><SparkleIcon /></span>{s.upcoming ? d.perks_up : d.perks_l}</h3>
              <ul className="list">
                {s.perks.map((p, i) => (
                  <li key={i}>{p[lang]}</li>
                ))}
              </ul>
            </section>
          </div>

          <div>
            <section>
              <dl className="meta">
                <div><dt style={iconWrap}><span style={iconColor}><CalendarIcon /></span>{d.date_l}</dt><dd>{s.date[lang]}</dd></div>
                <div><dt style={iconWrap}><span style={iconColor}><PinIcon /></span>{d.venue_l}</dt><dd>{s.venue[lang]}</dd></div>
                <div><dt style={iconWrap}><span style={iconColor}><GlobeIcon /></span>{d.committees_l}</dt><dd>{s.committees.length}</dd></div>
              </dl>
            </section>
            <section>
              <h3 style={iconWrap}><span style={iconColor}><TagIcon /></span>{d.fees_l}</h3>
              <dl className="meta">
                {s.fees.map((f, i) => (
                  <div key={i}>
                    <dt>{f.label[lang]}</dt>
                    <dd>{f.free ? d.free_l : fmt(f.uzs)}</dd>
                  </div>
                ))}
              </dl>
            </section>
            {s.keyDates && (
              <section>
                <h3 style={iconWrap}><span style={iconColor}><ClockIcon /></span>{d.keydates_l}</h3>
                <dl className="meta">
                  {s.keyDates.map((k, i) => (
                    <div key={i}>
                      <dt>{k.label[lang]}</dt>
                      <dd>{k.date[lang]}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}
          </div>
        </div>

        {s.images && s.images.length > 0 && (
          <>
            {s.images.length > 1 && <div className="subhead">{d.gallery_l}</div>}
            <Gallery items={s.images.map((im) => ({ url: im.url, caption: im.caption?.[lang], focus: im.focus }))} from={1} />
          </>
        )}

        <div className="subhead">{d.reg_prompt}</div>
        <Link className="btn" href={`/${lang}/register`}>{d.cta1}</Link>
      </div>
    </section>
  );
}
