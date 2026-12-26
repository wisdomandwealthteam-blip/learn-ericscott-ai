// src/data/domains.js
// learn.ericscott.ai — Day-1 Starter Domains
// Last verified on: December 26, 2026

export const SITE_META = {
  brand: "learn.ericscott.ai",
  lastVerified: "December 26, 2026",
  fundingDisclosure:
    "No paid sponsors, no affiliate kickbacks, and no hidden ad placements. Eric Scott at Aspects Media Group LLC tests every workflow on real client work before publishing it here.",
  changeLog: [
    {
      date: "December 26, 2026",
      note: "Day-1 launch data added for Video & Creative and Business Ops & Admin.",
    },
    {
      date: "December 26, 2026",
      note: "Tightened copy, named Eric Scott in the trust disclosure, and added time estimates plus 'not for' guardrails to both guides.",
    },
  ],
};

export const STARTER_DOMAINS = [
  {
    id: "video-creative",
    title: "Video & Creative",
    tagline:
      "Turn rough phone clips or messy scripts into hooks and posts that still sound like you. (Takes 4–6 min · Not for long interviews or scripted documentaries.)",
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
      "Is there a clear, single next step at the end? (Next: record or drop the trimmed script into CapCut.)",
    ],
    lastVerified: "December 26, 2026",
  },
  {
    id: "business-ops-admin",
    title: "Business Ops & Admin",
    tagline:
      "Clear out repetitive emails, messy notes, and quotes in minutes instead of losing your evening. (Takes 3–5 min · Not for legal, HR, or contract disputes.)",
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
      "Are zero placeholder brackets left behind before you hit send? (Next: paste into Gmail and send.)",
    ],
    lastVerified: "December 26, 2026",
  },
];
