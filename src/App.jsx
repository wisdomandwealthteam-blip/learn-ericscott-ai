
‎.gitignore‎
+3
Lines changed: 3 additions & 0 deletions
Diff line number	Diff line change
node_modules/
dist/
.DS_Store
‎package.json‎
+18
Lines changed: 18 additions & 0 deletions
Diff line number	Diff line change
{
  "name": "learn-ericscott-ai",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "19.3.1",
    "react-dom": "19.3.1"
  },
  "devDependencies": {
    "vite": "8.4.6"
  }
}
‎index.html‎
+15
Lines changed: 15 additions & 0 deletions
Diff line number	Diff line change
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="A practical, plain-English starting point for using AI in your everyday work." />
    <meta name="theme-color" content="#f7f5ef" />
    <link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Ctext y='52' font-size='54' fill='%23df7756'%3E%E2%9C%B3%3C/text%3E%3C/svg%3E" />
    <title>learn.ericscott.ai — Make AI useful</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
‎src/data/domains.js‎
+109
Lines changed: 109 additions & 0 deletions
Diff line number	Diff line change
// src/data/domains.js
// learn.ericscott.ai — Day-1 Starter Domains
// Last verified on: December 26, 2026
export const SITE_META = {
  brand: "learn.ericscott.ai",
  lastVerified: "December 26, 2026",
  fundingDisclosure:
    "No paid sponsors, no affiliate kickbacks, and no hidden ad placements. Every tool recommendation here is tested and listed plainly by Aspects Media Group LLC.",
  changeLog: [
    {
      date: "December 26, 2026",
      note: "Day-1 launch data added for Video & Creative and Business Ops & Admin.",
    },
  ],
};
export const STARTER_DOMAINS = [
  {
    id: "video-creative",
    title: "Video & Creative",
    tagline:
      "Turn rough phone clips, raw ideas, or messy scripts into clean hooks, edits, and posts—without sounding like a robot.",
    whereToGo: [
      {
        name: "Gemini / ChatGPT (Script & Hook Structuring)",
        url: "https://gemini.google.com",
        cost: "Free tier available",
        bestFor: "Cutting fluff out of a script, pacing hooks, and drafting shot lists.",
      },
      {
        name: "CapCut Desktop / Mobile",
        url: "https://www.capcut.com",
        cost: "Free core tools",
        bestFor: "Fast auto-captions, trimming dead air, and vertical framing.",
      },
    ],
    naturalInputExample:
      "I filmed a 2-minute rant in my truck about why small businesses waste money on software they don't use. Help me cut it into a tight 30-second video.",
    starterPrompt: `Act like a sharp, plain-English video editor sitting at my kitchen table.
Here is my rough idea: [PASTE YOUR RAW THOUGHTS OR TRANSCRIPT].
Give me:
1. Three opening hooks under 10 words that stop someone from scrolling (no hype or clickbait).
2. A tight 30-second spoken script using my own voice—cut the fluff, keep the punch.
3. One simple visual cue for what should be on screen during each line.
Do not use buzzwords like "game-changer," "unlock," or "dive in."`,
    beforeAfter: {
      date: "December 26, 2026",
      before:
        "\"Hey guys, so today I wanted to talk about how a lot of small business owners end up paying for all these different apps and subscriptions every single month and they don't even log into half of them...\"",
      after:
        "\"Check your bank statement. You're probably paying for three apps nobody on your team opened this month. Cancel two today—keep the one that actually saves you an hour.\"",
    },
    preTestRubric: [
      "Does it still sound like you talking out loud?",
      "Is the main point clear inside the first 3 seconds?",
      "Did it cut filler words without inventing claims you didn't make?",
      "Is there a clear, single next step at the end?",
    ],
    lastVerified: "December 26, 2026",
  },
  {
    id: "business-ops-admin",
    title: "Business Ops & Admin",
    tagline:
      "Clear out repetitive emails, messy notes, quotes, and weekly admin noise in minutes instead of losing your evening.",
    whereToGo: [
      {
        name: "Google Workspace / Gmail (Built-in drafts & organization)",
        url: "https://workspace.google.com",
        cost: "Included with Workspace plan",
        bestFor: "Turning rough bullet points into clean client replies and follow-ups.",
      },
      {
        name: "Gemini / Claude (Document & SOP cleanup)",
        url: "https://gemini.google.com",
        cost: "Free tier available",
        bestFor: "Summarizing long threads, drafting quotes, and spotting missing details.",
      },
    ],
    naturalInputExample:
      "A potential client asked for pricing on a small project, I need to tell them it depends on scope, ask 3 quick questions, and keep it friendly.",
    starterPrompt: `Write a short, respectful reply email I can actually send without editing for 20 minutes.
Situation: [WHAT THEY ASKED].
What I need from them: [LIST 2-3 THINGS].
Rules:
- Keep it under 120 words.
- Plain, confident, warm tone—no corporate fluff or fake urgency.
- End with one simple yes/no or time-pick question so they can reply fast.
- If I forgot an important detail, flag it below the email instead of guessing.`,
    beforeAfter: {
      date: "December 26, 2026",
      before:
        "\"Thank you so much for reaching out! We would love the opportunity to synergize and explore how our tailored solutions can align with your strategic goals. Please let us know when you are available to hop on a discovery call...\"",
      after:
        "\"Thanks for reaching out. Pricing depends on two things: how many pages you need and when you want to go live. Reply with quick answers to those two, and I'll send back a firm quote the same day.\"",
    },
    preTestRubric: [
      "Can a busy person read the whole email in under 20 seconds?",
      "Did the AI avoid making up prices, dates, or promises you didn't approve?",
      "Is the ask at the bottom easy to answer in one line?",
      "Are zero placeholder brackets left behind before you hit send?",
    ],
    lastVerified: "December 26, 2026",
  },
];
‎src/main.jsx‎
+6
Lines changed: 6 additions & 0 deletions
Diff line number	Diff line change
import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";
createRoot(document.getElementById("root")).render(<App />);
‎src/App.jsx‎
+181
Lines changed: 181 additions & 0 deletions
Diff line number	Diff line change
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
          <p className="eyebrow">FIELD GUIDE <span className="domain-number">/ 0{index + 1}</span></p>
          <h3 id={`${domain.id}-title`}>{domain.title}</h3>
          <p className="domain-tagline">{domain.tagline}</p>
        </div>
        <span className="domain-symbol" aria-hidden="true">0{index + 1}</span>
      </div>
      <div className="card-content">
        <section className="tools-section" aria-labelledby={`${domain.id}-tools`}>
          <div className="section-heading">
            <div><p className="eyebrow">THE TOOLBOX</p><h4 id={`${domain.id}-tools`}>Where to go</h4></div>
            <p>Pick a tool that fits the job.</p>
          </div>
          <div className="tool-list">
            {domain.whereToGo.map((tool) => (
              <a className="tool" href={tool.url} target="_blank" rel="noopener noreferrer" key={tool.name}>
                <span className="tool-info">
                  <strong>{tool.name} <span aria-hidden="true">↗</span></strong>
                  <span>{tool.bestFor}</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
                <span className="cost">{tool.cost}</span>
              </a>
            ))}
          </div>
        </section>
        <div className="workflow-heading">
          <div><p className="eyebrow">THE KITCHEN-TABLE WORKFLOW</p><h4>Four steps. One useful result.</h4></div>
          <span>NO PERFECT PROMPT REQUIRED.</span>
        </div>
        <section className="guide-section">
          <div className="section-heading">
            <div><p className="eyebrow">STEP 01</p><h4>Natural words in</h4></div>
          </div>
          <p className="body-copy">Start with what you know. It can sound as simple as this:</p>
          <blockquote className="natural-example">“{domain.naturalInputExample}”</blockquote>
        </section>
        <section className="guide-section">
          <div className="section-heading">
            <div><p className="eyebrow">STEP 02</p><h4>Copy your starter prompt</h4></div>
          </div>
          <p className="body-copy">Copy this prompt, fill in the brackets, and make it your own.</p>
          <CopyPrompt prompt={domain.starterPrompt} />
        </section>
        <section className="guide-section">
          <div className="section-heading">
            <div><p className="eyebrow">STEP 03</p><h4>See the before &amp; after</h4></div>
            <p>Example from {domain.beforeAfter.date}</p>
          </div>
          <div className="comparison">
            <div className="comparison-item before"><p className="eyebrow">BEFORE</p><p>{domain.beforeAfter.before}</p></div>
            <div className="comparison-item after"><p className="eyebrow">AFTER</p><p>{domain.beforeAfter.after}</p></div>
          </div>
        </section>
        <section className="guide-section checklist-section">
          <div className="section-heading">
            <div><p className="eyebrow">STEP 04</p><h4>Give it a human check</h4></div>
            <p>A quick human check goes a long way.</p>
          </div>
          <fieldset className="checklist">
            <legend className="sr-only">Pre-test checklist for {domain.title}</legend>
            {domain.preTestRubric.map((item) => <label className="checklist-item" key={item}>
              <input type="checkbox" checked={checked.has(item)} onChange={() => toggleCheck(item)} /><span>{item}</span>
            </label>)}
          </fieldset>
          <p className="check-progress" aria-live="polite" aria-atomic="true">
            {checked.size} / {total} checks passed{checked.size === total ? " — Ready to ship" : ""}
          </p>
        </section>
      </div>
      <div className="card-footer"><span>KEEP IT HUMAN. MAKE IT USEFUL.</span><span>Last verified on {domain.lastVerified}</span></div>
    </article>
  );
}
export default function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">✳</span>{SITE_META.brand}<span className="brand-dot">.</span></a>
          <a className="header-link" href="#trust">Our promise <span aria-hidden="true">↗</span></a>
        </div>
      </header>
      <main id="top">
        <section className="hero wrap">
          <p className="eyebrow hero-label"><span className="status-dot" /> THE PRACTICAL AI FIELD GUIDE</p>
          <h1>Make AI <em>useful.</em></h1>
          <p className="hero-description">No hype. No paid sponsors. Just tested AI workflows you can copy and use today.</p>
          <div className="hero-jump">
            <p className="eyebrow">PICK YOUR STARTING POINT <span aria-hidden="true">↓</span></p>
            <nav className="guide-nav" aria-label="Jump to a starter guide">
              {STARTER_DOMAINS.map((domain, index) => <a href={`#${domain.id}`} key={domain.id}><span>0{index + 1}</span> {domain.title} <span aria-hidden="true">↗</span></a>)}
            </nav>
          </div>
        </section>
        <section className="guides wrap" id="guides" aria-labelledby="guides-title">
          <div className="guides-intro">
            <div><p className="eyebrow">THE DAY-1 STARTER GUIDES / 01—02</p><h2 id="guides-title">Real work, <em>made simpler.</em></h2></div>
            <p>Bring the messy first draft. Leave with a useful next step. These guides are built for the work in front of you.</p>
          </div>
          <div className="domain-list">{STARTER_DOMAINS.map((domain, index) => <DomainCard key={domain.id} domain={domain} index={index} />)}</div>
        </section>
      </main>
      <footer className="site-footer" id="trust">
        <div className="wrap">
          <div className="footer-heading">
            <div><p className="eyebrow">NO FINE PRINT</p><h2>Trust is in the details.</h2></div>
            <p className="verified-badge"><span aria-hidden="true">●</span> Last verified on <strong>{SITE_META.lastVerified}</strong></p>
          </div>
          <div className="footer-grid">
            <section className="disclosure-card" aria-labelledby="disclosure-title">
              <p className="eyebrow">OUR PROMISE</p><h3 id="disclosure-title">Independent, on purpose.</h3>
              <p>{SITE_META.fundingDisclosure}</p>
            </section>
            <section className="changes" aria-labelledby="changes-title">
              <p className="eyebrow">THE RECORD</p><h3 id="changes-title">What’s changed</h3>
              <ul>{SITE_META.changeLog.map((entry) => <li key={`${entry.date}-${entry.note}`}><strong>{entry.date}</strong><span>{entry.note}</span></li>)}</ul>
            </section>
          </div>
          <div className="footer-bottom">
            <a className="brand footer-brand" href="#top"><span className="brand-mark" aria-hidden="true">✳</span>{SITE_META.brand}<span className="brand-dot">.</span></a>
            <p>Useful tools. Honest guidance. More time for what matters.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
