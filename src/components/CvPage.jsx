import LinkArrow from "./LinkArrow";
import { useEffect, useRef, useState } from "react";

import Footer from "./Footer";
import SiteHeader from "./SiteHeader";
import { cv } from "../data/cv";
import { useLocale } from "../locale";

function EntryList({ entries, className = "" }) {
  return (
    <div className={`cv-entry-list ${className}`}>
      {entries.map((entry) => (
        <article className="cv-entry" key={entry.title}>
          <div className="cv-entry-heading">
            <h3>{entry.title}</h3>
            {(entry.date || entry.place) && <span>{entry.date ?? entry.place}</span>}
          </div>
          <p>{entry.body}</p>
          {entry.bullets && (
            <ul>{entry.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          )}
        </article>
      ))}
    </div>
  );
}

function notifyCvDownload() {
  const { screen, navigator } = window;
  const details = [
    "CV download clicked",
    `Time: ${new Date().toISOString()}`,
    `Page: ${window.location.href}`,
    `Referrer: ${document.referrer || "none"}`,
    `User agent: ${navigator.userAgent}`,
    `Platform: ${navigator.userAgentData?.platform || navigator.platform || "unknown"}`,
    `Languages: ${navigator.languages?.join(", ") || navigator.language || "unknown"}`,
    `Timezone: ${Intl.DateTimeFormat().resolvedOptions().timeZone || "unknown"}`,
    `Screen: ${screen.width}x${screen.height}, ${screen.colorDepth}-bit color`,
    `Viewport: ${window.innerWidth}x${window.innerHeight}`,
    `Pixel ratio: ${window.devicePixelRatio}`,
    `Touch points: ${navigator.maxTouchPoints ?? "unknown"}`,
    `CPU cores: ${navigator.hardwareConcurrency ?? "unknown"}`,
    `Device memory: ${navigator.deviceMemory ? `${navigator.deviceMemory} GB` : "unknown"}`,
    `Connection: ${navigator.connection?.effectiveType || "unknown"}`,
  ].join("\n");

  if (!navigator.sendBeacon?.("/api/cv-download", details)) {
    fetch("/api/cv-download", {
      method: "POST",
      body: details,
      keepalive: true,
    }).catch(() => {});
  }
}

function handleCvDownload() {
  try {
    notifyCvDownload();
  } catch {
    // A notification failure must not prevent opening the PDF print dialog.
  }
  window.print();
}

export default function CvPage() {
  const locale = useLocale();
  const content = cv[locale];
  const contact = cv.contact;
  const pageRef = useRef(null);
  const [dockPrintControl, setDockPrintControl] = useState(false);

  useEffect(() => {
    const updatePrintControl = () => {
      const pageBottom = pageRef.current?.getBoundingClientRect().bottom;
      setDockPrintControl(pageBottom !== undefined && pageBottom <= window.innerHeight - 22);
    };

    updatePrintControl();
    window.addEventListener("scroll", updatePrintControl, { passive: true });
    window.addEventListener("resize", updatePrintControl);
    return () => {
      window.removeEventListener("scroll", updatePrintControl);
      window.removeEventListener("resize", updatePrintControl);
    };
  }, []);

  return (
    <div className="cv-shell">
      <SiteHeader />
      <main className="cv-page" ref={pageRef}>
        <header className="cv-intro">
          <div className="cv-intro-copy">
            <h1>Nick Esselman</h1>
            <p className="cv-summary">{content.intro}</p>
            <address className="cv-contact" aria-label={content.contact}>
              <div>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
                <a href={`https://${contact.site}`}>{contact.site}</a>
                <a href={`https://${contact.github}`} target="_blank" rel="noreferrer">{contact.github}</a>
                <a href={`https://${contact.linkedin}`} target="_blank" rel="noreferrer">{contact.linkedin}</a>
              </div>
            </address>
          </div>
          <figure className="cv-portrait">
            <img
              src="/images/cv/nick-esselman-edith-van-aken.webp"
              width="960"
              height="1200"
              alt="Nick Esselman"
              fetchPriority="high"
            />
          </figure>
        </header>

        <section className="cv-section cv-profile" aria-labelledby="cv-profile-heading">
          <h2 id="cv-profile-heading">{content.profile}</h2>
          <p>{content.profileBody}</p>
        </section>

        <section className="cv-section" aria-labelledby="cv-client-heading">
          <h2 id="cv-client-heading">{content.clientWork}</h2>
          <EntryList entries={content.clients} className="cv-client-list" />
        </section>

        <section className="cv-section" aria-labelledby="cv-work-heading">
          <h2 id="cv-work-heading">{content.selectedWork}</h2>
          <EntryList entries={content.projects} />
        </section>

        <section className="cv-section cv-details" aria-label={`${content.skills} and ${content.education}`}>
          <div>
            <h2>{content.skills}</h2>
            <dl className="cv-skills">
              {content.skillGroups.map(([name, values]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{values}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="cv-education">
            <h2>{content.education}</h2>
            <p>{content.educationBody}</p>
            <p>{content.languages}</p>
          </div>
        </section>

        <section className="cv-section cv-events" aria-labelledby="cv-events-heading">
          <h2 id="cv-events-heading">{content.hackathons}</h2>
          <EntryList entries={content.events} />
        </section>
        <p className="cv-document-footer">{content.footer}</p>
        <div className={`cv-print-control${dockPrintControl ? " is-docked" : ""}`}>
          <button className="cv-print-button" type="button" onClick={handleCvDownload}>
            {content.print} <LinkArrow />
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
}
