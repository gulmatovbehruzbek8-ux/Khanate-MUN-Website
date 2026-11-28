import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getDict, getLang } from "@/lib/i18n";
import { getAlternates } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const lang = await getLang(params);
  const d = getDict(lang);
  const title = `${d.n_contact} · KhanateMUN`;
  return {
    title: d.n_contact,
    description: d.contact_p,
    alternates: getAlternates(lang, "/contact"),
    openGraph: {
      title,
      description: d.contact_p,
      url: `/${lang}/contact`,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "KhanateMUN, Model United Nations, Khiva" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: d.contact_p,
      images: ["/og.jpg"],
    },
  };
}

export default async function Contact({ params }: { params: Promise<{ lang: string }> }) {
  const lang = await getLang(params);
  const d = getDict(lang);

  return (
    <section className="inner">
      <div className="wrap">
        <div className="head">
          <div className="eyebrow">{d.n_contact}</div>
          <h2>{d.contact_h}</h2>
          <p>{d.contact_p}</p>
        </div>

        <div className="committees">
          <a className="com" href={site.social.telegram} target="_blank" rel="noopener noreferrer">
            <small>Telegram</small>
            <h3>@KhanateMUN_Official</h3>
            <p>{d.contact_tg_d}</p>
            <span className="more" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="m22 2-7 20-4-9-9-4Z" />
                <path d="M22 2 11 13" />
              </svg>
              {d.contact_tg} →
            </span>
          </a>

          <a className="com" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
            <small>Instagram</small>
            <h3>@khanatemun_official</h3>
            <p>{d.contact_ig_d}</p>
            <span className="more" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
              {d.contact_ig} →
            </span>
          </a>

          <div className="com contact-map-card">
            <small>{d.venue_l}</small>
            <h3>{d.f2}</h3>
            <p>{d.contact_venue_d}</p>
            <div className="contact-map">
              <iframe
                title={d.f2}
                src="https://maps.google.com/maps?q=Presidential+School+in+Khiva,+Uzbekistan&t=&z=16&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <a
              className="more"
              href="https://maps.google.com/?q=Presidential+School+in+Khiva,+Uzbekistan"
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: 7 }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Google Maps →
            </a>
          </div>
        </div>

        <div className="cta" style={{ marginTop: 32 }}>
          <Link className="btn" href={`/${lang}/register`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 20h9" />
              <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
            </svg>
            {d.cta1}
          </Link>
          <Link className="btn ghost" href={`/${lang}/faq`} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
              <path d="M12 17h.01" />
            </svg>
            {d.n_faq}
          </Link>
        </div>
      </div>
    </section>
  );
}
