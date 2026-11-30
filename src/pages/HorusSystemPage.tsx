import { useEffect, useState } from "react";
import { BackToTopButton } from "../components/BackToTopButton";
import { HorusProductArtwork } from "../components/HorusProductArtwork";
import {
  HORUS_ASSETS, HORUS_RELEASES, HORUS_SCREENSHOTS, PRODUCT_COPY,
  type ProductLanguage,
} from "../features/horus-product/presentation/horusProductContent";
import "./HorusSystemPage.css";

const SECTIONS = ["solutions", "capabilities", "screenshots", "downloads", "support"] as const;
const LEGAL_LINKS = ["/horus/privacy-policy", "/horus/terms", "/horus/account-deletion", "/horus/support"];

export function HorusSystemPage() {
  const [language, setLanguage] = useState<ProductLanguage>("en");
  const copy = PRODUCT_COPY[language];

  useEffect(() => {
    const title = document.title;
    const lang = document.documentElement.lang;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const description = meta?.content;
    document.title = copy.title;
    document.documentElement.lang = language;
    if (meta) meta.content = copy.description;
    return () => {
      document.title = title;
      document.documentElement.lang = lang;
      if (meta && description !== undefined) meta.content = description;
    };
  }, [copy, language]);

  return (
    <>
      <main className="horus-product" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
        <a className="horus-skip-link" href="#horus-content">{copy.skip}</a>
        <header className="horus-header glass-panel">
          <a className="brand-lockup" href="/" aria-label={copy.home}>
            <span className="brand-mark glow-gold">KN</span>
            <span><strong>KING NARMAR</strong><small>Software Solutions</small></span>
          </a>
          <nav className="horus-nav" aria-label={copy.navigation}>
            {SECTIONS.map((section, index) => <a key={section} href={`#${section}`}>{copy.labels[index]}</a>)}
          </nav>
          <div className="horus-language" role="group" aria-label={copy.language}>
            <button type="button" lang="en" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <button type="button" lang="ar" aria-pressed={language === "ar"} onClick={() => setLanguage("ar")}>عربي</button>
          </div>
        </header>

        <div id="horus-content">
          <section className="horus-hero horus-shell" aria-labelledby="horus-title">
            <div>
              <p className="horus-kicker">{copy.kicker}</p>
              <h1 id="horus-title" dir="ltr">H.O.R.U.S<span>System</span></h1>
              <p className="horus-full-name">{copy.fullName}</p>
              <p className="horus-intro">{copy.intro}</p>
              <div className="horus-actions">
                <a className="btn btn-primary" href="#downloads">{copy.download}</a>
                <a className="btn btn-secondary" href="/horus/support">{copy.supportAction}</a>
              </div>
              <div className="horus-platform-summary">
                {HORUS_RELEASES.map(({ platform, status }) => (
                  <div className="glass-card" key={platform}>
                    <strong>{copy.platform[platform]}</strong>
                    <small className={`horus-status horus-status--${status}`}>{copy.status[status]}</small>
                  </div>
                ))}
              </div>
            </div>
            <HorusProductArtwork alt={copy.artworkAlt} caption={copy.artworkCaption} />
          </section>

          <section className="horus-section horus-shell" id="solutions" aria-labelledby="horus-solutions-title">
            <p className="horus-kicker">{copy.labels[0]}</p>
            <h2 id="horus-solutions-title">{copy.solutionHeading}</h2>
            <div className="horus-three-grid">
              {copy.solutions.map(([label, title, description]) => (
                <article className="horus-card glass-panel" key={label}>
                  <p className="horus-kicker">{label}</p><h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="horus-section horus-shell" id="capabilities" aria-labelledby="horus-capabilities-title">
            <p className="horus-kicker">{copy.labels[1]}</p>
            <h2 id="horus-capabilities-title">{copy.capabilityHeading}</h2>
            <div className="horus-capabilities">
              {copy.capabilities.map(([icon, title, description]) => (
                <article className="horus-card glass-card" key={icon}>
                  <span className="horus-capability-icon" aria-hidden="true">{icon}</span>
                  <h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="horus-section horus-shell" id="screenshots" aria-labelledby="horus-screenshots-title">
            <p className="horus-kicker">{copy.labels[2]}</p>
            <h2 id="horus-screenshots-title">{copy.screenshotHeading}</h2>
            <p className="horus-section-note">{copy.screenshotNote}</p>
            <div className="horus-gallery">
              {HORUS_SCREENSHOTS.map((screen) => {
                const [title, description] = copy.screenshots[screen];
                const src = `${HORUS_ASSETS}/${screen}.png`;
                return (
                  <figure key={screen} className="horus-screenshot glass-card">
                    <a href={src} target="_blank" rel="noopener noreferrer" aria-label={`${title} — ${copy.viewImage}`}>
                      <img src={src} width={1232} height={693} loading="lazy" alt={title} />
                    </a>
                    <figcaption><h3>{title}</h3><p>{description}</p></figcaption>
                  </figure>
                );
              })}
            </div>
          </section>

          <section className="horus-section horus-shell" id="downloads" aria-labelledby="horus-downloads-title">
            <p className="horus-kicker">{copy.labels[3]}</p>
            <h2 id="horus-downloads-title">{copy.availabilityHeading}</h2>
            <p className="horus-section-note">{copy.availabilityNote}</p>
            <div className="horus-download-grid">
              {HORUS_RELEASES.map(({ platform, status, url }) => (
                <article className="horus-card horus-download-card glass-panel" key={platform}>
                  <div className="horus-download-top">
                    <span className="horus-store-mark" aria-hidden="true">{platform === "windows" ? "WIN" : "AND"}</span>
                    <span className={`horus-status horus-status--${status}`}>{copy.status[status]}</span>
                  </div>
                  <h3>{copy.platform[platform]}</h3>
                  <p>{copy.storeDescription[platform]}</p>
                  {url && status !== "publishing" ? (
                    <a className="btn btn-primary" href={url} target="_blank" rel="noopener noreferrer">
                      {status === "closed-testing" ? copy.testerOnly : copy.publicDownload} — {copy.store[platform]}
                    </a>
                  ) : (
                    <button type="button" disabled className="btn horus-store-pending">
                      {copy.store[platform]}<small>{copy.pending}</small>
                    </button>
                  )}
                </article>
              ))}
            </div>
            <p className="horus-section-note">{copy.ios}</p>
            <p className="horus-rollout-note">{copy.safetyNote}</p>
          </section>

          <section className="horus-section horus-shell" id="support" aria-labelledby="horus-support-title">
            <div className="horus-support glass-panel">
              <p className="horus-kicker">{copy.labels[4]}</p>
              <h2 id="horus-support-title">{copy.supportHeading}</h2>
              <p>{copy.supportText}</p>
              <div className="horus-actions">
                {LEGAL_LINKS.map((href, index) => <a className="btn btn-secondary" key={href} href={href}>{copy.legal[index]}</a>)}
              </div>
            </div>
          </section>
        </div>
        <footer className="horus-footer horus-shell">
          <span>{copy.footer}</span><a href="/#projects">{copy.allProjects}</a>
        </footer>
      </main>
      <BackToTopButton />
    </>
  );
}
