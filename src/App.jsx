import React, { useState } from "react";
import { SITE_META, STARTER_DOMAINS } from "./data/domains.js";

function CopyPrompt({ prompt }) {
  const [message, setMessage] = useState("");

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt);
      setMessage("Copied!");
    } catch {
      setMessage("Copy failed. Select the prompt and copy it manually.");
    }
  }

  return (
    <div className="prompt-box">
      <div className="prompt-top">
        <span className="eyebrow">READY TO COPY</span>
        <button type="button" className="copy-button" onClick={copyPrompt}>
          {message === "Copied!" ? "Copied!" : "Copy prompt"} <span aria-hidden="true">↗</span>
        </button>
      </div>
      <p className="prompt-text">{prompt}</p>
      <p className="sr-only" role="status">{message}</p>
      {message && message !== "Copied!" && <p className="copy-error">{message}</p>}
    </div>
  );
}

function DomainCard({ domain, index }) {
  const [checked, setChecked] = useState(() => new Set());
  const total = domain.preTestRubric.length;

  function toggleCheck(item) {
    setChecked((previous) => {
      const next = new Set(previous);
      if (next.has(item)) next.delete(item);
      else next.add(item);
      return next;
    });
  }

  return (
    <article className="domain-card" id={domain.id} aria-labelledby={`${domain.id}-title`}>
      <div className="domain-heading">
        <div>
          <p className="eyebrow">
            FIELD GUIDE <span className="domain-number">/ 0{index + 1}</span>
          </p>
          <h3 id={`${domain.id}-title`}>{domain.title}</h3>
          <p className="domain-tagline">{domain.tagline}</p>
        </div>
        <span className="domain-symbol" aria-hidden="true">0{index + 1}</span>
      </div>
      <div className="card-content">
        <section className="tools-section" aria-labelledby={`${domain.id}-tools`}>
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE TOOLBOX</p>
              <h4 id={`${domain.id}-tools`}>Where to go</h4>
            </div>
            <p>Pick a tool that fits the job.</p>
          </div>
          <div className="tool-list">
            {domain.whereToGo.map((tool) => (
              <a
                className="tool"
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                key={tool.name}
              >
                <span className="tool-info">
                  <strong>
                    {tool.name} <span aria-hidden="true">↗</span>
                  </strong>
                  <span>{tool.bestFor}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="cost">{tool.cost}</span>
              </a>
            ))}
          </div>
        </section>
        <div className="workflow-heading">
          <div>
            <p className="eyebrow">THE KITCHEN-TABLE WORKFLOW</p>
            <h4>Four steps. One useful result.</h4>
          </div>
          <span>NO PERFECT PROMPT REQUIRED.</span>
        </div>
        <section className="guide-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STEP 01</p>
              <h4>Natural words in</h4>
            </div>
          </div>
          <p className="body-copy">Start with what you know. It can sound as simple as this:</p>
          <blockquote className="natural-example">“{domain.naturalInputExample}”</blockquote>
        </section>
        <section className="guide-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STEP 02</p>
              <h4>Copy your starter prompt</h4>
            </div>
          </div>
          <p className="body-copy">Copy this prompt, fill in the brackets, and make it your own.</p>
          <CopyPrompt prompt={domain.starterPrompt} />
        </section>
        <section className="guide-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STEP 03</p>
              <h4>See the before &amp; after</h4>
            </div>
            <p>Example from {domain.beforeAfter.date}</p>
          </div>
          <div className="comparison">
            <div className="comparison-item before">
              <p className="eyebrow">BEFORE</p>
              <p>{domain.beforeAfter.before}</p>
            </div>
            <div className="comparison-item after">
              <p className="eyebrow">AFTER</p>
              <p>{domain.beforeAfter.after}</p>
            </div>
          </div>
        </section>
        <section className="guide-section checklist-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">STEP 04</p>
              <h4>Give it a human check</h4>
            </div>
            <p>A quick human check goes a long way.</p>
          </div>
          <fieldset className="checklist">
            <legend className="sr-only">Pre-test checklist for {domain.title}</legend>
            {domain.preTestRubric.map((item) => (
              <label className="checklist-item" key={item}>
                <input
                  type="checkbox"
                  checked={checked.has(item)}
                  onChange={() => toggleCheck(item)}
                />
                <span>{item}</span>
              </label>
            ))}
          </fieldset>
          <p className="check-progress" aria-live="polite" aria-atomic="true">
            {checked.size} / {total} checks passed{checked.size === total ? " — Ready to ship" : ""}
          </p>
        </section>
      </div>
      <div className="card-footer">
        <span />
        <span>Last verified on {domain.lastVerified}</span>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top">
            <span className="brand-mark" aria-hidden="true">✳</span>
            {SITE_META.brand}
            <span className="brand-dot">.</span>
          </a>
          <a className="header-link" href="#trust">
            Our promise <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>
      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow hero-label">
            <span className="status-dot" /> THE PRACTICAL AI FIELD GUIDE
          </p>
          <h1>
            Make AI <em>useful.</em>
          </h1>
          <p className="hero-description">
            No hype. No paid sponsors. Just tested AI workflows you can copy and use today.
          </p>
          <div className="hero-jump">
            <p className="eyebrow">
              PICK YOUR STARTING POINT <span aria-hidden="true">↓</span>
            </p>
            <nav className="guide-nav" aria-label="Jump to a starter guide">
              {STARTER_DOMAINS.map((domain, index) => (
                <a href={`#${domain.id}`} key={domain.id}>
                  <span>0{index + 1}</span> {domain.title} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          </div>
        </section>
        <section className="guides wrap" id="guides" aria-labelledby="guides-title">
          <div className="guides-intro">
            <div>
              <p className="eyebrow">THE DAY-1 STARTER GUIDES / 01—02</p>
              <h2 id="guides-title">
                Real work, <em>made simpler.</em>
              </h2>
            </div>
            <p>
              Bring the messy first draft. Leave with a useful next step. These guides are built for
              the work in front of you.
            </p>
          </div>
          <div className="domain-list">
            {STARTER_DOMAINS.map((domain, index) => (
              <DomainCard key={domain.id} domain={domain} index={index} />
            ))}
          </div>
        </section>
      </main>
      <footer className="site-footer" id="trust">
        <div className="wrap">
          <div className="footer-heading">
            <div>
              <p className="eyebrow">NO FINE PRINT</p>
              <h2>Trust is in the details.</h2>
            </div>
            <p className="verified-badge">
              <span aria-hidden="true">●</span> Last verified on{" "}
              <strong>{SITE_META.lastVerified}</strong>
            </p>
          </div>
          <div className="footer-grid">
            <section className="disclosure-card" aria-labelledby="disclosure-title">
              <p className="eyebrow">OUR PROMISE</p>
              <h3 id="disclosure-title">We stay independent on purpose.</h3>
              <p>{SITE_META.fundingDisclosure}</p>
              <div
                className="connect-cta"
                style={{
                  marginTop: "1.25rem",
                  paddingTop: "1rem",
                  borderTop: "1px solid rgba(255,255,255,0.18)",
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <p style={{ margin: 0 }}>
                  Want this set up for your team? Fixed-price workflow setup and custom guides.
                </p>
                <a
                  className="copy-button"
                  href="https://ericscott.ai/connect"
                  style={{ display: "inline-block", textDecoration: "none", whiteSpace: "nowrap" }}
                >
                  Book a quick chat <span aria-hidden="true">→</span>
                </a>
              </div>
            </section>
            <section className="changes" aria-labelledby="changes-title">
              <p className="eyebrow">THE RECORD</p>
              <h3 id="changes-title">What’s changed</h3>
              <ul>
                {SITE_META.changeLog.map((entry) => (
                  <li key={`${entry.date}-${entry.note}`}>
                    <strong>{entry.date}</strong>
                    <span>{entry.note}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
          <div className="footer-bottom">
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark" aria-hidden="true">✳</span>
              {SITE_META.brand}
              <span className="brand-dot">.</span>
            </a>
            <p>Useful tools. Honest guidance. More time for what matters.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
