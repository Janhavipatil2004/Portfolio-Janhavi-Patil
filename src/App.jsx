import React from "react";
import { useState, useEffect, useRef, useCallback } from "react";

/* ─── Google Fonts ─── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --bg: #0a0a0f;
  --bg2: #0e0e16;

  --card: rgba(255,255,255,0.03);
  --card-hover: rgba(255,255,255,0.055);

  --glass: rgba(255,255,255,0.04);
  --glass-border: rgba(255,255,255,0.08);

  --gold: #9b8cff;
  --gold2: #c4b8ff;
  --gold3: #6b5ce7;

  --rose: #7dd8f0;

  --cream: #f0eff8;

  --text: #f5f4ff;
  --text2: #c8c8d8;
  --text3: #8d8da3;

  --glow: 0 0 60px rgba(155,140,255,0.12);

  --ff-h: 'Syne', sans-serif;
  --ff-b: 'Outfit', sans-serif;
  --ff-m: 'Space Mono', monospace;

  --surface: rgba(255,255,255,0.03);
  --surface-hover: rgba(255,255,255,0.055);

  --accent: #9b8cff;
  --accent2: #c4b8ff;
  --accent3: #6b5ce7;

  --neon: rgba(155,140,255,0.6);
  --neon-soft: rgba(155,140,255,0.12);

  --cyan: #7dd8f0;
  --cyan-soft: rgba(125,216,240,0.1);

  --charcoal: #12121a;
  --graphite: #1c1c28;
  --gunmetal: #1e1e2e;

  --radius: 2px;
}

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--text); font-family: var(--ff-b); overflow-x: hidden; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--gold3); border-radius: 2px; }
    ::selection { background: rgba(212,168,83,0.2); color: var(--gold2); }

    canvas#bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }

    .grain {
      position: fixed; inset: 0; z-index: 1; pointer-events: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
      opacity: 0.7;
    }

    /* ─── NAV ─── */
    .nav {
      position: fixed; top: 0; left: 0; right: 0; z-index: 100;
      display: flex; align-items: center; justify-content: space-between;
      padding: 1.5rem 4rem;
      transition: all 0.4s ease;
    }
    .nav.stuck {
      background: rgba(9,9,11,0.88);
      backdrop-filter: blur(20px);
      padding: 1rem 4rem;
      border-bottom: 1px solid rgba(212,168,83,0.1);
    }
    .nav-brand {
      font-family: var(--ff-h); font-size: 1.4rem; font-weight: 700;
      color: var(--cream); text-decoration: none; letter-spacing: 0.02em;
    }
    .nav-brand em { font-style: italic; color: var(--gold); }
    .nav-links { display: flex; gap: 2.5rem; list-style: none; }
    .nav-links a {
      font-size: 0.75rem; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
      color: var(--text2); text-decoration: none; transition: color 0.2s; cursor: pointer;
      position: relative;
    }
    .nav-links a::after {
      content: ''; position: absolute; left: 0; bottom: -4px;
      width: 0; height: 1px; background: var(--gold); transition: width 0.3s;
    }
    .nav-links a:hover { color: var(--gold2); }
    .nav-links a:hover::after { width: 100%; }
    .nav-cta {
      font-size: 0.74rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
      color: var(--gold); border: 1px solid rgba(212,168,83,0.5); padding: 0.5rem 1.4rem;
      background: transparent; cursor: pointer; transition: all 0.25s;
    }
    .nav-cta:hover { background: var(--gold); color: var(--bg); }
    .ham { display: none; flex-direction: column; gap: 5px; cursor: pointer; background: none; border: none; }
    .ham span { width: 22px; height: 1.5px; background: var(--text2); display: block; transition: 0.3s; }

    /* ─── HERO ─── */
    .hero {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      padding: 0 4rem; position: relative; z-index: 2; overflow: hidden;
    }
    .hero-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; max-width: 1200px; width: 100%; }
    .hero-eyebrow {
      display: inline-flex; align-items: center; gap: 0.8rem;
      font-family: var(--ff-m); font-size: 0.7rem; letter-spacing: 0.22em; text-transform: uppercase;
      color: var(--gold); margin-bottom: 1.8rem;
      animation: slideUp 0.8s 0.2s both;
    }
    .hero-eyebrow::before { content: ''; width: 28px; height: 1px; background: var(--gold); }
    .hero-h1 {
      font-family: var(--ff-h); font-size: clamp(3.5rem, 6.5vw, 6.5rem);
      font-weight: 900; line-height: 0.92; letter-spacing: -0.02em; margin-bottom: 1.8rem;
    }
    .hero-h1 .l1 { display: block; animation: slideUp 0.9s 0.4s both; }
    .hero-h1 .l2 { display: block; font-style: italic; font-weight: 700; color: var(--gold2); animation: slideUp 0.9s 0.55s both; }
    .hero-sub {
      font-size: 0.95rem; color: var(--text2); max-width: 430px; line-height: 1.9;
      margin-bottom: 2.8rem; animation: slideUp 0.8s 0.7s both;
    }
    .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; animation: slideUp 0.8s 0.85s both; }
    .btn-primary {
      padding: 0.85rem 2rem; background: var(--gold); color: var(--bg);
      font-family: var(--ff-b); font-size: 0.8rem; font-weight: 600;
      letter-spacing: 0.1em; text-transform: uppercase; border: none; cursor: pointer;
      transition: all 0.25s; text-decoration: none; display: inline-flex; align-items: center;
    }
    .btn-primary:hover { background: var(--gold2); transform: translateY(-2px); box-shadow: 0 16px 50px rgba(155,140,255,0.35); }
    .btn-outline {
      padding: 0.85rem 2rem; background: transparent; color: var(--cream);
      border: 1px solid rgba(255,255,255,0.15); font-family: var(--ff-b); font-size: 0.8rem;
      font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; cursor: pointer;
      transition: all 0.25s; text-decoration: none; display: inline-flex; align-items: center;
    }
    .btn-outline:hover { border-color: var(--gold); color: var(--gold); transform: translateY(-2px); }

    /* 3D hero card panel */
    .hero-panel {
      display: flex; flex-direction: column; align-items: flex-end; gap: 1.2rem;
      animation: fadeIn 1.2s 1s both;
    }
    .h-stat {
      width: 240px; padding: 1.4rem 1.8rem;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      backdrop-filter: blur(16px);
      position: relative; overflow: hidden;
      transition: all 0.3s; transform-style: preserve-3d;
    }
    .h-stat::before {
      content: ''; position: absolute; top: 0; left: 0; width: 2px; height: 100%;
      background: linear-gradient(to bottom, var(--gold), transparent);
    }
    .h-stat:hover { transform: translateX(-5px) translateZ(10px); border-color: rgba(212,168,83,0.25); }
    .h-stat-num { font-family: var(--ff-h); font-size: 2.8rem; font-weight: 700; color: var(--gold2); line-height: 1; margin-bottom: 0.25rem; }
    .h-stat-lbl { font-size: 0.75rem; color: var(--text3); letter-spacing: 0.08em; }

    /* ─── SCROLL HINT ─── */
    .scroll-hint {
      position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 0.6rem;
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text3);
      animation: bounce 2.5s ease-in-out infinite;
    }
    .scroll-hint::after { content: ''; width: 1px; height: 40px; background: linear-gradient(to bottom, var(--gold), transparent); }

    /* ─── SECTION BASE ─── */
    .sec { padding: 7rem 4rem; position: relative; z-index: 2; }
    .s-inner { max-width: 1200px; margin: 0 auto; }
    .s-label {
      font-family: var(--ff-m); font-size: 0.68rem; letter-spacing: 0.22em; text-transform: uppercase;
      color: var(--gold); margin-bottom: 0.8rem; display: flex; align-items: center; gap: 0.7rem;
    }
    .s-label::before { content: '//'; color: var(--text3); }
    .s-title {
      font-family: var(--ff-h); font-size: clamp(2rem, 4vw, 3.5rem);
      font-weight: 700; line-height: 1.1; margin-bottom: 3rem;
    }
    .s-title em { font-style: italic; color: var(--gold2); }
    .sec-alt { background: rgba(255,255,255,0.015); }

    /* ─── GLASS CARD ─── */
    .glass {
      background: var(--glass); border: 1px solid var(--glass-border);
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
      transition: all 0.3s ease;
    }
    .glass:hover { background: var(--card-hover); border-color: rgba(212,168,83,0.2); }

    /* ─── ABOUT ─── */
    .about-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 5rem; align-items: start; }
    .about-text p { font-size: 1rem; color: var(--text2); line-height: 2; margin-bottom: 1.4rem; }
    .about-text strong { color: var(--cream); font-weight: 500; }
    .about-chips { display: grid; grid-template-columns: 1fr 1fr; gap: 0.7rem; margin-top: 2rem; }
    .chip { padding: 0.75rem 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); font-size: 0.82rem; color: var(--text2); transition: 0.2s; }
    .chip:hover { border-color: rgba(212,168,83,0.2); }
    .chip strong { display: block; font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--gold); font-weight: 500; margin-bottom: 0.2rem; }
    .chip a { color: var(--gold2); text-decoration: none; }
    .aside-card { padding: 2rem; position: sticky; top: 6rem; }
    .aside-head { font-family: var(--ff-m); font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text3); padding-bottom: 1rem; border-bottom: 1px solid rgba(255,255,255,0.06); margin-bottom: 1rem; }
    .aside-row { display: flex; justify-content: space-between; align-items: center; padding: 0.6rem 0; border-bottom: 1px solid rgba(255,255,255,0.03); font-size: 0.84rem; }
    .aside-row:last-child { border-bottom: none; }
    .aside-k { color: var(--text3); font-size: 0.76rem; }
    .aside-v { color: var(--cream); font-weight: 500; text-align: right; }
    .aside-v.g { color: var(--gold2); }
    .pulse-dot::before { content: ''; display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: var(--gold); margin-right: 0.4rem; animation: pls 2s ease-in-out infinite; }

    /* ─── SKILLS ─── */
    .skill-tabs { display: flex; gap: 0.4rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
    .sk-tab {
      font-family: var(--ff-m); font-size: 0.66rem; letter-spacing: 0.12em; text-transform: uppercase;
      color: var(--text3); padding: 0.4rem 0.9rem; border: 1px solid rgba(255,255,255,0.08);
      background: none; cursor: pointer; transition: all 0.2s;
    }
      .skill-icon {
  width: 52px;
  height: 52px;
  object-fit: contain;
  padding: 8px;
  background: rgba(255,255,255,0.08);
  border-radius: 14px;
}

.skill-card img {
  background: white;
}
    .sk-tab.on, .sk-tab:hover { background: rgba(212,168,83,0.1); color: var(--gold); border-color: rgba(212,168,83,0.25); }
    .skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; }
    .skill-card {
      padding: 1.4rem; display: flex; flex-direction: column; align-items: center; gap: 0.7rem;
      text-align: center; cursor: default; transition: all 0.3s;
      transform-style: preserve-3d; position: relative;
    }
    .skill-card:hover { transform: translateY(-6px) rotateX(8deg); border-color: rgba(212,168,83,0.3) !important; box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 24px rgba(155,140,255,0.18); }
    .skill-icon { width: 48px; height: 48px; object-fit: contain; filter: grayscale(0.2); transition: filter 0.3s; border-radius: 8px; }
    .skill-card:hover .skill-icon { filter: grayscale(0) drop-shadow(0 0 8px rgba(212,168,83,0.3)); }
    .skill-icon-placeholder { width: 48px; height: 48px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; background: rgba(212,168,83,0.1); }
    .skill-name { font-size: 0.78rem; color: var(--text2); font-weight: 500; }
    .skill-lv { font-family: var(--ff-m); font-size: 0.6rem; color: var(--text3); letter-spacing: 0.1em; }
    .sk-bar { width: 100%; height: 2px; background: rgba(255,255,255,0.06); border-radius: 1px; overflow: hidden; }
    .sk-fill { height: 100%; background: linear-gradient(to right, var(--gold3), var(--gold2)); border-radius: 1px; width: 0; transition: width 1.4s cubic-bezier(0.4,0,0.2,1); }

    /* ─── EXPERIENCE ─── */
    .exp-list { display: flex; flex-direction: column; gap: 1.5rem; }
    .exp-card {
      padding: 2.2rem 2.5rem; border-left: 2px solid var(--gold3);
      transition: all 0.3s; position: relative; overflow: hidden;
    }
    .exp-card:hover { transform: translateX(5px); border-left-color: var(--gold2); }
    .exp-card::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(212,168,83,0.04), transparent); opacity: 0; transition: opacity 0.3s; pointer-events: none;}
    .exp-card:hover::before { opacity: 1; }
    .exp-top { display: flex; align-items: flex-start; gap: 1.2rem; margin-bottom: 1.2rem; }
    .company-logo { width: 72px; height: 72px; border-radius: 8px; object-fit: contain; background: rgb(252, 245, 245); border: 1px solid rgba(255,255,255,0.1); padding: 6px; flex-shrink: 0; }
    .company-logo-placeholder { width: 52px; height: 52px; border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; background: rgba(212,168,83,0.1); border: 1px solid rgba(212,168,83,0.2); flex-shrink: 0; }
    .exp-badge {
  display: inline-flex;
  align-items: center;
  padding: 0;
  font-family: var(--ff-m);
  font-size: 1rem; /* increased size */
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--gold);
  margin-bottom: 0.5rem;
  background: none;
  border: none;
}    .exp-role { font-family: var(--ff-h); font-size: 1.6rem; font-weight: 700; line-height: 1.2; margin-bottom: 0.2rem; }
    .exp-co { font-size: 0.86rem; color: var(--text2); }
    .exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 0.55rem; }
    .exp-bullets li { font-size: 0.88rem; color: var(--text2); padding-left: 1.4rem; position: relative; line-height: 1.7; }
    .exp-bullets li::before { content: '↳'; position: absolute; left: 0; color: var(--gold); font-size: 0.7rem; top: 0.3rem; }
    .cert-lnk { display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 1.2rem; font-family: var(--ff-m); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s; cursor: pointer;   position: relative;
  z-index: 10;
  pointer-events: auto; }
    .cert-lnk:hover { border-color: var(--gold); }

    /* ─── PROJECTS ─── */
    .proj-list { display: flex; flex-direction: column; gap: 2px; }
    .proj-row {
      display: grid; grid-template-columns: 70px 1fr auto; gap: 2rem; padding: 2.2rem;
      transition: all 0.3s; position: relative; overflow: hidden; cursor: default;
    }
    .proj-row::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(212,168,83,0.05); transition: width 0.4s; }
    .proj-row:hover { border-color: rgba(212,168,83,0.2) !important; }
    .proj-row:hover::before { width: 3px; }
    .proj-num { font-family: var(--ff-h); font-size: 2.8rem; font-weight: 700; color: rgba(255,255,255,0.06); line-height: 1; transition: 0.3s; }
    .proj-row:hover .proj-num { color: rgba(212,168,83,0.12); }
    .proj-cat { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.5rem; }
    .proj-title { font-family: var(--ff-h); font-size: 1.65rem; font-weight: 700; margin-bottom: 0.7rem; line-height: 1.2; }
    .proj-desc { font-size: 0.88rem; color: var(--text2); line-height: 1.85; max-width: 600px; margin-bottom: 1rem; }
    .proj-pts { list-style: none; display: flex; flex-direction: column; gap: 0.35rem; margin-bottom: 1rem; }
    .proj-pts li { font-size: 0.82rem; color: var(--text2); padding-left: 1.1rem; position: relative; }
    .proj-pts li::before { content: '·'; position: absolute; left: 0; color: var(--gold); font-size: 1.1rem; line-height: 1; }
    .tech-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .t-tag { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text3); background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); padding: 0.22rem 0.65rem; transition: 0.2s; }
    .proj-row:hover .t-tag { color: var(--text2); }
    .proj-act { display: flex; flex-direction: column; align-items: flex-end; gap: 0.7rem; position: relative; z-index: 1; }
    .proj-gh { width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; border: 1px solid rgba(255,255,255,0.1); color: var(--text2); text-decoration: none; font-size: 1rem; transition: all 0.25s; }
    .proj-gh:hover { border-color: var(--gold); color: var(--gold); }
    .proj-bdg { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold2); border: 1px solid rgba(212,168,83,0.2); padding: 0.28rem 0.6rem; background: rgba(212,168,83,0.08); text-align: center; }


 @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&display=swap');

        .ps-section {
          padding: 7rem 0 8rem;
          background: var(--sec-alt-bg, #09090b);
          position: relative;
        }
        .ps-inner { max-width: 1080px; margin: 0 auto; padding: 0 2rem; }

        .ps-eyebrow {
          font-size: 11px; letter-spacing: .2em; text-transform: uppercase;
          color: #6366f1; font-weight: 500; margin-bottom: 12px;
        }
        .ps-headline {
          font-family: 'DM Serif Display', serif;
          font-size: clamp(28px, 4vw, 42px); color: #fafafa;
          line-height: 1.1; margin-bottom: 8px;
        }
        .ps-headline em { font-style: italic; color: #818cf8; }
        .ps-subhead { font-size: 13px; color: #52525b; line-height: 1.6; margin-bottom: 44px; }

        .ps-filters { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 44px; }
        .ps-fil {
          display: flex; align-items: center; gap: 7px; padding: 7px 16px;
          border-radius: 100px; border: 1px solid rgba(255,255,255,.08);
          background: rgba(255,255,255,.03); color: #71717a;
          font-size: 12px; font-weight: 500; cursor: pointer;
          transition: all .2s; letter-spacing: .02em;
        }
        .ps-fil:hover { background: rgba(255,255,255,.06); color: #a1a1aa; }
        .ps-fil .ps-dot { width: 6px; height: 6px; border-radius: 50%; }

        .ps-fil.ps-active-all { background: rgba(99,102,241,.1); border-color: rgba(99,102,241,.3); color: #fafafa; }
        .ps-fil.ps-active-ml  { background: rgba(16,185,129,.08); border-color: rgba(16,185,129,.25); color: #fafafa; }
        .ps-fil.ps-active-ap  { background: rgba(59,130,246,.08); border-color: rgba(59,130,246,.25); color: #fafafa; }
        .ps-fil.ps-active-wd  { background: rgba(249,115,22,.08); border-color: rgba(249,115,22,.25); color: #fafafa; }

        .ps-group { margin-bottom: 48px; }
        .ps-grp-hdr { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; }
        .ps-grp-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
        .ps-grp-name { font-size: 10.5px; letter-spacing: .18em; text-transform: uppercase; color: #3f3f46; font-weight: 600; }
        .ps-grp-rule { flex: 1; height: 1px; background: rgba(255,255,255,.05); }

        .ps-card {
          display: grid; grid-template-columns: 4px 1fr;
          background: rgba(255,255,255,.025); border: 1px solid rgba(255,255,255,.07);
          border-radius: 14px; margin-bottom: 12px; overflow: hidden;
          transition: border-color .25s, background .25s, transform .22s;
        }
        .ps-card:hover { background: rgba(255,255,255,.04); transform: translateY(-1px); }
        .ps-card-ml:hover { border-color: rgba(16,185,129,.2); }
        .ps-card-ap:hover { border-color: rgba(59,130,246,.2); }
        .ps-card-wd:hover { border-color: rgba(249,115,22,.2); }

        .ps-accent { align-self: stretch; }
        .ps-accent-ml { background: linear-gradient(180deg,#10b981,rgba(16,185,129,.1)); }
        .ps-accent-ap { background: linear-gradient(180deg,#3b82f6,rgba(59,130,246,.1)); }
        .ps-accent-wd { background: linear-gradient(180deg,#f97316,rgba(249,115,22,.1)); }

        .ps-body { padding: 22px 22px 22px 20px; display: grid; grid-template-columns: 1fr auto; gap: 20px; align-items: start; }
        .ps-left { min-width: 0; }

        .ps-meta-row { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; }
        .ps-num { font-size: 11px; font-weight: 600; color: rgba(255,255,255,.15); letter-spacing: .05em; }
        .ps-sep { width: 20px; height: 1px; background: rgba(255,255,255,.08); }
        .ps-cat-lbl { font-size: 10.5px; text-transform: uppercase; letter-spacing: .14em; font-weight: 600; }
        .ps-lbl-ml { color: #34d399; }
        .ps-lbl-ap { color: #60a5fa; }
        .ps-lbl-wd { color: #fb923c; }

        .ps-title { font-family: 'DM Serif Display', serif; font-size: 20px; color: #fafafa; line-height: 1.2; margin-bottom: 8px; }
        .ps-desc { font-size: 12.5px; color: #52525b; line-height: 1.7; margin-bottom: 14px; max-width: 520px; }

        .ps-pts { list-style: none; display: flex; flex-direction: column; gap: 5px; margin-bottom: 16px; }
        .ps-pts li { font-size: 12px; color: #71717a; padding-left: 14px; position: relative; line-height: 1.55; }
        .ps-pts li::before { content: "›"; position: absolute; left: 0; font-size: 13px; }
        .ps-pts-ml li::before { color: #10b981; }
        .ps-pts-ap li::before { color: #3b82f6; }
        .ps-pts-wd li::before { color: #f97316; }

        .ps-stack-row { display: flex; align-items: center; flex-wrap: wrap; gap: 5px; }
        .ps-stack-lbl { font-size: 10px; text-transform: uppercase; letter-spacing: .12em; color: #3f3f46; font-weight: 600; margin-right: 3px; }
        .ps-tag { font-size: 11px; padding: 3px 9px; border-radius: 5px; font-weight: 500; font-family: 'SF Mono','Fira Code',monospace; }
        .ps-tag-ml { background: rgba(16,185,129,.07); border: 1px solid rgba(16,185,129,.15); color: #34d399; }
        .ps-tag-ap { background: rgba(59,130,246,.07); border: 1px solid rgba(59,130,246,.15); color: #60a5fa; }
        .ps-tag-wd { background: rgba(249,115,22,.07); border: 1px solid rgba(249,115,22,.15); color: #fb923c; }

        .ps-right { display: flex; flex-direction: column; align-items: flex-end; gap: 10px; padding-top: 2px; min-width: 90px; }
        .ps-gh-btn {
          display: flex; align-items: center; gap: 5px; font-size: 11.5px; color: #52525b;
          text-decoration: none; border: 1px solid rgba(255,255,255,.08); border-radius: 8px;
          padding: 6px 12px; transition: all .2s; white-space: nowrap;
        }
        .ps-gh-btn:hover { color: #d4d4d8; border-color: rgba(255,255,255,.18); background: rgba(255,255,255,.05); }
        .ps-badge {
          font-size: 10px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase;
          text-align: center; line-height: 1.35; padding: 6px 10px; border-radius: 8px;
        }
        .ps-badge-ml { background: rgba(16,185,129,.08); border: 1px solid rgba(16,185,129,.2); color: #34d399; }
        .ps-badge-ap { background: rgba(59,130,246,.08); border: 1px solid rgba(59,130,246,.2); color: #60a5fa; }

        @media (max-width: 560px) {
          .ps-body { grid-template-columns: 1fr; }
          .ps-right { flex-direction: row; align-items: center; }
        }


    /* ─── CERTIFICATIONS ─── */
    .cert-cats { display: flex; flex-direction: column; gap: 3rem; }
    .cert-cat-title { font-family: var(--ff-m); font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text3); margin-bottom: 1.2rem; display: flex; align-items: center; gap: 0.8rem; }
    .cert-cat-title::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.06); }
    .cert-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
    .cert-card {
      padding: 1.6rem; display: flex; flex-direction: column; position: relative; overflow: hidden;
      transition: all 0.3s; transform-style: preserve-3d; cursor: default;
    }
    .cert-card:hover { transform: translateY(-5px) rotateX(5deg); box-shadow: 0 20px 40px rgba(0,0,0,0.4), 0 0 20px rgba(212,168,83,0.08); border-color: rgba(212,168,83,0.25) !important; }
    .cert-icon-lg { font-size: 1.4rem; margin-bottom: 0.6rem; }
    .cert-iss { font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.5rem; }
    .cert-nm { font-family: var(--ff-h); font-size: 1.05rem; font-weight: 700; line-height: 1.3; color: var(--cream); margin-bottom: auto; }
    .cert-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 1.2rem; padding-top: 0.9rem; border-top: 1px solid rgba(255,255,255,0.06); }
    .cert-yr { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em; color: var(--text3); }
    .cert-vw { font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--gold); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.2s; display: flex; align-items: center; gap: 0.3rem; }
    .cert-vw:hover { border-color: var(--gold); }

    /* ─── RESUME SECTION ─── */
    .resume-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
    .resume-preview {
      aspect-ratio: 3/4; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.1);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5rem;
      position: relative; overflow: hidden; transition: all 0.3s;
    }
      .resume-pdf-preview {
  width: 100%;
  height: 500px;
  overflow: hidden;
  border-radius: 14px;
}
    .resume-preview:hover { border-color: rgba(212,168,83,0.3); }
    .resume-preview::before { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(212,168,83,0.05), transparent, rgba(212,168,83,0.03)); }
    .resume-icon { font-size: 4rem; }
    .resume-preview-title { font-family: var(--ff-h); font-size: 1.2rem; color: var(--text2); font-style: italic; }
    .resume-lines { width: 80%; display: flex; flex-direction: column; gap: 0.5rem; }
    .r-line { height: 2px; background: rgba(255,255,255,0.06); border-radius: 1px; }
    .r-line.gold { background: rgba(212,168,83,0.2); }
    .r-line.half { width: 60%; }
    .r-line.third { width: 40%; }
    .resume-info h3 { font-family: var(--ff-h); font-size: 2rem; font-weight: 700; margin-bottom: 1rem; }
    .resume-info h3 em { font-style: italic; color: var(--gold2); }
    .resume-info p { font-size: 0.95rem; color: var(--text2); line-height: 1.9; margin-bottom: 2rem; }
    .resume-btns { display: flex; flex-direction: column; gap: 0.8rem; }
    .r-btn {
      display: flex; align-items: center; gap: 1rem; padding: 1rem 1.4rem;
      background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08);
      color: var(--cream); font-size: 0.88rem; font-weight: 500; cursor: pointer; text-decoration: none;
      transition: all 0.25s;
    }
    .r-btn:hover { border-color: rgba(212,168,83,0.25); color: var(--gold2); transform: translateX(4px); }
    .r-btn-icon { font-size: 1.1rem; }
    .r-btn-label { font-family: var(--ff-m); font-size: 0.65rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text3); }
    .resume-highlight { padding: 1.5rem; background: rgba(212,168,83,0.06); border: 1px solid rgba(212,168,83,0.15); margin-top: 2rem; }
    .rh-title { font-family: var(--ff-m); font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.8rem; }
    .rh-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
    .rh-stat { text-align: center; }
    .rh-num { font-family: var(--ff-h); font-size: 1.6rem; font-weight: 700; color: var(--gold2); }
    .rh-lbl { font-size: 0.72rem; color: var(--text3); }

    /* ─── EDUCATION ─── */
    .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 3rem; }
    .edu-card { padding: 2rem; transition: all 0.3s; }
    .edu-card:hover { transform: translateY(-4px); border-color: rgba(212,168,83,0.2) !important; }
    .edu-yr { font-family: var(--ff-m); font-size: 0.65rem; letter-spacing: 0.15em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.7rem; }
    .edu-deg { font-family: var(--ff-h); font-size: 1.4rem; font-weight: 700; line-height: 1.3; color: var(--cream); margin-bottom: 0.4rem; }
    .edu-sch { font-size: 0.86rem; color: var(--text2); margin-bottom: 0.8rem; }
    .edu-sc { font-family: var(--ff-m); font-size: 0.72rem; color: var(--gold2); display: flex; align-items: center; gap: 0.4rem; }
    .edu-sc::before { content: '◆'; font-size: 0.45rem; }
    .pub-card { padding: 2.2rem; display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: center; transition: border-color 0.3s; }
    .pub-card:hover { border-color: rgba(212,168,83,0.2) !important; }
    .pub-tag { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--gold); margin-bottom: 0.7rem; }
    .pub-ttl { font-family: var(--ff-h); font-size: 1.3rem; font-weight: 700; line-height: 1.3; color: var(--cream); margin-bottom: 0.4rem; }
    .pub-meta { font-size: 0.82rem; color: var(--text3); }
    .pub-btn { padding: 0.65rem 1.4rem; border: 1px solid rgba(255,255,255,0.15); color: var(--gold); font-family: var(--ff-m); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; text-decoration: none; white-space: nowrap; transition: all 0.25s; display: inline-flex; align-items: center; }
    .pub-btn:hover { background: rgba(212,168,83,0.1); }

    /* ─── CONTACT ─── */
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; }
    .contact-h { font-family: var(--ff-h); font-size: clamp(2rem, 4vw, 3rem); font-weight: 700; line-height: 1.15; margin-bottom: 1.2rem; }
    .contact-h em { font-style: italic; color: var(--gold2); }
    .contact-sub { font-size: 0.95rem; color: var(--text2); line-height: 1.9; margin-bottom: 2.2rem; }
    .c-links { display: flex; flex-direction: column; gap: 0.7rem; }
    .c-link { display: flex; align-items: center; gap: 1rem; padding: 1rem 1.3rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.07); text-decoration: none; transition: all 0.25s; position: relative; overflow: hidden; }
    .c-link::after { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(212,168,83,0.06); transition: width 0.3s; }
    .c-link:hover { border-color: rgba(212,168,83,0.2); transform: translateX(5px); }
    .c-link:hover::after { width: 3px; }
    .c-ico { width: 36px; height: 36px; display: flex; align-items: center; justify-content: center; background: rgba(212,168,83,0.1); font-size: 0.95rem; flex-shrink: 0; position: relative; z-index: 1; }
    .c-tx { position: relative; z-index: 1; }
    .c-lbl { font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text3); margin-bottom: 0.15rem; }
    .c-val { font-size: 0.86rem; color: var(--cream); }
    .c-form { display: flex; flex-direction: column; gap: 1rem; }
    .f-g { display: flex; flex-direction: column; gap: 0.35rem; }
    .f-l { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text3); }
    .f-i, .f-t { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); padding: 0.8rem 1rem; color: var(--cream); font-family: var(--ff-b); font-size: 0.88rem; outline: none; resize: none; transition: border-color 0.25s; }
    .f-i:focus, .f-t:focus { border-color: rgba(212,168,83,0.4); }
    .f-i::placeholder, .f-t::placeholder { color: var(--text3); }
    .f-t { min-height: 120px; }

    /* ─── FOOTER ─── */
    .footer { padding: 2.5rem 4rem; border-top: 1px solid rgba(255,255,255,0.06); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; position: relative; z-index: 2; }
    .footer-brand { font-family: var(--ff-h); font-size: 1.2rem; font-weight: 700; color: var(--cream); }
    .footer-brand em { color: var(--gold); font-style: italic; }
    .footer-copy { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text3); }
    .footer-links { display: flex; gap: 1.5rem; }
    .footer-links a { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text3); text-decoration: none; transition: color 0.2s; }
    .footer-links a:hover { color: var(--gold); }

    /* ─── MOBILE ─── */
    .mob-menu { display: none; position: fixed; inset: 0; z-index: 300; background: rgba(9,9,11,0.97); backdrop-filter: blur(20px); flex-direction: column; align-items: center; justify-content: center; gap: 2.5rem; }
    .mob-menu.open { display: flex; }
    .mob-menu a { font-family: var(--ff-h); font-size: 2.5rem; font-weight: 700; font-style: italic; color: var(--text); text-decoration: none; transition: color 0.2s; cursor: pointer; }
    .mob-menu a:hover { color: var(--gold2); }
    .mob-close { position: absolute; top: 2rem; right: 2rem; background: none; border: none; color: var(--text2); font-size: 1.8rem; cursor: pointer; }

    /* ─── DIVIDER ─── */
    .divider { height: 1px; background: linear-gradient(to right, transparent, rgba(212,168,83,0.15), transparent); margin: 0 4rem; position: relative; z-index: 2; }

    /* ─── ANIMATIONS ─── */
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(10px); } }
    @keyframes pls { 0%,100% { box-shadow: 0 0 0 0 rgba(212,168,83,0.5); } 50% { box-shadow: 0 0 0 6px rgba(212,168,83,0); } }

    .reveal { opacity: 0; transform: translateY(28px); transition: opacity 0.75s ease, transform 0.75s ease; }
    .reveal.vis { opacity: 1; transform: none; }
    .d1 { transition-delay: 0.08s !important; }
    .d2 { transition-delay: 0.16s !important; }
    .d3 { transition-delay: 0.24s !important; }
    .d4 { transition-delay: 0.32s !important; }

    @media (max-width: 1100px) {
      .nav { padding: 1.4rem 2.5rem; } .nav.stuck { padding: 0.9rem 2.5rem; }
      .hero { padding: 0 2.5rem; } .hero-inner { grid-template-columns: 1fr; } .hero-panel { display: none; }
      .sec { padding: 5rem 2.5rem; } .divider { margin: 0 2.5rem; }
      .about-grid { grid-template-columns: 1fr; } .aside-card { position: static; }
      .contact-grid { grid-template-columns: 1fr; } .resume-wrap { grid-template-columns: 1fr; }
      .footer { padding: 2rem 2.5rem; }
    }
    @media (max-width: 768px) {
      .nav { padding: 1.2rem 1.5rem; } .nav.stuck { padding: 0.8rem 1.5rem; }
      .nav-links, .nav-cta { display: none !important; } .ham { display: flex !important; }
      .sec { padding: 4.5rem 1.5rem; } .divider { margin: 0 1.5rem; }
      .skills-grid { grid-template-columns: repeat(2, 1fr); }
      .cert-grid { grid-template-columns: 1fr 1fr; }
      .edu-grid { grid-template-columns: 1fr; }
      .proj-row { grid-template-columns: 1fr; gap: 1rem; }
      .proj-num, .proj-act { display: none; }
      .pub-card { grid-template-columns: 1fr; }
      .footer { padding: 2rem 1.5rem; flex-direction: column; text-align: center; }
    }
    @media (max-width: 480px) {
      .cert-grid { grid-template-columns: 1fr; }
      .skills-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `}</style>
);

const CATS = [
  { id: "all", cls: "all", label: "All Work", dot: "#6366f1" },
  { id: "ml", cls: "ml", label: "Machine Learning", dot: "#10b981" },
  { id: "ap", cls: "ap", label: "Anaplan", dot: "#3b82f6" },
  { id: "wd", cls: "wd", label: "Web Dev", dot: "#f97316" },
];

const GROUPS = [
  {
    id: "ml", label: "Machine Learning", dot: "#10b981",
    projects: [
      {
        n: "01", cat: "ml", label: "Deep Learning · Security",
        title: "Facial Authentication System",
        desc: "Production-grade facial authentication pipeline with multi-layered anti-spoofing. Combines MTCNN detection with InceptionResnetV1 deep feature extraction, resisting photo and video replay attacks.",
        pts: ["InceptionResnetV1 & MTCNN with TensorFlow anti-spoofing against replay attacks", "Encrypted face embeddings in MongoDB Atlas for privacy-safe identity storage", "Registration, login & OTP-based multi-factor authentication", "Peer-reviewed & published in IJSRD Vol.13, 2025"],
        tech: ["Python", "TensorFlow", "MTCNN", "InceptionResnetV1", "MongoDB", "Flask"],
        gh: "https://github.com/Janhavipatil2004", badge: "Published\nIJSRD",
      },
      {
        n: "02", cat: "ml", label: "Computer Vision · AgriTech",
        title: "LeafLens — Crop Disease Detection",
        desc: "CNN-powered crop leaf disease detection helping farmers identify plant diseases early and receive targeted treatment recommendations via an intuitive Flask web app.",
        pts: ["Custom CNN for multi-class crop disease classification", "Treatment recommendation engine tied to detected disease categories", "Deployed as Flask web app with clean HTML/CSS frontend"],
        tech: ["Python", "CNN", "TensorFlow", "Flask", "HTML/CSS"],
        gh: "https://github.com/Janhavipatil2004",
      },
    ],
  },
  {
    id: "ap", label: "Anaplan", dot: "#3b82f6",
    projects: [
      {
        n: "03", cat: "ap", label: "Enterprise Planning · Anaplan",
        title: "Supply Chain Planning Model",
        desc: "End-to-end Anaplan model covering demand forecasting, inventory planning, and distribution with full NUX pages built for planners and demand managers.",
        pts: ["Modules for demand forecasting, inventory planning & distribution", "Lists, hierarchies, saved views, import/export actions", "NUX pages with forecasting override functionality"],
        tech: ["Anaplan", "Supply Chain", "NUX Pages", "Data Modeling", "Hierarchies"],
        badge: "Anaplan\nLevel 2",
      },
    ],
  },
  {
    id: "wd", label: "Web Dev", dot: "#f97316",
    projects: [
      {
        n: "04", cat: "wd", label: "Full Stack · Restaurant",
        title: "Restaurant — At Your Service",
        desc: "Full-stack restaurant web experience with dynamic menu browsing, real-time table reservations, and online ordering. Designed for a seamless journey from browsing dishes to booking a seat.",
        pts: ["Dynamic menu with category filtering and item detail modals", "Real-time table reservation with time-slot availability", "Cart management, order placement & order summary view", "Responsive design optimized for mobile and desktop"],
        tech: ["React", "Node.js", "Express", "MongoDB", "CSS3", "REST API"],
        gh: "https://github.com/Janhavipatil2004",
      },
    ],
  },
];

function ProjectCard({ p }) {
  const c = p.cat;
  return (
    <div className={`ps-card ps-card-${c}`} data-cat={c}>
      <div className={`ps-accent ps-accent-${c}`} />
      <div className="ps-body">
        <div className="ps-left">
          <div className="ps-meta-row">
            <span className="ps-num">{p.n}</span>
            <span className="ps-sep" />
            <span className={`ps-cat-lbl ps-lbl-${c}`}>{p.label}</span>
          </div>
          <div className="ps-title">{p.title}</div>
          <div className="ps-desc">{p.desc}</div>
          <ul className={`ps-pts ps-pts-${c}`}>
            {p.pts.map((pt, i) => <li key={i}>{pt}</li>)}
          </ul>
          <div className="ps-stack-row">
            <span className="ps-stack-lbl">Stack</span>
            {p.tech.map(t => <span key={t} className={`ps-tag ps-tag-${c}`}>{t}</span>)}
          </div>
        </div>
        <div className="ps-right">
          {p.gh && (
            <a href={p.gh} target="_blank" rel="noreferrer" className="ps-gh-btn">
              GitHub ↗
            </a>
          )}
          {p.badge && (
            <div className={`ps-badge ps-badge-${c}`} style={{ whiteSpace: "pre-line" }}>
              {p.badge}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ─── Particles Canvas ─── */
function ParticlesBg() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let mouse = { x: W / 2, y: H / 2 };
    const COUNT = 80;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
      r: Math.random() * 1.5 + 0.3,
      a: Math.random() * 0.4 + 0.1,
    }));
    const handleMouse = e => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const handleResize = () => { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; };
    window.addEventListener("mousemove", handleMouse);
    window.addEventListener("resize", handleResize);
    let raf;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const alpha = dist < 150 ? p.a + (1 - dist / 150) * 0.3 : p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(155,140,255,${alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 100) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(155,140,255,${0.08 * (1 - d / 100)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { window.removeEventListener("mousemove", handleMouse); window.removeEventListener("resize", handleResize); cancelAnimationFrame(raf); };
  }, []);
  return <canvas ref={canvasRef} id="bg" />;
}

/* ─── 3D Tilt Card ─── */
function TiltCard({ children, className, style }) {
  const ref = useRef(null);
  const handleMove = e => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2;
    const rx = ((y - cy) / cy) * 8;
    const ry = ((cx - x) / cx) * 8;
    ref.current.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(4px)`;
    ref.current.style.boxShadow = `${ry * -2}px ${rx * 2}px 30px rgba(0,0,0,0.4), 0 0 20px rgba(212,168,83,0.06)`;
  };
  const handleLeave = () => {
    ref.current.style.transform = "perspective(800px) rotateX(0) rotateY(0) translateZ(0)";
    ref.current.style.boxShadow = "none";
  };
  return (
    <div ref={ref} className={className} style={{ transition: "transform 0.2s ease, box-shadow 0.2s ease", ...style }}
      onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </div>
  );
}

/* ─── Skill Icons using devicons ─── */
const SKILL_ICONS = {
  "C++":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",

  Python:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",

  SQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",

  "C":
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/C_Programming_Language.svg/500px-C_Programming_Language.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",

  "React.js":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",

  Flask:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",

  TensorFlow:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",

  MongoDB:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",

  "MongoDB Atlas":
    "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg",

  MySQL:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",

  "Microsoft SQL Server":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",

  Git:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",

  GitHub:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",

  "VS Code":
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",

  Jupyter:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",

  HTML:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",

  CSS:
    "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",

  "Machine Learning":
    "https://cdn-icons-png.flaticon.com/512/2103/2103633.png",

  "Deep Learning":
    "https://cdn-icons-png.flaticon.com/512/8637/8637099.png",

  Anaplan:
    "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Anaplan_logo.svg/3840px-Anaplan_logo.svg.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=thumbnail",
};

const SKILL_TABS = {
  All: [
    { name: "C++", pct: 85 },
    { name: "Python", pct: 75 },
    { name: "SQL", pct: 80 },
    { name: "C", pct: 72 },

    { name: "React.js", pct: 78 },
    { name: "Flask", pct: 70 },

    { name: "Machine Learning", pct: 78 },
    { name: "Deep Learning", pct: 75 },
    { name: "TensorFlow", pct: 72 },

    { name: "MongoDB", pct: 70 },
    { name: "MongoDB Atlas", pct: 72 },
    { name: "MySQL", pct: 80 },
    { name: "Microsoft SQL Server", pct: 75 },

    { name: "Anaplan", pct: 80 },

    { name: "Git", pct: 78 },
    { name: "GitHub", pct: 78 },
    { name: "VS Code", pct: 85 },
    { name: "Jupyter", pct: 80 },
  ],

  "Web Dev": [
    { name: "React.js", pct: 78 },
    { name: "Flask", pct: 74 },
    { name: "HTML", pct: 84 },
    { name: "CSS", pct: 82 },
    { name: "MongoDB", pct: 75 },
    { name: "MySQL", pct: 82 },
  ],

  "Data & AI": [
    { name: "Python", pct: 75 },
    { name: "Machine Learning", pct: 78 },
    { name: "Deep Learning", pct: 80 },
    { name: "TensorFlow", pct: 76 },
    { name: "Jupyter", pct: 82 },
    { name: "MongoDB Atlas", pct: 74 },
  ],

  Planning: [
    { name: "Anaplan", pct: 88 },
    { name: "Supply Chain", icon: "🔗", pct: 82, placeholder: true },
    { name: "UX Dashboards", icon: "📈", pct: 78, placeholder: true },
    { name: "Data Modeling", icon: "🗂️", pct: 80, placeholder: true },
  ],

  Tools: [
    { name: "Git", pct: 80 },
    { name: "GitHub", pct: 80 },
    { name: "VS Code", pct: 88 },
    { name: "Jupyter", pct: 82 },
    { name: "MySQL", pct: 82 },
    { name: "Microsoft SQL Server", pct: 78 },
  ],
};

/* ─── Scroll reveal hook ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ─── Skill bar animation ─── */
function useSkillBars() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".sk-fill").forEach(b => { b.style.width = b.dataset.w + "%"; });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    document.querySelectorAll(".skills-grid").forEach(g => io.observe(g));
    return () => io.disconnect();
  });
}

/* ─── MAIN APP ─── */
export default function Portfolio() {
  const [navStuck, setNavStuck] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [sendLabel, setSendLabel] = useState("Send Message");
  const [active, setActive] = useState("all");
  const visible = active === "all" ? GROUPS : GROUPS.filter(g => g.id === active);

  useReveal();
  useSkillBars();

  useEffect(() => {
    const onScroll = () => setNavStuck(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobOpen(false); };

  const handleSend = () => {
    setSendLabel("✓ Sent!");
    setTimeout(() => setSendLabel("Send Message"), 3000);
  };

  const skills = SKILL_TABS[activeTab] || SKILL_TABS["All"];

  return (
    <>
      <FontLink />
      <ParticlesBg />
      <div className="grain" />

      {/* MOBILE MENU */}
      <div className={`mob-menu ${mobOpen ? "open" : ""}`}>
        <button className="mob-close" onClick={() => setMobOpen(false)}>✕</button>
        {["about", "skills", "experience", "projects", "certifications", "resume", "education", "contact"].map(s => (
          <a key={s} onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
        ))}
      </div>

      {/* NAV */}
      <nav className={`nav ${navStuck ? "stuck" : ""}`}>
        <a className="nav-brand" onClick={() => scrollTo("hero")} style={{ cursor: "pointer" }}>Janhavi <em>Patil</em></a>
        <ul className="nav-links">
          {["about", "skills", "experience", "projects", "certifications", "resume", "education"].map(s => (
            <li key={s}><a onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Contact</button>
        <button className="ham" onClick={() => setMobOpen(true)}><span /><span /><span /></button>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero" className="hero">
        <div className="hero-inner">
          <div>
            <div className="hero-eyebrow">Available for Opportunities</div>
            <h1 className="hero-h1">
              <span className="l1">Janhavi</span>
              <span className="l2">Patil.</span>
            </h1>
            <p className="hero-sub">CS Graduate & Anaplan Certified Professional — bridging enterprise planning, full-stack development, and AI systems to build software that makes a difference.</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects →</button>
              <button className="btn-outline" onClick={() => scrollTo("contact")}>Let's Talk</button>
            </div>
          </div>

        </div>
        <div className="scroll-hint">Scroll</div>
      </section>

      <div className="divider" />

      {/* ══ ABOUT ══ */}
      <section id="about" className="sec">
        <div className="s-inner">
          <div className="s-label reveal">Get to know me</div>
          <h2 className="s-title reveal">About <em>Me..</em></h2>
          <div className="about-grid">
            <div className="about-text reveal">
              <p>I'm a <strong>Computer Science & Technology graduate</strong> from Usha Mittal Institute of Technology (CGPA: 8.86), with a strong foundation in full-stack development, deep learning, and enterprise planning.</p>
              <p>My internships at <strong>BARC Tarapur</strong> and <strong>NPCIL</strong> gave me hands-on exposure to production systems — secure web applications, REST API integrations, and enterprise-grade complaint management workflows.</p>
              <p>I'm also an <strong>Anaplan Certified Professional Model Builder</strong> — trained in The Anaplan Way — with practical experience building multi-dimensional supply chain and sales forecasting models.</p>
              <div className="about-chips">
                <div className="chip"><strong>Degree</strong>B.Tech — Computer Science & Technology</div>
                <div className="chip"><strong>GitHub</strong><a href="https://github.com/Janhavipatil2004" target="_blank">Janhavipatil2004 ↗</a></div>
                <div className="chip"><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/janhavi-patil-795b21223" target="_blank">janhavi-patil ↗</a></div>
              </div>
            </div>
            <div className="reveal d2">
              <div className="glass aside-card">
                <div className="aside-head">// at a glance</div>
                {[
                  ["Status", <span className="pulse-dot" style={{ color: "var(--gold2)" }}>Open to Work</span>],
                  ["CGPA", <span className="aside-v g">8.86 / 10</span>],
                  ["Graduated", "2025"],
                  ["Email", <span style={{ fontSize: "0.76rem", color: "var(--gold2)" }}>janhavirpatil2201<br />@gmail.com</span>],
                ].map(([k, v], i) => (
                  <div key={i} className="aside-row">
                    <span className="aside-k">{k}</span>
                    <span className="aside-v">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ SKILLS ══ */}
      <section id="skills" className="sec sec-alt">
        <div className="s-inner">
          <div className="s-label reveal">My Toolkit </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
            <h2 className="s-title reveal" style={{ marginBottom: 0 }}>Technical<em>Skills</em></h2>
            <div className="skill-tabs reveal d2">
              {Object.keys(SKILL_TABS).map(tab => (
                <button key={tab} className={`sk-tab ${activeTab === tab ? "on" : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
          </div>
          <div className="skills-grid">
            {skills.map((sk, i) => (
              <TiltCard key={sk.name + activeTab} className="glass skill-card reveal" style={{ animationDelay: `${i * 0.05}s` }}>
                {sk.placeholder ? (
                  <div className="skill-icon-placeholder">{sk.icon}</div>
                ) : (
                  <img className="skill-icon" src={SKILL_ICONS[sk.name]} alt={sk.name} onError={e => { e.target.style.display = "none"; }} />
                )}
                <div className="skill-name">{sk.name}</div>
                {/* <div className="sk-bar"><div className="sk-fill" data-w={sk.pct} />
                </div>
                <div className="skill-lv">{sk.pct}%</div> */}
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ EXPERIENCE ══ */}
      <section id="experience" className="sec">
        <div className="s-inner">
          <div className="s-label reveal">Where I've contributed.</div>
          <h2 className="s-title reveal">Work <em>Experience</em></h2>
          <div className="exp-list">

            {/* BARC */}
            <div className="glass exp-card reveal">
              <div className="exp-top">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Bhabha_Atomic_Research_Centre_Logo.png/1280px-Bhabha_Atomic_Research_Centre_Logo.png"
                  alt="BARC Logo"
                  className="company-logo"
                />
                <div>
                  <div className="exp-badge">Internship · Feb – Apr 2025</div>
                  <div className="exp-role">Bhabha Atomic Research Centre (BARC) — Tarapur</div>
                  <div className="exp-co">Web Development Intern</div>
                </div>
              </div>
              <ul className="exp-bullets">
                <li>Developed responsive web modules using <strong>React.js</strong> & <strong>Next.js</strong> integrated with MySQL databases for internal employee management.</li>
                <li>Built dynamic employee registration forms with validation workflows and state management.</li>
                <li>Integrated frontend with <strong>REST APIs</strong> for secure, authenticated data exchange.</li>
                <li>Implemented <strong>password hashing</strong> and secure session handling for sensitive employee data.</li>
              </ul>
              <a className="cert-lnk" href="https://drive.google.com/file/d/19WcuOhjwzVLGMsRPIQVQiBU-I_PadpwT/view?pli=1">📄 View Internship Certificate ↗</a>
            </div>

            {/* NPCIL */}
            <div className="glass exp-card reveal d2">
              <div className="exp-top">
                <img
                  src="https://npcil.nic.in/WriteReadData/userfiles/image/Essay_Competition_npcil_logo.jpg"
                  alt="NPCIL Logo"
                  className="company-logo"
                />
                <div>
                  <div className="exp-badge">Internship · Jun 2024</div>
                  <div className="exp-role">Nuclear Power Corporation of India Limited (NPCIL) — Tarapur</div>
                  <div className="exp-co">Software Development Intern</div>
                </div>
              </div>
              <ul className="exp-bullets">
                <li>Designed & developed a full <strong>Complaint Management System</strong> using C#, ASP.NET & SQL Server from ground up.</li>
                <li>Implemented dual-role authentication (user & admin), complaint tracking, and multi-level approval workflows.</li>
                <li>Delivered a production-ready internal tool deployed and used by NPCIL's operational teams.</li>
              </ul>
              <a className="cert-lnk" href="https://drive.google.com/file/d/134nXQCp4V7KUaB43rLleUG-HmkQymNj0/view">📄 View Internship Certificate ↗</a>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ PROJECTS ══ */}
      <section id="projects" className="ps-section">
        <div className="ps-inner">
          <div className="ps-eyebrow reveal">Portfolio</div>
          <h2 className="ps-headline reveal">Things I've <em>Built</em></h2>
          <p className="ps-subhead reveal">Machine learning systems, enterprise planning models, and full-stack web experiences.</p>

          <div className="ps-filters reveal">
            {CATS.map(cat => (
              <button
                key={cat.id}
                className={`ps-fil${active === cat.id ? ` ps-active-${cat.id}` : ""}`}
                onClick={() => setActive(cat.id)}
              >
                <span className="ps-dot" style={{ background: cat.dot }} />
                {cat.label}
              </button>
            ))}
          </div>

          {visible.map(g => (
            <div key={g.id} className="ps-group">
              <div className="ps-grp-hdr reveal">
                <span className="ps-grp-dot" style={{ background: g.dot }} />
                <span className="ps-grp-name">{g.label}</span>
                <div className="ps-grp-rule" />
              </div>
              {g.projects.map((p, i) => (
                <div key={p.n} className={`reveal d${i + 1}`}>
                  <ProjectCard p={p} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </section>

      <div className="divider" />

      {/* ══ CERTIFICATIONS ══ */}
      <section id="certifications" className="sec">
        <div className="s-inner">
          <div className="s-label reveal">Credentials & Achievements.</div>
          <h2 className="s-title reveal"> Certifications <em>....</em></h2>
          <p className="reveal" style={{ color: "var(--text2)", fontSize: "0.95rem", lineHeight: 1.9, maxWidth: 560, marginBottom: "3rem" }}>
            Professional certifications across enterprise planning, internship completions, and specialized training — each with a verified credential link.
          </p>
          <div className="cert-cats">
            {[
              {
                // title: "Anaplan Certifications",
                items: [

                  // NEW CERTIFICATIONS

                  {
                    icon: "💻",
                    iss: "Programming",
                    nm: "Data Structures & Algorithms",
                    yr: "2025",
                    href: "https://drive.google.com/file/d/1OzUzBxGqlV798sCRJupC_z1XfD-DbQgV/view?usp=drive_link"
                  },
                  {
                    icon: "⚡",
                    iss: "Programming",
                    nm: "C++ Certification",
                    yr: "2025",
                    href: "https://drive.google.com/file/d/1--4aQg5T0KblqpgtxgKxXP2myMyMxiZ5/view?usp=drive_link"
                  },
                  {
                    icon: "🐍",
                    iss: "Programming",
                    nm: "Python Certification",
                    yr: "2025",
                    href: "https://drive.google.com/file/d/1ZbVSX61tn81ytn7yz9c0pQF9-PohCzoS/view?usp=drive_link"
                  },
                  {
                    icon: "🗄️",
                    iss: "Database",
                    nm: "SQL Certification",
                    yr: "2025",
                    href: "https://drive.google.com/file/d/1vIhQuCUkuje9nTupw3reJiIk4wR1TMSK/view?usp=drive_link"
                  },
                  {
                    icon: "🎨",
                    iss: "Web Development",
                    nm: "HTML & CSS Certification",
                    yr: "2025",
                    href: "https://drive.google.com/file/d/1fr-1KyMTCCIQreOuTnbsU38v3cWKZqCm/view?usp=drive_link"

                  },
                  {
                    icon: "🏅",
                    iss: "Anaplan · Official",
                    nm: "Professional Model Builder",
                    yr: "2025–26",
                    href: "https://drive.google.com/file/d/1Rvc49gLac5j5G4CP7BBuYeC0-tc3YHKH/view"
                  },
                  {
                    icon: "🏅",
                    iss: "Anaplan · Level 2",
                    nm: "Level 2 Model Builder",
                    yr: "2025–26",
                    href: "https://drive.google.com/file/d/1cHi9yZrUD3NDjcsw0ywQlObo2SRcb6tR/view"
                  },
                  {
                    icon: "🏅",
                    iss: "Anaplan · Level 1",
                    nm: "Level 1 Model Builder",
                    yr: "2025–26",
                    href: "https://drive.google.com/file/d/1jlzYvxQIIempf2YeOiZj_jGI7MP5peFW/view"
                  },
                  {
                    icon: "📘",
                    iss: "Anaplan · Training",
                    nm: "The Anaplan Way",
                    yr: "2025–26",
                    href: "https://drive.google.com/file/d/1ZjZmF3rAnvUmNosuUPACr4vgG0-JA9H8/view"
                  }

                ]
              },

            ].map((cat, ci) => (
              <div key={ci} className="reveal">
                <div className="cert-cat-title">{cat.title}</div>
                <div className="cert-grid">
                  {cat.items.map((c, j) => (
                    <TiltCard key={j} className={`glass cert-card reveal d${j + 1}`}>
                      <div className="cert-icon-lg">{c.icon}</div>
                      <div className="cert-iss">{c.iss}</div>
                      <div className="cert-nm">{c.nm}</div>
                      <div className="cert-foot">
                        <span className="cert-yr">{c.yr}</span>
                        <a href={c.href} className="cert-vw">View ↗</a>
                      </div>
                    </TiltCard>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ RESUME ══ */}
      <section id="resume" className="sec sec-alt">
        <div className="s-inner">
          <div className="s-label reveal">Resume</div>
          <h2 className="s-title reveal">Download My <em>Resume.</em></h2>
          <div className="resume-wrap">
            <div className="glass resume-preview reveal">
              <div className="resume-icon">📄</div>
              <div className="resume-preview-title">Janhavi_R_Patil_Resume_2026.pdf</div>
              <div className="resume-pdf-preview">
                <iframe
                  src="/Janhavi_R_Patil_Resume_2026.pdf"
                  title="Resume Preview"
                  width="100%"
                  height="500px"
                  style={{
                    border: "none",
                    borderRadius: "14px",
                    overflow: "hidden"
                  }}
                />
              </div>
            </div>
            <div className="resume-info reveal d2">
              <h3>One Page. <em>Full Story.</em></h3>
              <p>My resume covers everything — from my B.Tech Computer Science degree and Anaplan certifications to internship experience at BARC and NPCIL, AI/ML projects, and a published research paper. Updated for 2026.</p>
              <div className="resume-btns">
                <a href="/Janhavi_R_Patil_Resume_2026.pdf" className="r-btn glass">
                  <span className="r-btn-icon">⬇️</span>
                  <div>
                    <div className="r-btn-label">Download PDF</div>
                    <div style={{ fontSize: "0.86rem", color: "var(--cream)" }}>Janhavi_R_Patil_Resume_2026.pdf</div>
                  </div>
                </a>
                <a href="/Janhavi_R_Patil_Resume_2026.pdf" target="_blank" className="r-btn glass">
                  <span className="r-btn-icon">👁️</span>
                  <div>
                    <div className="r-btn-label">View Online</div>
                    <div style={{ fontSize: "0.86rem", color: "var(--cream)" }}>Open in browser</div>
                  </div>
                </a>
              </div>
              <div className="resume-highlight glass">
                <div className="rh-title">// Resume Highlights</div>
                <div className="rh-stats">
                  <div className="rh-stat"><div className="rh-num">8.86</div><div className="rh-lbl">CGPA</div></div>
                  <div className="rh-stat"><div className="rh-num">4</div><div className="rh-lbl">Certifications</div></div>
                  <div className="rh-stat"><div className="rh-num">1</div><div className="rh-lbl">Publication</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ EDUCATION ══ */}
      <section id="education" className="sec">
        <div className="s-inner">
          <div className="s-label reveal">Education</div>
          <h2 className="s-title reveal">Academic <em>Background.</em></h2>
          <div className="edu-grid">
            {[
              { yr: "2021 — 2025", deg: "Bachelor of Technology\nComputer Science & Technology", sch: "Usha Mittal Institute of Technology, Mumbai", sc: "CGPA: 8.86 / 10" },
              { yr: "2019 — 2021", deg: "XII — Science (HSC)", sch: "Atomic Energy Junior College, Tarapur", sc: "Percentage: 85%" },
            ].map((e, i) => (
              <TiltCard key={i} className={`glass edu-card reveal d${i + 1}`}>
                <div className="edu-yr">{e.yr}</div>
                <div className="edu-deg" style={{ whiteSpace: "pre-line" }}>{e.deg}</div>
                <div className="edu-sch">{e.sch}</div>
                <div className="edu-sc">{e.sc}</div>
              </TiltCard>
            ))}
          </div>
          <div className="s-label reveal" style={{ marginTop: "3rem" }}>Research Publication</div>
          <TiltCard className="glass pub-card reveal">
            <div>
              <div className="pub-tag">📰 IJSRD · Vol. 13, Issue 02 · 2025</div>
              <div className="pub-ttl">Facial Authentication System with Enhanced Anti-Spoofing and Encryption</div>
              <div className="pub-meta">International Journal for Scientific Research & Development — Peer Reviewed</div>
            </div>
            <a href="https://ijsrd.com/Article.php?manuscript=IJSRDV13I20152" className="pub-btn">Read Paper ↗</a>
          </TiltCard>
        </div>
      </section>

      <div className="divider" />

      {/* ══ CONTACT ══ */}
      <section id="contact" className="sec sec-alt">
        <div className="s-inner">
          <div className="s-label reveal">Contact</div>
          <div className="contact-grid">
            <div className="reveal">
              <h2 className="contact-h">Let's build something <em>together.</em></h2>
              <p className="contact-sub">Actively looking for opportunities in web development, enterprise planning, or software engineering. Whether you have a role, a project, or just want to connect — reach out.</p>
              <div className="c-links">
                {[
                  { ico: "✉️", lbl: "Email", val: "janhavirpatil2201@gmail.com", href: "mailto:janhavirpatil2201@gmail.com" },
                  { ico: "🔗", lbl: "LinkedIn", val: "linkedin.com/in/janhavi-patil-795b21223", href: "https://www.linkedin.com/in/janhavi-patil-795b21223" },
                  { ico: "🐙", lbl: "GitHub", val: "github.com/Janhavipatil2004", href: "https://github.com/Janhavipatil2004" },
                  { ico: "📱", lbl: "Phone", val: "+91 86007 32876", href: "tel:+918600732876" },
                ].map((c, i) => (
                  <a key={i} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} className="c-link">
                    <div className="c-ico">{c.ico}</div>
                    <div className="c-tx">
                      <div className="c-lbl">{c.lbl}</div>
                      <div className="c-val">{c.val}</div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            <div className="c-form reveal d2">
              {[["Your Name", "text", "e.g. Priya Sharma"], ["Your Email", "email", "you@company.com"], ["Subject", "text", "Job Opportunity / Collaboration"]].map(([l, t, p]) => (
                <div key={l} className="f-g">
                  <label className="f-l">{l}</label>
                  <input className="f-i" type={t} placeholder={p} />
                </div>
              ))}
              <div className="f-g">
                <label className="f-l">Message</label>
                <textarea className="f-t" placeholder="Hi Janhavi, I'd like to discuss..." />
              </div>
              <button className="btn-primary" style={{ alignSelf: "flex-start" }} onClick={handleSend}>{sendLabel}</button>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-brand">Janhavi <em>Patil</em></div>
        <div className="footer-copy">© 2025 · Palghar, Maharashtra · Designed with ♥</div>
        <div className="footer-links">
          <a href="https://github.com/Janhavipatil2004" target="_blank">GitHub</a>
          <a href="https://www.linkedin.com/in/janhavi-patil-795b21223" target="_blank">LinkedIn</a>
          <a href="mailto:janhavirpatil2201@gmail.com">Email</a>
        </div>
      </footer>
    </>
  );
}
