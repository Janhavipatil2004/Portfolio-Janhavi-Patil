import React from "react";
import { useState, useEffect, useRef } from "react";

/* ─── Google Fonts ─── */
const FontLink = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap');

    :root {
      --bg: #0a0a0f;
      --bg2: #0e0e16;
      --surface: rgba(255,255,255,0.03);
      --surface-hover: rgba(255,255,255,0.055);
      --glass: rgba(255,255,255,0.04);
      --glass-border: rgba(255,255,255,0.08);
      --glass-border-hover: rgba(160,140,255,0.25);
      --charcoal: #12121a;
      --graphite: #1c1c28;
      --silver: #a8aab8;
      --off-white: #e8e8f0;
      --cream: #f0eff8;
      --muted: #6b6b80;
      --accent: #9b8cff;
      --accent2: #c4b8ff;
      --accent3: #6b5ce7;
      --neon: rgba(155,140,255,0.6);
      --neon-soft: rgba(155,140,255,0.12);
      --cyan: #7dd8f0;
      --cyan-soft: rgba(125,216,240,0.1);
      --gunmetal: #1e1e2e;
      --glow-purple: 0 0 60px rgba(155,140,255,0.12);
      --glow-cyan: 0 0 40px rgba(125,216,240,0.08);
      --ff-h: 'Syne', sans-serif;
      --ff-b: 'Outfit', sans-serif;
      --ff-m: 'Space Mono', monospace;
      --radius: 2px;
    }

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--bg); color: var(--cream); font-family: var(--ff-b); overflow-x: hidden; cursor: none; }
    ::-webkit-scrollbar { width: 2px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--accent3); border-radius: 2px; }
    ::selection { background: rgba(155,140,255,0.2); color: var(--accent2); }
    canvas#bg { position: fixed; inset: 0; z-index: 0; pointer-events: none; }

    /* CUSTOM CURSOR */
    .cursor-dot {
      position: fixed; width: 8px; height: 8px; border-radius: 50%;
      background: var(--accent); pointer-events: none; z-index: 9999;
      transform: translate(-50%, -50%); transition: transform 0.08s, width 0.2s, height 0.2s, background 0.2s;
      mix-blend-mode: screen;
    }
    .cursor-ring {
      position: fixed; width: 32px; height: 32px; border-radius: 50%;
      border: 1px solid rgba(155,140,255,0.4); pointer-events: none; z-index: 9998;
      transform: translate(-50%, -50%); transition: transform 0.18s cubic-bezier(0.23,1,0.32,1), width 0.3s, height 0.3s, border-color 0.2s;
    }
    body:has(a:hover) .cursor-dot, body:has(button:hover) .cursor-dot { width: 12px; height: 12px; background: var(--cyan); }
    body:has(a:hover) .cursor-ring, body:has(button:hover) .cursor-ring { width: 48px; height: 48px; border-color: rgba(125,216,240,0.5); }

    /* GRAIN */
    .grain {
      position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.45;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.05'/%3E%3C/svg%3E");
    }

    /* SCROLL PROGRESS */
    .scroll-progress {
      position: fixed; top: 0; left: 0; height: 1px; z-index: 200;
      background: linear-gradient(to right, var(--accent3), var(--accent), var(--cyan));
      transition: width 0.1s linear;
    }

    /* ─── NAV ─── */
    .nav {
      position: fixed; top: 1.5rem; left: 50%; transform: translateX(-50%);
      z-index: 100; width: calc(100% - 4rem); max-width: 900px;
      display: flex; align-items: center; justify-content: space-between;
      padding: 1rem 1.8rem;
      background: rgba(10,10,15,0.2);
      border: 1px solid rgba(255,255,255,0.05);
      backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
      transition: all 0.5s cubic-bezier(0.23,1,0.32,1);
    }
    .nav.stuck {
      background: rgba(10,10,15,0.85);
      border-color: rgba(155,140,255,0.1);
      box-shadow: 0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(155,140,255,0.05);
    }
    .nav-brand {
      font-family: var(--ff-h); font-size: 1.1rem; font-weight: 800;
      color: var(--cream); text-decoration: none; letter-spacing: 0.04em;
      display: flex; align-items: center; gap: 0.5rem;
    }
    .nav-brand .dot { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); display: inline-block; animation: pulse-dot 2.5s ease-in-out infinite; }
    .nav-links { display: flex; gap: 0.2rem; list-style: none; }
    .nav-links a {
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em;
      color: var(--muted); text-decoration: none; padding: 0.4rem 0.8rem;
      transition: all 0.25s; cursor: none; border-radius: 2px;
    }
    .nav-links a:hover { color: var(--accent2); background: var(--neon-soft); }
    .nav-cta {
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em;
      color: var(--accent); border: 1px solid rgba(155,140,255,0.3);
      padding: 0.45rem 1.1rem; background: transparent; cursor: none;
      transition: all 0.25s; white-space: nowrap;
    }
    .nav-cta:hover { background: var(--neon-soft); border-color: var(--accent); color: var(--accent2); }
    .ham { display: none; flex-direction: column; gap: 5px; cursor: none; background: none; border: none; }
    .ham span { width: 20px; height: 1px; background: var(--silver); display: block; transition: 0.3s; }

    /* MOBILE MENU */
    .mob-menu {
      display: none; position: fixed; inset: 0; z-index: 300;
      background: rgba(10,10,15,0.97); backdrop-filter: blur(30px);
      flex-direction: column; align-items: center; justify-content: center; gap: 2rem;
    }
    .mob-menu.open { display: flex; }
    .mob-menu a {
      font-family: var(--ff-h); font-size: 2.2rem; font-weight: 700;
      color: var(--silver); text-decoration: none; transition: color 0.2s; cursor: none;
      letter-spacing: 0.04em;
    }
    .mob-menu a:hover { color: var(--accent2); }
    .mob-close { position: absolute; top: 2rem; right: 2rem; background: none; border: none; color: var(--muted); font-size: 1.5rem; cursor: none; }

    /* ─── HERO ─── */
    .hero {
      min-height: 100vh; display: flex; align-items: center;
      padding: 0 4rem; position: relative; z-index: 2; overflow: hidden;
    }
    .hero::before {
      content: ''; position: absolute; top: -30%; right: -10%; width: 70vw; height: 70vw;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(155,140,255,0.06) 0%, rgba(107,92,231,0.04) 40%, transparent 70%);
      pointer-events: none;
    }
    .hero::after {
      content: ''; position: absolute; bottom: -20%; left: -10%; width: 50vw; height: 50vw;
      border-radius: 50%;
      background: radial-gradient(ellipse at center, rgba(125,216,240,0.04) 0%, transparent 65%);
      pointer-events: none;
    }
    .hero-inner { max-width: 1200px; width: 100%; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
    .hero-left { position: relative; z-index: 2; }
    .hero-tag {
      display: inline-flex; align-items: center; gap: 0.6rem;
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.18em;
      color: var(--accent); margin-bottom: 2rem;
      padding: 0.4rem 1rem; border: 1px solid rgba(155,140,255,0.2);
      background: rgba(155,140,255,0.06);
      animation: slideUp 0.8s 0.2s both;
    }
    .hero-tag::before { content: ''; width: 5px; height: 5px; border-radius: 50%; background: var(--accent); animation: pulse-dot 2s ease-in-out infinite; }
    .hero-h1 {
      font-family: var(--ff-h); font-size: clamp(3.8rem, 7vw, 7rem);
      font-weight: 800; line-height: 0.9; letter-spacing: -0.03em; margin-bottom: 2rem;
    }
    .hero-h1 .l1 { display: block; color: var(--cream); animation: slideUp 0.9s 0.35s both; }
    .hero-h1 .l2 {
      display: block; color: transparent;
      -webkit-text-stroke: 1px rgba(155,140,255,0.5);
      animation: slideUp 0.9s 0.5s both;
    }
    .hero-sub {
      font-size: 0.95rem; color: var(--silver); max-width: 460px; line-height: 2;
      margin-bottom: 3rem; animation: slideUp 0.8s 0.65s both; font-weight: 300;
    }
    .hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; animation: slideUp 0.8s 0.8s both; }
    .btn-primary {
      padding: 0.9rem 2.2rem; background: var(--accent3); color: var(--cream);
      font-family: var(--ff-m); font-size: 0.68rem; font-weight: 400;
      letter-spacing: 0.1em; border: none; cursor: none;
      transition: all 0.3s cubic-bezier(0.23,1,0.32,1); text-decoration: none;
      display: inline-flex; align-items: center; gap: 0.5rem; position: relative; overflow: hidden;
    }
    .btn-primary::before {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(255,255,255,0.1), transparent);
      opacity: 0; transition: opacity 0.3s;
    }
    .btn-primary:hover { transform: translateY(-3px); box-shadow: 0 20px 50px rgba(107,92,231,0.4), 0 0 0 1px rgba(155,140,255,0.3); }
    .btn-primary:hover::before { opacity: 1; }
    .btn-ghost {
      padding: 0.9rem 2.2rem; background: transparent; color: var(--silver);
      border: 1px solid rgba(255,255,255,0.1); font-family: var(--ff-m); font-size: 0.68rem;
      letter-spacing: 0.1em; cursor: none; transition: all 0.3s; text-decoration: none;
      display: inline-flex; align-items: center;
    }
    .btn-ghost:hover { border-color: rgba(155,140,255,0.3); color: var(--accent2); transform: translateY(-3px); }

    /* HERO RIGHT PANEL */
    .hero-right { display: flex; flex-direction: column; gap: 1rem; animation: fadeIn 1.2s 1s both; }
    .h-card {
      padding: 1.6rem 2rem; background: rgba(255,255,255,0.025);
      border: 1px solid rgba(255,255,255,0.06);
      backdrop-filter: blur(20px); position: relative; overflow: hidden;
      transition: all 0.4s cubic-bezier(0.23,1,0.32,1);
    }
    .h-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(to right, transparent, var(--accent), transparent);
      opacity: 0; transition: opacity 0.3s;
    }
    .h-card:hover { border-color: rgba(155,140,255,0.15); transform: translateX(-6px); }
    .h-card:hover::before { opacity: 1; }
    .h-card-num { font-family: var(--ff-h); font-size: 2.4rem; font-weight: 800; color: var(--accent2); line-height: 1; }
    .h-card-lbl { font-family: var(--ff-m); font-size: 0.6rem; color: var(--muted); letter-spacing: 0.14em; margin-top: 0.2rem; }
    .h-card-bar { width: 100%; height: 1px; background: rgba(255,255,255,0.05); margin-top: 1rem; position: relative; }
    .h-card-bar::after { content: ''; position: absolute; left: 0; top: 0; height: 100%; background: linear-gradient(to right, var(--accent3), var(--cyan)); width: var(--w, 70%); }

    /* SCROLL HINT */
    .scroll-hint {
      position: absolute; bottom: 2.5rem; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
      font-family: var(--ff-m); font-size: 0.55rem; letter-spacing: 0.25em; color: var(--muted);
      animation: bounce 2.5s ease-in-out infinite;
    }
    .scroll-hint::after { content: ''; width: 1px; height: 36px; background: linear-gradient(to bottom, rgba(155,140,255,0.5), transparent); }

    /* ─── SECTION BASE ─── */
    .sec { padding: 8rem 4rem; position: relative; z-index: 2; }
    .s-inner { max-width: 1200px; margin: 0 auto; }
    .s-label {
      font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.25em;
      color: var(--accent); margin-bottom: 1rem; display: flex; align-items: center; gap: 0.8rem;
    }
    .s-label::before { content: '//'; color: var(--muted); }
    .s-title {
      font-family: var(--ff-h); font-size: clamp(2.2rem, 4.5vw, 4rem);
      font-weight: 800; line-height: 1; margin-bottom: 3.5rem; letter-spacing: -0.02em;
    }
    .s-title em { font-style: normal; color: var(--accent2); }
    .sec-alt { background: rgba(255,255,255,0.012); }

    /* GLASS CARD */
    .glass {
      background: var(--glass); border: 1px solid var(--glass-border);
      backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
      transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
    }
    .glass:hover { border-color: var(--glass-border-hover); background: var(--surface-hover); }

    /* SECTION DIVIDER */
    .divider {
      height: 1px; position: relative; z-index: 2; margin: 0 4rem;
      background: linear-gradient(to right, transparent, rgba(155,140,255,0.1), rgba(125,216,240,0.08), transparent);
    }

    /* ─── ABOUT ─── */
    .about-grid { display: grid; grid-template-columns: 1.6fr 1fr; gap: 5rem; align-items: start; }
    .about-text p { font-size: 1rem; color: var(--silver); line-height: 2.1; margin-bottom: 1.5rem; font-weight: 300; }
    .about-text strong { color: var(--off-white); font-weight: 500; }
    .about-chips { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6rem; margin-top: 2rem; }
    .chip {
      padding: 0.8rem 1.1rem; background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06); font-size: 0.84rem; color: var(--silver);
      transition: all 0.25s; position: relative; overflow: hidden;
    }
    .chip::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 2px; background: linear-gradient(to bottom, var(--accent3), transparent); }
    .chip:hover { border-color: rgba(155,140,255,0.2); color: var(--off-white); }
    .chip strong { display: block; font-family: var(--ff-m); font-size: 0.55rem; letter-spacing: 0.15em; color: var(--accent); font-weight: 400; margin-bottom: 0.25rem; }
    .chip a { color: var(--accent2); text-decoration: none; }
    .aside-card { padding: 2rem; position: sticky; top: 6rem; }
    .aside-head {
      font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.2em;
      color: var(--muted); padding-bottom: 1rem;
      border-bottom: 1px solid rgba(255,255,255,0.05); margin-bottom: 1.2rem;
    }
    .aside-row { display: flex; justify-content: space-between; align-items: center; padding: 0.65rem 0; border-bottom: 1px solid rgba(255,255,255,0.03); font-size: 0.84rem; }
    .aside-row:last-child { border-bottom: none; }
    .aside-k { color: var(--muted); font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.08em; }
    .aside-v { color: var(--off-white); font-weight: 500; text-align: right; font-size: 0.84rem; }
    .aside-v.a { color: var(--accent2); }
    .pulse-dot::before {
      content: ''; display: inline-block; width: 6px; height: 6px; border-radius: 50%;
      background: var(--accent); margin-right: 0.5rem; animation: pulse-dot 2s ease-in-out infinite;
    }

    /* ─── SKILLS ─── */
    .skill-tabs { display: flex; gap: 0.3rem; flex-wrap: wrap; margin-bottom: 2.5rem; }
    .sk-tab {
      font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.1em;
      color: var(--muted); padding: 0.4rem 0.9rem; border: 1px solid rgba(255,255,255,0.06);
      background: none; cursor: none; transition: all 0.2s;
    }
    .sk-tab.on, .sk-tab:hover { background: var(--neon-soft); color: var(--accent2); border-color: rgba(155,140,255,0.2); }
    .skills-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: rgba(255,255,255,0.04); }
    .skill-card {
      padding: 1.6rem 1.4rem; display: flex; flex-direction: column; align-items: center; gap: 0.75rem;
      text-align: center; cursor: none; transition: all 0.3s cubic-bezier(0.23,1,0.32,1);
      background: var(--bg); position: relative; overflow: hidden;
    }
    .skill-card::after { content: ''; position: absolute; inset: 0; background: linear-gradient(135deg, rgba(155,140,255,0.06), transparent); opacity: 0; transition: opacity 0.3s; }
    .skill-card:hover { background: rgba(155,140,255,0.05); transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(155,140,255,0.15); z-index: 1; }
    .skill-card:hover::after { opacity: 1; }
    .skill-icon { width: 44px; height: 44px; object-fit: contain; transition: all 0.3s; filter: brightness(0.85) saturate(0.8); }
    .skill-card:hover .skill-icon { filter: brightness(1) saturate(1.1) drop-shadow(0 0 10px rgba(155,140,255,0.4)); }
    .skill-icon-placeholder { width: 44px; height: 44px; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; background: var(--neon-soft); border-radius: 4px; }
    .skill-name { font-family: var(--ff-h); font-size: 0.8rem; font-weight: 600; color: var(--silver); }
    .skill-lv { font-family: var(--ff-m); font-size: 0.56rem; color: var(--muted); letter-spacing: 0.1em; }
    .sk-bar { width: 100%; height: 1px; background: rgba(255,255,255,0.05); position: relative; overflow: hidden; }
    .sk-fill { height: 100%; background: linear-gradient(to right, var(--accent3), var(--cyan)); width: 0; transition: width 1.6s cubic-bezier(0.4,0,0.2,1); }

    /* ─── EXPERIENCE ─── */
    .exp-list { display: flex; flex-direction: column; gap: 1px; background: rgba(255,255,255,0.04); }
    .exp-card {
      padding: 2.5rem; background: var(--bg);
      transition: all 0.35s; position: relative; overflow: hidden;
    }
    .exp-card::before {
      content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0;
      background: linear-gradient(to bottom, var(--accent3), var(--accent));
      transition: width 0.4s cubic-bezier(0.23,1,0.32,1);
    }
    .exp-card:hover { background: rgba(155,140,255,0.025); }
    .exp-card:hover::before { width: 2px; }
    .exp-top { display: flex; align-items: flex-start; gap: 1.5rem; margin-bottom: 1.5rem; }
    .company-logo {
      width: 54px; height: 54px; border-radius: 6px; object-fit: contain;
      background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
      padding: 8px; flex-shrink: 0;
    }
    .company-logo-placeholder {
      width: 54px; height: 54px; border-radius: 6px; display: flex; align-items: center;
      justify-content: center; font-size: 1.2rem; background: var(--neon-soft);
      border: 1px solid rgba(155,140,255,0.15); flex-shrink: 0;
    }
    .exp-badge {
      display: inline-flex; align-items: center; font-family: var(--ff-m);
      font-size: 0.58rem; letter-spacing: 0.15em; color: var(--accent);
      background: var(--neon-soft); border: 1px solid rgba(155,140,255,0.15);
      padding: 0.25rem 0.7rem; margin-bottom: 0.6rem;
    }
    .exp-role { font-family: var(--ff-h); font-size: 1.5rem; font-weight: 700; color: var(--off-white); line-height: 1.2; margin-bottom: 0.3rem; }
    .exp-co { font-size: 0.86rem; color: var(--silver); }
    .exp-bullets { list-style: none; display: flex; flex-direction: column; gap: 0.6rem; }
    .exp-bullets li { font-size: 0.9rem; color: var(--silver); padding-left: 1.4rem; position: relative; line-height: 1.8; font-weight: 300; }
    .exp-bullets li::before { content: '→'; position: absolute; left: 0; color: var(--accent); font-size: 0.7rem; top: 0.35rem; }
    .exp-bullets strong { color: var(--off-white); font-weight: 500; }
    .cert-lnk {
      display: inline-flex; align-items: center; gap: 0.4rem; margin-top: 1.5rem;
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em;
      color: var(--accent); text-decoration: none; transition: 0.2s; cursor: none;
    }
    .cert-lnk:hover { color: var(--accent2); }

    /* ─── PROJECTS ─── */
    .proj-list { display: flex; flex-direction: column; gap: 1px; background: rgba(255,255,255,0.04); }
    .proj-row {
      display: grid; grid-template-columns: 80px 1fr auto; gap: 2.5rem; padding: 2.5rem;
      background: var(--bg); transition: all 0.35s cubic-bezier(0.23,1,0.32,1);
      position: relative; overflow: hidden; cursor: none;
    }
    .proj-row::after {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 0;
      background: linear-gradient(to bottom, rgba(155,140,255,0.06), transparent);
      transition: height 0.4s;
    }
    .proj-row:hover { background: rgba(155,140,255,0.022); }
    .proj-row:hover::after { height: 100%; }
    .proj-num {
      font-family: var(--ff-h); font-size: 3.5rem; font-weight: 800;
      color: rgba(255,255,255,0.04); line-height: 1; transition: 0.4s; letter-spacing: -0.03em;
    }
    .proj-row:hover .proj-num { color: rgba(155,140,255,0.1); }
    .proj-cat { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.2em; color: var(--accent); margin-bottom: 0.6rem; }
    .proj-title { font-family: var(--ff-h); font-size: 1.7rem; font-weight: 800; margin-bottom: 0.8rem; color: var(--off-white); letter-spacing: -0.01em; }
    .proj-desc { font-size: 0.9rem; color: var(--silver); line-height: 1.9; max-width: 580px; margin-bottom: 1.1rem; font-weight: 300; }
    .proj-pts { list-style: none; display: flex; flex-direction: column; gap: 0.4rem; margin-bottom: 1.2rem; }
    .proj-pts li { font-size: 0.84rem; color: var(--silver); padding-left: 1.1rem; position: relative; font-weight: 300; }
    .proj-pts li::before { content: '·'; position: absolute; left: 0; color: var(--accent); font-size: 1.2rem; line-height: 1; }
    .tech-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
    .t-tag {
      font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.08em;
      color: var(--muted); background: rgba(255,255,255,0.03);
      border: 1px solid rgba(255,255,255,0.06); padding: 0.2rem 0.6rem; transition: 0.25s;
    }
    .proj-row:hover .t-tag { color: var(--silver); border-color: rgba(155,140,255,0.12); }
    .proj-act { display: flex; flex-direction: column; align-items: flex-end; gap: 0.7rem; position: relative; z-index: 1; }
    .proj-gh {
      width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
      border: 1px solid rgba(255,255,255,0.08); color: var(--silver);
      text-decoration: none; font-size: 0.9rem; transition: all 0.25s; cursor: none;
    }
    .proj-gh:hover { border-color: rgba(155,140,255,0.35); color: var(--accent2); }
    .proj-bdg {
      font-family: var(--ff-m); font-size: 0.56rem; letter-spacing: 0.08em;
      color: var(--accent2); border: 1px solid rgba(155,140,255,0.15);
      padding: 0.3rem 0.6rem; background: var(--neon-soft); text-align: center; white-space: pre-line;
    }

    /* ─── CERTIFICATIONS ─── */
    .cert-cats { display: flex; flex-direction: column; gap: 3rem; }
    .cert-cat-title {
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.22em;
      color: var(--muted); margin-bottom: 1.2rem;
      display: flex; align-items: center; gap: 1rem;
    }
    .cert-cat-title::after { content: ''; flex: 1; height: 1px; background: rgba(255,255,255,0.05); }
    .cert-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: rgba(255,255,255,0.04); }
    .cert-card {
      padding: 1.8rem; display: flex; flex-direction: column;
      background: var(--bg); transition: all 0.35s cubic-bezier(0.23,1,0.32,1); cursor: none;
      position: relative; overflow: hidden;
    }
    .cert-card::before {
      content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
      background: linear-gradient(to right, var(--accent3), var(--cyan));
      opacity: 0; transition: opacity 0.3s;
    }
    .cert-card:hover { background: rgba(155,140,255,0.03); transform: translateY(-4px); box-shadow: 0 20px 50px rgba(0,0,0,0.5); z-index: 1; }
    .cert-card:hover::before { opacity: 1; }
    .cert-icon-lg { font-size: 1.3rem; margin-bottom: 0.8rem; }
    .cert-iss { font-family: var(--ff-m); font-size: 0.56rem; letter-spacing: 0.16em; color: var(--accent); margin-bottom: 0.6rem; }
    .cert-nm { font-family: var(--ff-h); font-size: 1.05rem; font-weight: 700; color: var(--off-white); line-height: 1.35; margin-bottom: auto; }
    .cert-foot { display: flex; justify-content: space-between; align-items: center; margin-top: 1.4rem; padding-top: 1rem; border-top: 1px solid rgba(255,255,255,0.05); }
    .cert-yr { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.1em; color: var(--muted); }
    .cert-vw { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.1em; color: var(--accent); text-decoration: none; transition: color 0.2s; display: flex; align-items: center; gap: 0.3rem; }
    .cert-vw:hover { color: var(--accent2); }

    /* ─── RESUME ─── */
    .resume-wrap { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
    .resume-preview {
      aspect-ratio: 3/4; background: rgba(255,255,255,0.02);
      border: 1px solid rgba(255,255,255,0.06);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 1.5rem;
      position: relative; overflow: hidden; transition: all 0.35s;
    }
    .resume-preview:hover { border-color: rgba(155,140,255,0.2); }
    .resume-preview::before {
      content: ''; position: absolute; inset: 0;
      background: linear-gradient(135deg, rgba(155,140,255,0.04), transparent, rgba(125,216,240,0.03));
    }
    .resume-pdf-preview { width: 100%; height: 500px; overflow: hidden; }
    .resume-icon { font-size: 3.5rem; position: relative; z-index: 1; }
    .resume-preview-title { font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.08em; color: var(--muted); position: relative; z-index: 1; }
    .resume-lines { width: 75%; display: flex; flex-direction: column; gap: 0.6rem; position: relative; z-index: 1; }
    .r-line { height: 1px; background: rgba(255,255,255,0.06); }
    .r-line.a { background: rgba(155,140,255,0.2); }
    .r-line.half { width: 60%; }
    .r-line.third { width: 40%; }
    .resume-info h3 { font-family: var(--ff-h); font-size: 2.2rem; font-weight: 800; margin-bottom: 1.2rem; letter-spacing: -0.02em; color: var(--off-white); }
    .resume-info h3 em { font-style: normal; color: var(--accent2); }
    .resume-info p { font-size: 0.95rem; color: var(--silver); line-height: 1.95; margin-bottom: 2rem; font-weight: 300; }
    .resume-btns { display: flex; flex-direction: column; gap: 0.6rem; }
    .r-btn {
      display: flex; align-items: center; gap: 1.1rem; padding: 1rem 1.5rem;
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      color: var(--cream); font-size: 0.9rem; font-weight: 500; cursor: none; text-decoration: none;
      transition: all 0.3s;
    }
    .r-btn:hover { border-color: rgba(155,140,255,0.2); color: var(--accent2); transform: translateX(5px); }
    .r-btn-icon { font-size: 1rem; }
    .r-btn-label { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.12em; color: var(--muted); }
    .resume-highlight { padding: 1.5rem; background: rgba(155,140,255,0.04); border: 1px solid rgba(155,140,255,0.1); margin-top: 2rem; }
    .rh-title { font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.16em; color: var(--accent); margin-bottom: 1rem; }
    .rh-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 1rem; }
    .rh-stat { text-align: center; }
    .rh-num { font-family: var(--ff-h); font-size: 1.8rem; font-weight: 800; color: var(--accent2); }
    .rh-lbl { font-family: var(--ff-m); font-size: 0.56rem; color: var(--muted); letter-spacing: 0.1em; margin-top: 0.2rem; }

    /* ─── EDUCATION ─── */
    .edu-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1px; background: rgba(255,255,255,0.04); margin-bottom: 3rem; }
    .edu-card { padding: 2.2rem; background: var(--bg); transition: all 0.35s; }
    .edu-card:hover { background: rgba(155,140,255,0.025); transform: translateY(-3px); box-shadow: 0 20px 40px rgba(0,0,0,0.4); }
    .edu-yr { font-family: var(--ff-m); font-size: 0.6rem; letter-spacing: 0.16em; color: var(--accent); margin-bottom: 0.8rem; }
    .edu-deg { font-family: var(--ff-h); font-size: 1.4rem; font-weight: 700; color: var(--off-white); margin-bottom: 0.5rem; white-space: pre-line; line-height: 1.3; }
    .edu-sch { font-size: 0.88rem; color: var(--silver); margin-bottom: 1rem; font-weight: 300; }
    .edu-sc { font-family: var(--ff-m); font-size: 0.7rem; color: var(--accent2); display: flex; align-items: center; gap: 0.5rem; }
    .edu-sc::before { content: '◆'; font-size: 0.4rem; color: var(--accent); }
    .pub-card { padding: 2.2rem; display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: center; transition: border-color 0.3s; }
    .pub-card:hover { border-color: rgba(155,140,255,0.2) !important; }
    .pub-tag { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.16em; color: var(--accent); margin-bottom: 0.8rem; }
    .pub-ttl { font-family: var(--ff-h); font-size: 1.3rem; font-weight: 700; color: var(--off-white); margin-bottom: 0.4rem; line-height: 1.3; }
    .pub-meta { font-size: 0.84rem; color: var(--muted); }
    .pub-btn {
      padding: 0.7rem 1.4rem; border: 1px solid rgba(255,255,255,0.1); color: var(--accent2);
      font-family: var(--ff-m); font-size: 0.62rem; letter-spacing: 0.1em;
      text-decoration: none; white-space: nowrap; transition: all 0.25s; cursor: none;
    }
    .pub-btn:hover { background: var(--neon-soft); border-color: rgba(155,140,255,0.3); }

    /* ─── CONTACT ─── */
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 5rem; }
    .contact-h { font-family: var(--ff-h); font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 800; color: var(--off-white); line-height: 1.05; margin-bottom: 1.3rem; letter-spacing: -0.02em; }
    .contact-h em { font-style: normal; color: var(--accent2); }
    .contact-sub { font-size: 0.95rem; color: var(--silver); line-height: 2; margin-bottom: 2.5rem; font-weight: 300; }
    .c-links { display: flex; flex-direction: column; gap: 0.5rem; }
    .c-link {
      display: flex; align-items: center; gap: 1rem; padding: 1rem 1.4rem;
      background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06);
      text-decoration: none; transition: all 0.3s; position: relative; overflow: hidden; cursor: none;
    }
    .c-link::before { content: ''; position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: linear-gradient(to bottom, var(--accent3), var(--accent)); transition: width 0.4s cubic-bezier(0.23,1,0.32,1); }
    .c-link:hover { border-color: rgba(155,140,255,0.18); transform: translateX(5px); background: rgba(155,140,255,0.03); }
    .c-link:hover::before { width: 2px; }
    .c-ico { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; background: var(--neon-soft); font-size: 0.9rem; flex-shrink: 0; position: relative; z-index: 1; }
    .c-tx { position: relative; z-index: 1; }
    .c-lbl { font-family: var(--ff-m); font-size: 0.56rem; letter-spacing: 0.14em; color: var(--muted); margin-bottom: 0.15rem; }
    .c-val { font-size: 0.88rem; color: var(--off-white); }
    .c-form { display: flex; flex-direction: column; gap: 1rem; }
    .f-g { display: flex; flex-direction: column; gap: 0.4rem; }
    .f-l { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.16em; color: var(--muted); }
    .f-i, .f-t {
      background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.07);
      padding: 0.85rem 1.1rem; color: var(--cream); font-family: var(--ff-b); font-size: 0.9rem;
      outline: none; resize: none; transition: border-color 0.3s;
    }
    .f-i:focus, .f-t:focus { border-color: rgba(155,140,255,0.35); background: rgba(155,140,255,0.03); }
    .f-i::placeholder, .f-t::placeholder { color: rgba(107,107,128,0.5); }
    .f-t { min-height: 130px; }

    /* ─── FOOTER ─── */
    .footer {
      padding: 2.5rem 4rem; border-top: 1px solid rgba(255,255,255,0.05);
      display: flex; justify-content: space-between; align-items: center;
      flex-wrap: wrap; gap: 1rem; position: relative; z-index: 2;
    }
    .footer-brand { font-family: var(--ff-h); font-size: 1.1rem; font-weight: 800; color: var(--off-white); }
    .footer-brand em { color: var(--accent2); font-style: normal; }
    .footer-copy { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.12em; color: var(--muted); }
    .footer-links { display: flex; gap: 1.5rem; }
    .footer-links a { font-family: var(--ff-m); font-size: 0.58rem; letter-spacing: 0.1em; color: var(--muted); text-decoration: none; transition: color 0.2s; cursor: none; }
    .footer-links a:hover { color: var(--accent2); }

    /* ─── ANIMATIONS ─── */
    @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    @keyframes bounce { 0%,100% { transform: translateX(-50%) translateY(0); } 50% { transform: translateX(-50%) translateY(8px); } }
    @keyframes pulse-dot { 0%,100% { box-shadow: 0 0 0 0 rgba(155,140,255,0.5); } 50% { box-shadow: 0 0 0 6px rgba(155,140,255,0); } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }

    .reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.8s cubic-bezier(0.23,1,0.32,1), transform 0.8s cubic-bezier(0.23,1,0.32,1); }
    .reveal.vis { opacity: 1; transform: none; }
    .d1 { transition-delay: 0.08s !important; }
    .d2 { transition-delay: 0.16s !important; }
    .d3 { transition-delay: 0.24s !important; }
    .d4 { transition-delay: 0.32s !important; }

    /* RESPONSIVE */
    @media (max-width: 1100px) {
      .nav { width: calc(100% - 3rem); }
      .hero { padding: 0 2.5rem; } .hero-inner { grid-template-columns: 1fr; } .hero-right { display: none; }
      .sec { padding: 6rem 2.5rem; } .divider { margin: 0 2.5rem; }
      .about-grid { grid-template-columns: 1fr; } .aside-card { position: static; }
      .contact-grid { grid-template-columns: 1fr; } .resume-wrap { grid-template-columns: 1fr; }
      .footer { padding: 2rem 2.5rem; }
    }
    @media (max-width: 768px) {
      .nav { top: 1rem; width: calc(100% - 2rem); padding: 0.9rem 1.4rem; }
      .nav-links, .nav-cta { display: none !important; } .ham { display: flex !important; }
      .sec { padding: 5rem 1.5rem; } .divider { margin: 0 1.5rem; }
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
    }
  `}</style>
);

/* ─── Particles Canvas ─── */
function ParticlesBg() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let mouse = { x: W / 2, y: H / 2 };
    const COUNT = 70;
    const particles = Array.from({ length: COUNT }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.2 + 0.3,
      a: Math.random() * 0.3 + 0.08,
      hue: Math.random() > 0.6 ? "155,140,255" : "125,216,240",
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
        const alpha = dist < 140 ? p.a + (1 - dist / 140) * 0.35 : p.a;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue},${alpha})`;
        ctx.fill();
      });
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 90) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(155,140,255,${0.05 * (1 - d / 90)})`;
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

/* ─── Custom Cursor ─── */
function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  useEffect(() => {
    let ringX = 0, ringY = 0, dotX = 0, dotY = 0;
    const move = e => { dotX = e.clientX; dotY = e.clientY; };
    window.addEventListener("mousemove", move);
    let raf;
    const animate = () => {
      ringX += (dotX - ringX) * 0.15;
      ringY += (dotY - ringY) * 0.15;
      if (dotRef.current) { dotRef.current.style.left = dotX + "px"; dotRef.current.style.top = dotY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = ringX + "px"; ringRef.current.style.top = ringY + "px"; }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return <>
    <div ref={dotRef} className="cursor-dot" />
    <div ref={ringRef} className="cursor-ring" />
  </>;
}

/* ─── 3D Tilt Card ─── */
function TiltCard({ children, className, style }) {
  const ref = useRef(null);
  const handleMove = e => {
    const r = ref.current.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const cx = r.width / 2, cy = r.height / 2;
    const rx = ((y - cy) / cy) * 6;
    const ry = ((cx - x) / cx) * 6;
    ref.current.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    ref.current.style.boxShadow = `${ry * -2}px ${rx * 2}px 30px rgba(0,0,0,0.5), 0 0 30px rgba(155,140,255,0.08)`;
  };
  const handleLeave = () => {
    ref.current.style.transform = "perspective(900px) rotateX(0) rotateY(0) translateZ(0)";
    ref.current.style.boxShadow = "none";
  };
  return (
    <div ref={ref} className={className} style={{ transition: "transform 0.25s ease, box-shadow 0.25s ease", ...style }}
      onMouseMove={handleMove} onMouseLeave={handleLeave}>
      {children}
    </div>
  );
}

/* ─── Skill Icons ─── */
const SKILL_ICONS = {
  Python: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
  SQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "C++": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
  "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
  "React.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  "Next.js": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
  Flask: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg",
  "ASP.NET": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dot-net/dot-net-original.svg",
  TensorFlow: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg",
  MongoDB: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
  MySQL: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  "SQL Server": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/microsoftsqlserver/microsoftsqlserver-plain.svg",
  Git: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
  GitHub: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg",
  Jupyter: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg",
  HTML: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  CSS: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
};

const SKILL_TABS = {
  All: [
    { name: "Python", pct: 85 }, { name: "SQL", pct: 80 }, { name: "C++", pct: 70 }, { name: "C#", pct: 68 },
    { name: "React.js", pct: 78 }, { name: "Next.js", pct: 72 }, { name: "Flask", pct: 70 }, { name: "ASP.NET", pct: 65 },
    { name: "TensorFlow", pct: 72 }, { name: "MongoDB", pct: 70 }, { name: "MySQL", pct: 80 }, { name: "SQL Server", pct: 75 },
    { name: "Git", pct: 78 }, { name: "GitHub", pct: 78 }, { name: "VS Code", pct: 85 }, { name: "Jupyter", pct: 80 },
  ],
  "Web Dev": [
    { name: "React.js", pct: 78 }, { name: "Next.js", pct: 72 }, { name: "Flask", pct: 70 },
    { name: "ASP.NET", pct: 65 }, { name: "HTML", pct: 82 }, { name: "CSS", pct: 80 },
  ],
  "Data & AI": [
    { name: "TensorFlow", pct: 72 }, { name: "Python", pct: 85 }, { name: "Jupyter", pct: 80 }, { name: "MongoDB", pct: 70 },
  ],
  Planning: [
    { name: "Anaplan", icon: "📊", pct: 88, placeholder: true },
    { name: "Supply Chain", icon: "🔗", pct: 82, placeholder: true },
    { name: "UX Dashboards", icon: "📈", pct: 78, placeholder: true },
    { name: "Data Modeling", icon: "🗂️", pct: 80, placeholder: true },
  ],
  Tools: [
    { name: "Git", pct: 78 }, { name: "GitHub", pct: 78 },
    { name: "VS Code", pct: 85 }, { name: "Jupyter", pct: 80 },
    { name: "MySQL", pct: 80 }, { name: "SQL Server", pct: 75 },
  ],
};

/* ─── Hooks ─── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } });
    }, { threshold: 0.08 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useSkillBars() {
  useEffect(() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.querySelectorAll(".sk-fill").forEach(b => { b.style.width = b.dataset.w + "%"; });
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll(".skills-grid").forEach(g => io.observe(g));
    return () => io.disconnect();
  });
}

function useScrollProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return progress;
}

/* ─── MAIN APP ─── */
export default function Portfolio() {
  const [navStuck, setNavStuck] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("All");
  const [sendLabel, setSendLabel] = useState("Send Message");
  const progress = useScrollProgress();

  useReveal();
  useSkillBars();

  useEffect(() => {
    const onScroll = () => setNavStuck(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobOpen(false); };
  const handleSend = () => { setSendLabel("✓ Sent"); setTimeout(() => setSendLabel("Send Message"), 3000); };
  const skills = SKILL_TABS[activeTab] || SKILL_TABS["All"];

  return (
    <>
      <FontLink />
      <CustomCursor />
      <ParticlesBg />
      <div className="grain" />
      <div className="scroll-progress" style={{ width: progress + "%" }} />

      {/* MOBILE MENU */}
      <div className={`mob-menu ${mobOpen ? "open" : ""}`}>
        <button className="mob-close" onClick={() => setMobOpen(false)}>✕</button>
        {["about","skills","experience","projects","certifications","resume","education","contact"].map(s => (
          <a key={s} onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a>
        ))}
      </div>

      {/* NAV */}
      <nav className={`nav ${navStuck ? "stuck" : ""}`}>
        <a className="nav-brand" onClick={() => scrollTo("hero")} style={{ cursor: "none" }}>
          <span className="dot" />Janhavi Patil
        </a>
        <ul className="nav-links">
          {["about","skills","experience","projects","certifications","resume","education"].map(s => (
            <li key={s}><a onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
          ))}
        </ul>
        <button className="nav-cta" onClick={() => scrollTo("contact")}>Contact</button>
        <button className="ham" onClick={() => setMobOpen(true)}><span /><span /><span /></button>
      </nav>

      {/* ══ HERO ══ */}
      <section id="hero" className="hero">
        <div className="hero-inner">
          <div className="hero-left">
            <div className="hero-tag">Available for Opportunities</div>
            <h1 className="hero-h1">
              <span className="l1">Janhavi</span>
              <span className="l2">Patil.</span>
            </h1>
            <p className="hero-sub">CS Graduate & Anaplan Certified Professional — bridging enterprise planning, full-stack development, and AI systems to build software that makes a difference.</p>
            <div className="hero-btns">
              <button className="btn-primary" onClick={() => scrollTo("projects")}>View Projects →</button>
              <button className="btn-ghost" onClick={() => scrollTo("contact")}>Let's Talk</button>
            </div>
          </div>
          <div className="hero-right">
            {[
              { num: "8.86", lbl: "CGPA / 10", w: "88%" },
              { num: "4×", lbl: "Anaplan Certifications", w: "100%" },
              { num: "2", lbl: "Industry Internships", w: "75%" },
              { num: "1", lbl: "Research Publication", w: "60%" },
            ].map((c, i) => (
              <div key={i} className="h-card" style={{ marginLeft: i % 2 === 1 ? "2rem" : "0" }}>
                <div className="h-card-num">{c.num}</div>
                <div className="h-card-lbl">{c.lbl}</div>
                <div className="h-card-bar" style={{ "--w": c.w }} />
              </div>
            ))}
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
                <div className="chip"><strong>Degree</strong>B.Tech — CST, UMIT</div>
                <div className="chip"><strong>Location</strong>Palghar, Maharashtra</div>
                <div className="chip"><strong>GitHub</strong><a href="https://github.com/Janhavipatil2004" target="_blank">Janhavipatil2004 ↗</a></div>
                <div className="chip"><strong>LinkedIn</strong><a href="https://www.linkedin.com/in/janhavi-patil-795b21223" target="_blank">janhavi-patil ↗</a></div>
              </div>
            </div>
            <div className="reveal d2">
              <TiltCard className="glass aside-card">
                <div className="aside-head">// at a glance</div>
                {[
                  ["Status", <span className="pulse-dot" style={{ color: "var(--accent2)" }}>Open to Work</span>],
                  ["CGPA", <span className="aside-v a">8.86 / 10</span>],
                  ["Graduated", "2025"],
                  ["Certs", <span className="aside-v a">4 × Anaplan</span>],
                  ["Internships", "BARC + NPCIL"],
                  ["Publication", "IJSRD Vol.13"],
                  ["Email", <span style={{ fontSize: "0.76rem", color: "var(--accent2)" }}>janhavirpatil2201<br />@gmail.com</span>],
                ].map(([k, v], i) => (
                  <div key={i} className="aside-row">
                    <span className="aside-k">{k}</span>
                    <span className="aside-v">{v}</span>
                  </div>
                ))}
              </TiltCard>
            </div>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ SKILLS ══ */}
      <section id="skills" className="sec sec-alt">
        <div className="s-inner">
          <div className="s-label reveal">Technical Skills</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "2.5rem" }}>
            <h2 className="s-title reveal" style={{ marginBottom: 0 }}>My <em>Toolkit</em></h2>
            <div className="skill-tabs reveal d2">
              {Object.keys(SKILL_TABS).map(tab => (
                <button key={tab} className={`sk-tab ${activeTab === tab ? "on" : ""}`} onClick={() => setActiveTab(tab)}>{tab}</button>
              ))}
            </div>
          </div>
          <div className="skills-grid">
            {skills.map((sk, i) => (
              <TiltCard key={sk.name + activeTab} className="skill-card reveal" style={{ animationDelay: `${i * 0.05}s` }}>
                {sk.placeholder ? (
                  <div className="skill-icon-placeholder">{sk.icon}</div>
                ) : (
                  <img className="skill-icon" src={SKILL_ICONS[sk.name]} alt={sk.name} onError={e => { e.target.style.display = "none"; }} />
                )}
                <div className="skill-name">{sk.name}</div>
                <div className="sk-bar"><div className="sk-fill" data-w={sk.pct} /></div>
                <div className="skill-lv">{sk.pct}%</div>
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
            <TiltCard className="exp-card reveal">
              <div className="exp-top">
                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Bhabha_Atomic_Research_Centre_Logo.png/1280px-Bhabha_Atomic_Research_Centre_Logo.png" alt="BARC Logo" className="company-logo" />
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
              <a className="cert-lnk" href="#">📄 View Internship Certificate ↗</a>
            </TiltCard>
            <TiltCard className="exp-card reveal d2">
              <div className="exp-top">
                <img src="https://npcil.nic.in/WriteReadData/userfiles/image/Essay_Competition_npcil_logo.jpg" alt="NPCIL Logo" className="company-logo" />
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
              <a className="cert-lnk" href="#">📄 View Internship Certificate ↗</a>
            </TiltCard>
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ PROJECTS ══ */}
      <section id="projects" className="sec sec-alt">
        <div className="s-inner">
          <div className="s-label reveal">Things I've Built..</div>
          <h2 className="s-title reveal">Project <em>Work</em></h2>
          <div className="proj-list">
            {[
              {
                n: "01", cat: "Deep Learning · Security", title: "Facial Authentication System",
                desc: "A production-grade facial authentication pipeline with multi-layered anti-spoofing. Combines MTCNN face detection with InceptionResnetV1 deep feature extraction — resisting photo and video replay attacks.",
                pts: ["InceptionResnetV1 & MTCNN with TensorFlow anti-spoofing to prevent replay attacks", "Encrypted face embedding storage in MongoDB Atlas for privacy-safe identity data", "Registration, login, and OTP-based multi-factor authentication", "Peer-reviewed & published in IJSRD Vol.13, 2025"],
                tech: ["Python", "TensorFlow", "MTCNN", "InceptionResnetV1", "MongoDB", "Flask"],
                gh: "https://github.com/Janhavipatil2004", bdg: "Published\nIJSRD"
              },
              {
                n: "02", cat: "Computer Vision · AgriTech", title: "LeafLens — Crop Disease Detection",
                desc: "CNN-powered crop leaf disease detection system helping farmers identify plant diseases early and get targeted treatment recommendations. End-to-end Flask web app with an intuitive interface.",
                pts: ["Custom CNN model for multi-class crop disease classification", "Treatment recommendation engine tied to detected disease categories", "Deployed as Flask web app with clean HTML/CSS frontend"],
                tech: ["Python", "CNN", "TensorFlow", "Flask", "HTML/CSS"],
                gh: "https://github.com/Janhavipatil2004"
              },
              {
                n: "03", cat: "Enterprise Planning · Anaplan", title: "Supply Chain Planning Model",
                desc: "End-to-end Anaplan supply chain planning model covering demand forecasting, inventory planning, and distribution planning with full UX pages for planners and demand managers.",
                pts: ["Modules for demand forecasting, inventory planning & distribution", "Lists, hierarchies, modules, saved views, import/export actions", "UX pages with forecasting override functionalities"],
                tech: ["Anaplan", "Supply Chain", "UX Pages", "Data Modeling"],
                bdg: "Anaplan\nLevel 2"
              },
            ].map((p, i) => (
              <div key={i} className={`proj-row reveal d${i + 1}`}>
                <div className="proj-num">{p.n}</div>
                <div>
                  <div className="proj-cat">{p.cat}</div>
                  <div className="proj-title">{p.title}</div>
                  <div className="proj-desc">{p.desc}</div>
                  <ul className="proj-pts">{p.pts.map((pt, j) => <li key={j}>{pt}</li>)}</ul>
                  <div className="tech-tags">{p.tech.map(t => <span key={t} className="t-tag">{t}</span>)}</div>
                </div>
                <div className="proj-act">
                  {p.gh && <a href={p.gh} target="_blank" className="proj-gh" title="GitHub">↗</a>}
                  {p.bdg && <div className="proj-bdg" style={{ whiteSpace: "pre-line" }}>{p.bdg}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ══ CERTIFICATIONS ══ */}
      <section id="certifications" className="sec">
        <div className="s-inner">
          <div className="s-label reveal">Credentials & Achievements.</div>
          <h2 className="s-title reveal">Certifications <em>....</em></h2>
          <p className="reveal" style={{ color: "var(--silver)", fontSize: "0.95rem", lineHeight: 1.9, maxWidth: 560, marginBottom: "3rem", fontWeight: 300 }}>
            Professional certifications across enterprise planning, internship completions, and specialized training — each with a verified credential link.
          </p>
          <div className="cert-cats">
            {[
              {
                title: "Anaplan Certifications",
                items: [
                  { icon: "🏅", iss: "Anaplan · Official", nm: "Professional Model Builder", yr: "2024–25", href: "https://drive.google.com/file/d/1Rvc49gLac5j5G4CP7BBuYeC0-tc3YHKH/view" },
                  { icon: "🏅", iss: "Anaplan · Level 2", nm: "Level 2 Model Builder", yr: "2024–25", href: "https://drive.google.com/file/d/1cHi9yZrUD3NDjcsw0ywQlObo2SRcb6tR/view" },
                  { icon: "🏅", iss: "Anaplan · Level 1", nm: "Level 1 Model Builder", yr: "2024–25", href: "https://drive.google.com/file/d/1jlzYvxQIIempf2YeOiZj_jGI7MP5peFW/view" },
                  { icon: "📘", iss: "Anaplan · Training", nm: "The Anaplan Way", yr: "2024–25", href: "https://drive.google.com/file/d/1ZjZmF3rAnvUmNosuUPACr4vgG0-JA9H8/view" },
                ]
              },
            ].map((cat, ci) => (
              <div key={ci} className="reveal">
                <div className="cert-cat-title">{cat.title}</div>
                <div className="cert-grid">
                  {cat.items.map((c, j) => (
                    <TiltCard key={j} className={`cert-card reveal d${j + 1}`}>
                      <div className="cert-icon-lg">{c.icon}</div>
                      <div className="cert-iss">{c.iss}</div>
                      <div className="cert-nm">{c.nm}</div>
                      <div className="cert-foot">
                        <span className="cert-yr">{c.yr}</span>
                        <a href={c.href} className="cert-vw" target="_blank">View ↗</a>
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
                <iframe src="/Janhavi_R_Patil_Resume_2026.pdf" title="Resume Preview" width="100%" height="500px" style={{ border: "none", borderRadius: "4px", overflow: "hidden" }} />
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
                    <div style={{ fontSize: "0.86rem", color: "var(--off-white)" }}>Janhavi_R_Patil_Resume_2026.pdf</div>
                  </div>
                </a>
                <a href="/Janhavi_R_Patil_Resume_2026.pdf" target="_blank" className="r-btn glass">
                  <span className="r-btn-icon">👁️</span>
                  <div>
                    <div className="r-btn-label">View Online</div>
                    <div style={{ fontSize: "0.86rem", color: "var(--off-white)" }}>Open in browser</div>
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
              <TiltCard key={i} className={`edu-card reveal d${i + 1}`}>
                <div className="edu-yr">{e.yr}</div>
                <div className="edu-deg">{e.deg}</div>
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
            <a href="#" className="pub-btn">Read Paper ↗</a>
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
