import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findCommittee } from "@/lib/seasons";
import { getDict, getLang } from "@/lib/i18n";
import { getAlternates } from "@/lib/seo";
import Gallery from "@/components/Gallery";

type P = { params: Promise<{ lang: string; slug: string }> };

// Seasons and committees are added from the admin panel; cached with ISR (and revalidated on admin save).
export const revalidate = 3600;

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang(params);
  const found = await findCommittee(slug);
  if (!found) return { title: "Not found" };
  const title = `${found.committee.body[lang]} · ${found.season.title[lang]}`;
  const description = found.committee.agenda[lang] || found.committee.about[lang];
  return {
    title,
    description,
    alternates: getAlternates(lang, `/committees/${slug}`),
    openGraph: {
      title: `${title} · KhanateMUN`,
      description,
      url: `/${lang}/committees/${slug}`,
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

const iconWrap = { display: "inline-flex", alignItems: "center", gap: 6 } as const;
const iconColor = { display: "inline-flex", color: "var(--accent)", flexShrink: 0 } as const;

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 16v-4" />
    <path d="M12 8h.01" />
  </svg>
);

const UsersIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
  </svg>
);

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

const LayersIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

export default async function CommitteePage({ params }: P) {
  const lang = await getLang(params);
  const found = await findCommittee((await params).slug);
  if (!found) notFound();
  const { season, committee: c } = found;
  const d = getDict(lang);
  const others = season.committees.filter((o) => o.slug !== c.slug);

  return (
    <section className="flags inner">
      <div className="wrap">
        <Link className="crumb" href={`/${lang}/committees`}>← {d.back_com}</Link>
        <div className="head" style={{ marginTop: 22, maxWidth: "none" }}>
          <div className="eyebrow">{c.body[lang]} · {season.title[lang]}</div>
          <h2 className="agenda">{c.agenda[lang]}</h2>
        </div>

        <div className="detail">
          <div>
            <section>
              <h3 style={iconWrap}><span style={iconColor}><InfoIcon /></span>{d.about_body}</h3>
              <p style={{ color: "var(--mute)", margin: 0 }}>{c.about[lang]}</p>
            </section>
            <section>
              <h3 style={iconWrap}><span style={iconColor}><UsersIcon /></span>{d.chairs_l}</h3>
              {c.chairs ? (
                <dl className="meta">
                  {c.chairs.map((ch) => (
                    <div key={ch.name}>
                      <dt>{ch.role === "head" ? d.head_chair : d.co_chair}</dt>
                      <dd>{ch.name}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p style={{ color: "var(--mute)", margin: 0 }}>{d.chairs_none}</p>
              )}
            </section>
          </div>

          <div>
            <section>
              <dl className="meta">
                <div><dt style={iconWrap}><span style={iconColor}><LayersIcon /></span>{d.season_of}</dt><dd><Link href={`/${lang}/seasons/${season.slug}`}>{season.title[lang]}</Link></dd></div>
                <div><dt style={iconWrap}><span style={iconColor}><CalendarIcon /></span>{d.date_l}</dt><dd>{season.date[lang]}</dd></div>
                <div><dt style={iconWrap}><span style={iconColor}><PinIcon /></span>{d.venue_l}</dt><dd>{season.venue[lang]}</dd></div>
                {c.language && <div><dt style={iconWrap}><span style={iconColor}><GlobeIcon /></span>{d.lang_l}</dt><dd>{c.language[lang]}</dd></div>}
              </dl>
            </section>
          </div>
        </div>

        {c.images && c.images.length > 0 && (
          <>
            <div className="subhead">{d.gallery_l}</div>
            <Gallery items={c.images.map((im) => ({ url: im.url, focus: im.focus }))} />
          </>
        )}

        <div className="subhead">{d.more_com}</div>
        <div className="committees">
          {others.map((o) => (
            <Link className="com" key={o.slug} href={`/${lang}/committees/${o.slug}`}>
              <small>{o.body[lang]}</small>
              <h3>{o.agenda[lang]}</h3>
              <span className="more">{d.view_details}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
