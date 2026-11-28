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
            <span className="more">{d.contact_tg} →</span>
          </a>

          <a className="com" href={site.social.instagram} target="_blank" rel="noopener noreferrer">
            <small>Instagram</small>
            <h3>@khanatemun_official</h3>
            <p>{d.contact_ig_d}</p>
            <span className="more">{d.contact_ig} →</span>
          </a>

          <a className="com" href="https://t.me/Olloshukur_1403" target="_blank" rel="noopener noreferrer">
            <small>{d.contact_direct}</small>
            <h3>@Olloshukur_1403</h3>
            <p>{d.contact_direct_d}</p>
            <span className="more">Telegram →</span>
          </a>

          <div className="com">
            <small>{d.venue_l}</small>
            <h3>{d.f2}</h3>
            <p>{d.contact_venue_d}</p>
            <Link className="more" href={`/${lang}/about`}>{d.n_about} →</Link>
          </div>
        </div>

        <div className="cta" style={{ marginTop: 32 }}>
          <Link className="btn" href={`/${lang}/register`}>{d.cta1}</Link>
          <Link className="btn ghost" href={`/${lang}/faq`}>{d.n_faq}</Link>
        </div>
      </div>
    </section>
  );
}
