// @ts-nocheck
import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────
   STYLES
───────────────────────────────────────────────────────────────── */
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#F6F1EA; --warm:#FDFAF5; --ink:#1A1A18; --muted:#78736A;
  --border:#E0D8CC; --card:#FFFFFF;
  --green:#1E3D30; --green2:#2D5442; --green3:#3D6B55;
  --gold:#C4853A; --gold2:#D99A55; --gold3:#F0C080;
  --rose:#8B3A52;
}
html{scroll-behavior:smooth}
body{font-family:'DM Sans',sans-serif;background:var(--bg);color:var(--ink);min-height:100vh}
a{text-decoration:none;color:inherit}
button{font-family:'DM Sans',sans-serif}

/* ── HAMBURGER NAV ── */
.nav{position:sticky;top:0;z-index:200;background:var(--green);height:64px;display:flex;align-items:center;justify-content:space-between;padding:0 48px}
.nav-logo{font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#fff;cursor:pointer;letter-spacing:-.3px;display:flex;flex-direction:column;line-height:1.1}
.nav-logo-sub{font-size:10px;font-weight:400;letter-spacing:3px;text-transform:uppercase;color:#8FC4A0;font-family:'DM Sans',sans-serif}
.nav-center{display:flex;gap:24px}
.nav-link{background:none;border:none;cursor:pointer;color:#A8C8B0;font-size:13px;font-weight:500;letter-spacing:.5px;text-transform:uppercase;transition:color .2s;padding:4px 0}
.nav-link:hover{color:#fff}
.nav-right-btns{display:flex;align-items:center;gap:10px}
.nav-join{background:var(--gold);border:none;color:#fff;padding:8px 20px;border-radius:4px;font-size:13px;font-weight:600;cursor:pointer;transition:background .2s}
.nav-join:hover{background:var(--gold2)}
.nav-signin{background:transparent;border:1.5px solid rgba(255,255,255,.25);color:#A8C8B0;padding:7px 18px;border-radius:4px;font-size:13px;font-weight:500;cursor:pointer;transition:all .2s}
.nav-signin:hover{border-color:#fff;color:#fff}
.user-pill{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border-radius:20px;padding:4px 14px 4px 5px}
.u-av{width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;flex-shrink:0}
.u-name{font-size:13px;font-weight:500;color:#fff}
.logout-btn{background:none;border:1px solid rgba(255,255,255,.2);border-radius:4px;padding:6px 12px;cursor:pointer;color:#A8C8B0;font-size:12px;transition:all .2s}
.logout-btn:hover{color:#fff;border-color:#fff}
.hamburger{display:none;flex-direction:column;gap:5px;background:none;border:none;cursor:pointer;padding:4px}
.hamburger span{display:block;width:22px;height:2px;background:#fff;border-radius:2px;transition:all .3s}
.mob-menu{display:none;position:fixed;top:64px;left:0;right:0;background:var(--green);z-index:199;padding:16px 0;border-top:1px solid rgba(255,255,255,.1);flex-direction:column}
.mob-menu.open{display:flex}
.mob-link{background:none;border:none;cursor:pointer;color:#A8C8B0;font-size:14px;font-weight:500;padding:12px 24px;text-align:left;letter-spacing:.5px;text-transform:uppercase;transition:color .2s;width:100%}
.mob-link:hover{color:#fff;background:rgba(255,255,255,.05)}
.mob-divider{height:1px;background:rgba(255,255,255,.1);margin:8px 0}

/* ── HERO ── */
.hero{background:var(--green);padding:88px 48px 100px;position:relative;overflow:hidden}
.hero::before{content:'';position:absolute;top:-100px;right:-100px;width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,rgba(196,133,58,.12) 0%,transparent 65%)}
.hero::after{content:'';position:absolute;bottom:-60px;left:30%;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle,rgba(143,196,160,.08) 0%,transparent 65%)}
.hero-eyebrow{display:inline-flex;align-items:center;gap:8px;background:rgba(143,196,160,.15);border:1px solid rgba(143,196,160,.25);color:#8FC4A0;font-size:11px;font-weight:700;letter-spacing:2.5px;text-transform:uppercase;padding:7px 16px;border-radius:2px;margin-bottom:24px}
.hero h1{font-family:'Playfair Display',serif;font-size:clamp(38px,5.5vw,70px);font-weight:900;color:#fff;line-height:1.05;max-width:700px;margin-bottom:20px}
.hero h1 em{font-style:italic;color:#8FC4A0}
.hero-desc{color:#A8C8B0;font-size:17px;font-weight:300;line-height:1.75;max-width:520px;margin-bottom:36px}
.hero-btns{display:flex;gap:14px;flex-wrap:wrap}
.btn-gold{background:var(--gold);border:none;color:#fff;padding:14px 30px;border-radius:4px;font-size:15px;font-weight:600;cursor:pointer;transition:background .2s}
.btn-gold:hover{background:var(--gold2)}
.btn-ghost{background:transparent;border:1.5px solid rgba(255,255,255,.28);color:#fff;padding:14px 30px;border-radius:4px;font-size:15px;font-weight:400;cursor:pointer;transition:border-color .2s}
.btn-ghost:hover{border-color:#fff}
.hero-bar{display:flex;gap:56px;margin-top:72px;padding-top:40px;border-top:1px solid rgba(255,255,255,.08)}
.hb-n{font-family:'Playfair Display',serif;font-size:34px;font-weight:700;color:#fff}
.hb-l{font-size:12px;color:#8FC4A0;font-weight:500;margin-top:3px;letter-spacing:.3px}

/* ── SECTIONS ── */
.section{padding:80px 48px}
.section-alt{background:var(--warm)}
.section-dark{background:var(--green)}
.stag{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:10px}
.stag-light{color:#8FC4A0}
.stitle{font-family:'Playfair Display',serif;font-size:36px;font-weight:700;color:var(--ink);line-height:1.15}
.stitle-light{color:#fff}
.ssub{color:var(--muted);font-size:15px;font-weight:300;line-height:1.7;max-width:500px;margin-top:10px}
.ssub-light{color:#A8C8B0}
.sdivider{width:44px;height:3px;background:var(--gold);border-radius:2px;margin-top:16px}
.sdivider-light{background:#8FC4A0}
.sec-head{margin-bottom:48px}

/* ── BLOG ── */
.blog-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:28px}
.bcard{background:var(--card);border-radius:10px;overflow:hidden;border:1px solid var(--border);cursor:pointer;transition:transform .22s,box-shadow .22s}
.bcard:hover{transform:translateY(-5px);box-shadow:0 20px 48px rgba(0,0,0,.1)}
.bcard-img{height:200px;display:flex;align-items:center;justify-content:center;font-size:56px;position:relative}
.bcard-body{padding:24px}
.btag{display:inline-block;font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:var(--gold);background:rgba(196,133,58,.1);padding:4px 10px;border-radius:2px;margin-bottom:12px}
.btitle{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;line-height:1.3;color:var(--ink);margin-bottom:10px}
.bexcerpt{font-size:13px;color:var(--muted);line-height:1.65;font-weight:300;margin-bottom:18px}
.bfooter{display:flex;align-items:center;justify-content:space-between}
.bauthor{display:flex;align-items:center;gap:8px}
.bav{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#fff}
.bname{font-size:12px;font-weight:500;color:var(--ink)}
.bdate{font-size:11px;color:var(--muted)}
.bcmt{font-size:12px;color:var(--muted);display:flex;align-items:center;gap:4px}

/* ── POST VIEW ── */
.post-wrap{max-width:860px;margin:0 auto;padding:72px 48px}
.back-btn{background:none;border:none;cursor:pointer;color:var(--gold);font-size:14px;font-weight:600;display:flex;align-items:center;gap:5px;margin-bottom:28px;padding:0;transition:color .2s}
.back-btn:hover{color:var(--gold2)}
.post-hero-band{background:var(--green);padding:56px 48px;margin:-72px -48px 52px;position:relative;overflow:hidden}
.post-hero-band::before{content:'';position:absolute;top:-80px;right:-80px;width:400px;height:400px;border-radius:50%;background:radial-gradient(circle,rgba(196,133,58,.1) 0%,transparent 70%)}
.post-hero-band .btag{background:rgba(143,196,160,.15);color:#8FC4A0}
.post-hero-band h1{font-family:'Playfair Display',serif;font-size:clamp(28px,4vw,50px);font-weight:900;color:#fff;line-height:1.1;max-width:700px;margin:16px 0 20px;position:relative;z-index:1}
.post-meta-row{display:flex;align-items:center;gap:16px;flex-wrap:wrap;position:relative;z-index:1}
.post-meta-row .bav{width:36px;height:36px;font-size:13px}
.post-meta-row .bname{color:#A8C8B0;font-size:14px}
.post-meta-row .bdate{color:#8FC4A0}
.post-body{font-size:16px;line-height:1.88;color:#2A2A25;font-weight:300;max-width:700px;margin-bottom:60px}
.post-body p{margin-bottom:20px}
.post-body h3{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:var(--ink);margin:32px 0 12px}
.post-body blockquote{border-left:3px solid var(--gold);padding-left:20px;margin:28px 0;font-style:italic;color:var(--muted);font-family:'Playfair Display',serif;font-size:19px;line-height:1.6}

/* ── COMMENTS ── */
.cmt-wrap{max-width:700px}
.cmt-head{padding-bottom:16px;border-bottom:1px solid var(--border);margin-bottom:22px}
.cmt-head h3{font-family:'Playfair Display',serif;font-size:22px;font-weight:700;color:var(--ink)}
.cmt-list{display:flex;flex-direction:column;gap:20px;margin-bottom:28px}
.cmt-item{display:flex;gap:10px}
.cav{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;flex-shrink:0}
.cmt-bubble{flex:1}
.cmt-row{display:flex;align-items:baseline;gap:6px;flex-wrap:wrap;margin-bottom:3px}
.cmt-user{font-size:13px;font-weight:600;color:var(--ink)}
.cmt-text{font-size:14px;color:#333;font-weight:300;line-height:1.55}
.cmt-time{font-size:11px;color:var(--muted)}
.cmt-empty{text-align:center;padding:28px;color:var(--muted);font-size:14px;font-weight:300;font-style:italic}
.cmt-input-area{display:flex;gap:10px;align-items:flex-start;padding-top:18px;border-top:1px solid var(--border)}
.cmt-input-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;color:#fff;flex-shrink:0;margin-top:4px}
.cmt-box-wrap{flex:1;display:flex;align-items:flex-end;gap:8px}
.cmt-box{flex:1;border:1.5px solid var(--border);border-radius:20px;padding:10px 16px;font-family:'DM Sans',sans-serif;font-size:14px;color:var(--ink);resize:none;min-height:42px;max-height:120px;outline:none;transition:border-color .2s;line-height:1.5;background:#fff}
.cmt-box:focus{border-color:var(--green)}
.cmt-post{background:none;border:none;cursor:pointer;color:var(--green2);font-size:13px;font-weight:700;padding:8px 4px;transition:color .2s;white-space:nowrap}
.cmt-post:hover{color:var(--gold)}
.cmt-post:disabled{color:var(--muted);cursor:default}
.login-cta-bar{background:rgba(30,61,48,.06);border:1px solid rgba(30,61,48,.12);border-radius:8px;padding:18px;text-align:center;font-size:14px;color:var(--muted);font-weight:300}
.login-cta-bar button{background:none;border:none;cursor:pointer;color:var(--green2);font-weight:600;font-size:14px;text-decoration:underline}

/* ── EVENTS ── */
.events-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px}
.ev-card{background:var(--card);border:1px solid var(--border);border-radius:10px;overflow:hidden;transition:border-color .2s,box-shadow .2s}
.ev-card:hover{border-color:var(--green3);box-shadow:0 8px 32px rgba(0,0,0,.08)}
.ev-top{background:var(--green);padding:28px 24px 24px;position:relative}
.ev-top::after{content:'';position:absolute;bottom:0;right:0;width:80px;height:80px;background:radial-gradient(circle,rgba(196,133,58,.15) 0%,transparent 70%)}
.ev-date-badge{background:var(--gold);color:#fff;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:5px 12px;border-radius:2px;display:inline-block;margin-bottom:12px}
.ev-title{font-family:'Playfair Display',serif;font-size:20px;font-weight:700;color:#fff;margin-bottom:6px}
.ev-type{font-size:12px;color:#8FC4A0;font-weight:500}
.ev-body{padding:20px 24px}
.ev-row{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--muted);margin-bottom:8px;font-weight:300}
.ev-row strong{color:var(--ink);font-weight:500}
.ev-desc{font-size:13px;color:var(--muted);line-height:1.6;font-weight:300;margin-bottom:18px}
.ev-register{background:var(--green);color:#fff;border:none;padding:10px 20px;border-radius:4px;font-size:13px;font-weight:600;cursor:pointer;transition:background .2s;display:inline-block}
.ev-register:hover{background:var(--green2)}
.ev-status{display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;letter-spacing:1px;text-transform:uppercase;padding:4px 10px;border-radius:2px}
.ev-upcoming{background:rgba(30,61,48,.1);color:var(--green)}
.ev-soon{background:rgba(196,133,58,.1);color:var(--gold)}

/* ── SERVICES ── */
.srv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:24px}
.srv-card{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:28px;transition:border-color .2s,transform .2s}
.srv-card:hover{border-color:var(--green3);transform:translateY(-3px)}
.srv-icon{width:52px;height:52px;border-radius:10px;background:rgba(30,61,48,.08);display:flex;align-items:center;justify-content:center;font-size:24px;margin-bottom:18px}
.srv-name{font-family:'Playfair Display',serif;font-size:18px;font-weight:700;color:var(--ink);margin-bottom:8px}
.srv-desc{font-size:13px;color:var(--muted);line-height:1.65;font-weight:300}

/* ── SUBMISSIONS ── */
.sub-band{display:grid;grid-template-columns:1fr 1fr;gap:64px;align-items:center}
.sub-visual{background:var(--green2);border-radius:12px;height:340px;display:flex;align-items:center;justify-content:center;font-size:72px;position:relative;overflow:hidden}
.sub-visual::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(255,255,255,.02) 40px,rgba(255,255,255,.02) 80px)}
.sub-steps{list-style:none;display:flex;flex-direction:column;gap:16px;margin:20px 0 28px}
.sub-step{display:flex;align-items:flex-start;gap:14px}
.sub-num{width:28px;height:28px;border-radius:50%;background:var(--gold);color:#fff;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px}
.sub-text{font-size:14px;color:#444;font-weight:300;line-height:1.55}
.sub-text strong{color:var(--ink);font-weight:600;display:block;margin-bottom:2px}
.btn-submit{display:inline-block;background:var(--gold);color:#fff;border:none;padding:13px 28px;border-radius:4px;font-size:15px;font-weight:600;cursor:pointer;transition:background .2s;text-decoration:none}
.btn-submit:hover{background:var(--gold2)}

/* ── MEMBERS ── */
.members-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:16px}
.member-card{background:var(--card);border:1px solid var(--border);border-radius:10px;padding:20px 16px;text-align:center;transition:border-color .2s}
.member-card:hover{border-color:var(--green3)}
.member-av{width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:20px;font-weight:700;color:#fff;margin:0 auto 12px}
.member-name{font-size:14px;font-weight:600;color:var(--ink);margin-bottom:3px}
.member-joined{font-size:11px;color:var(--muted);font-weight:300}
.no-members{text-align:center;padding:48px 20px;color:var(--muted);font-size:15px;font-weight:300}

/* ── ABOUT ── */
.about-grid{display:grid;grid-template-columns:1fr 1fr;gap:72px;align-items:center}
.about-img{background:var(--green);border-radius:12px;height:380px;display:flex;align-items:center;justify-content:center;font-size:72px;position:relative;overflow:hidden}
.about-img::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(45deg,transparent,transparent 40px,rgba(255,255,255,.02) 40px,rgba(255,255,255,.02) 80px)}
.val-list{list-style:none;display:flex;flex-direction:column;gap:18px;margin-top:24px}
.val-item{display:flex;gap:12px;align-items:flex-start}
.val-dot{width:8px;height:8px;border-radius:50%;background:var(--gold);flex-shrink:0;margin-top:7px}
.val-body{font-size:14px;line-height:1.55;color:#444;font-weight:300}
.val-body strong{color:var(--ink);font-weight:600;display:block;margin-bottom:2px}

/* ── CONNECT ── */
.connect-grid{display:grid;grid-template-columns:1fr 1fr;gap:64px;margin-top:48px}
.contact-items{display:flex;flex-direction:column;gap:24px}
.ci{display:flex;gap:14px;align-items:flex-start}
.ci-icon{width:44px;height:44px;border-radius:8px;background:rgba(143,196,160,.12);border:1px solid rgba(143,196,160,.2);display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0}
.ci-label{font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#8FC4A0;margin-bottom:3px}
.ci-val{font-size:14px;color:#fff;font-weight:400;line-height:1.5}
.ci-val a{color:#8FC4A0;text-decoration:underline}
.social-row{display:flex;gap:12px;margin-top:8px}
.social-btn{display:flex;align-items:center;gap:7px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:9px 16px;color:#A8C8B0;font-size:13px;font-weight:500;cursor:pointer;transition:all .2s;text-decoration:none}
.social-btn:hover{background:rgba(255,255,255,.14);color:#fff}
.connect-form{display:flex;flex-direction:column;gap:12px}
.cf-input,.cf-textarea{padding:12px 15px;border:1.5px solid rgba(255,255,255,.15);border-radius:5px;font-family:'DM Sans',sans-serif;font-size:14px;background:rgba(255,255,255,.07);color:#fff;outline:none;transition:border-color .2s;width:100%}
.cf-input::placeholder,.cf-textarea::placeholder{color:rgba(255,255,255,.32)}
.cf-input:focus,.cf-textarea:focus{border-color:#8FC4A0}
.cf-textarea{min-height:100px;resize:vertical}
.cf-submit{background:var(--gold);border:none;color:#fff;padding:13px;border-radius:4px;font-size:15px;font-weight:600;cursor:pointer;transition:background .2s;margin-top:4px}
.cf-submit:hover{background:var(--gold2)}

/* ── AUTH ── */
.auth-page{min-height:100vh;display:grid;grid-template-columns:1fr 1fr}
.auth-left{background:var(--green);padding:64px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}
.auth-left::before{content:'';position:absolute;top:-80px;right:-80px;width:380px;height:380px;border-radius:50%;background:radial-gradient(circle,rgba(196,133,58,.14) 0%,transparent 70%)}
.auth-left::after{content:'';position:absolute;bottom:-60px;left:-40px;width:280px;height:280px;border-radius:50%;background:radial-gradient(circle,rgba(143,196,160,.1) 0%,transparent 70%)}
.al-brand{font-family:'Playfair Display',serif;font-size:24px;font-weight:900;color:#fff;position:relative;z-index:1}
.al-brand span{color:#8FC4A0}
.al-mid{position:relative;z-index:1}
.al-mid h2{font-family:'Playfair Display',serif;font-size:clamp(26px,3vw,42px);font-weight:900;color:#fff;line-height:1.1;margin-bottom:14px}
.al-mid h2 em{font-style:italic;color:#8FC4A0}
.al-mid p{color:#A8C8B0;font-size:15px;font-weight:300;line-height:1.7;max-width:360px}
.al-stats{display:flex;gap:32px;position:relative;z-index:1}
.as-n{font-family:'Playfair Display',serif;font-size:28px;font-weight:700;color:#fff}
.as-l{font-size:12px;color:#8FC4A0;font-weight:500;margin-top:2px}
.auth-right{background:var(--warm);display:flex;align-items:center;justify-content:center;padding:64px 48px}
.auth-box{width:100%;max-width:400px}
.auth-box h3{font-family:'Playfair Display',serif;font-size:26px;font-weight:700;color:var(--ink);margin-bottom:6px}
.auth-box>p{color:var(--muted);font-size:14px;font-weight:300;margin-bottom:28px}
.auth-tabs{display:flex;border:1.5px solid var(--border);border-radius:6px;overflow:hidden;margin-bottom:24px}
.atab{flex:1;padding:10px;border:none;background:none;cursor:pointer;font-size:14px;font-weight:500;color:var(--muted);transition:all .2s}
.atab.active{background:var(--green);color:#fff}
.field{margin-bottom:14px}
.field label{display:block;font-size:11px;font-weight:700;letter-spacing:.6px;text-transform:uppercase;color:var(--muted);margin-bottom:6px}
.field input{width:100%;padding:12px 14px;border:1.5px solid var(--border);border-radius:5px;font-family:'DM Sans',sans-serif;font-size:14px;color:var(--ink);background:#fff;outline:none;transition:border-color .2s}
.field input:focus{border-color:var(--green)}
.field input.err{border-color:#E05252}
.err-msg{color:#E05252;font-size:12px;margin-top:5px}
.g-err{color:#E05252;font-size:13px;margin-bottom:12px}
.auth-submit{width:100%;padding:13px;border:none;border-radius:5px;background:var(--gold);color:#fff;font-size:15px;font-weight:600;cursor:pointer;transition:background .2s;margin-top:4px}
.auth-submit:hover{background:var(--gold2)}
.auth-submit:disabled{background:#ccc;cursor:not-allowed}
.auth-back{margin-top:18px;text-align:center}
.auth-back button{background:none;border:none;cursor:pointer;color:var(--muted);font-size:13px;text-decoration:underline}

/* ── FOOTER ── */
.footer{background:var(--ink);padding:48px}
.footer-top{display:grid;grid-template-columns:2fr 1fr 1fr;gap:48px;margin-bottom:40px;padding-bottom:40px;border-bottom:1px solid rgba(255,255,255,.1)}
.ft-brand{font-family:'Playfair Display',serif;font-size:20px;font-weight:900;color:#fff;margin-bottom:10px}
.ft-brand span{color:#8FC4A0}
.ft-tagline{font-size:14px;color:#666;font-weight:300;line-height:1.7;max-width:300px}
.ft-col h4{font-size:12px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#8FC4A0;margin-bottom:16px}
.ft-link{display:block;font-size:14px;color:#888;font-weight:300;margin-bottom:8px;cursor:pointer;background:none;border:none;text-align:left;transition:color .2s}
.ft-link:hover{color:#fff}
.ft-social{display:flex;gap:10px;margin-top:16px}
.ft-soc-btn{display:flex;align-items:center;gap:6px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.1);border-radius:5px;padding:8px 14px;color:#888;font-size:13px;transition:all .2s;text-decoration:none;cursor:pointer}
.ft-soc-btn:hover{background:rgba(255,255,255,.12);color:#fff}
.footer-bottom{display:flex;align-items:center;justify-content:space-between}
.ft-copy{font-size:13px;color:#555}

/* ── TOAST ── */
.toast{position:fixed;bottom:28px;right:28px;z-index:999;background:var(--green);color:#fff;padding:13px 22px;border-radius:6px;font-size:14px;font-weight:500;box-shadow:0 8px 32px rgba(0,0,0,.22);animation:slideUp .25s ease}
@keyframes slideUp{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}
.spinner{display:inline-block;width:14px;height:14px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .6s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}

/* ── RESPONSIVE ── */
@media(max-width:900px){
  .nav{padding:0 20px}
  .nav-center{display:none}
  .nav-right-btns .nav-signin,.nav-right-btns .nav-join{display:none}
  .hamburger{display:flex}
  .hero,.section{padding:56px 20px}
  .about-grid,.sub-band,.connect-grid{grid-template-columns:1fr;gap:36px}
  .footer-top{grid-template-columns:1fr;gap:32px}
  .footer-bottom{flex-direction:column;gap:10px;text-align:center}
  .post-wrap{padding:56px 20px}
  .post-hero-band{padding:44px 20px;margin:-56px -20px 44px}
  .auth-page{grid-template-columns:1fr}
  .auth-left{display:none}
  .hero-bar{gap:24px;flex-wrap:wrap}
  .footer{padding:36px 20px}
  .hero h1{font-size:clamp(34px,8vw,54px)}
}
@media(max-width:600px){
  .blog-grid,.events-grid,.srv-grid{grid-template-columns:1fr}
  .members-grid{grid-template-columns:repeat(2,1fr)}
  .initiatives-grid{grid-template-columns:1fr}
}
`;

/* ─────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────── */
const POSTS = [
  {
    id: 1, tag: "Society & Technology", emoji: "🌐", bg: "#1E3D30",
    title: "The Paradox of Connection",
    excerpt: "How Social Media Shapes the Modern Mind. Today's world, seeming more connected than ever before, is a deception under the actuality of loneliness.",
    author: "Angel Tiwari", date: "May 28, 2026", read: "4 min",
    body: [
      { t: "p", v: "How Social Media Shapes the Modern Mind. Today's world, seeming more connected than ever before, is a deception under the actuality of loneliness. Originally meant to bridge distances, social media has deviated from its true essence, blurring its primary purposes while serving the audience with isolation and aloofness." },
      { t: "p", v: "A simple scroll, a mere like, or a bare notification can affect a person's mental processes in the most profound way possible — far beyond what one can even imagine. We have created platforms that promise closeness but deliver comparison, that offer community but enforce performance." },
      { t: "h3", v: "The Illusion of Presence" },
      { t: "p", v: "We are present everywhere and nowhere at the same time. We attend events through phone screens. We comfort friends through heart emojis. We celebrate achievements with a double-tap. Each interaction feels like connection — and yet, at the end of the day, we sit alone in quiet rooms feeling more unseen than ever." },
      { t: "q", v: "The cruelest irony of our age is that we are drowning in connection and starving for belonging." },
      { t: "h3", v: "Reclaiming Authentic Conversation" },
      { t: "p", v: "At House of Voices, we believe the antidote is not to abandon technology but to consciously create spaces — like this one — where authentic voices matter more than curated personas. Where your unfinished thoughts are as welcome as your polished ones. Where you can speak without performing." },
      { t: "p", v: "The conversation we need is not happening in comment sections or story replies. It is happening when we slow down, look inward, and choose to be genuinely heard." },
    ]
  },
  {
    id: 2, tag: "Life & Reflection", emoji: "🕊️", bg: "#2D3A1E",
    title: "The Uncertainty of Life",
    excerpt: "It all starts with 'you never know', and there is nothing truer than this. There is one life and there is one moment.",
    author: "Angel Tiwari", date: "May 28, 2026", read: "3 min",
    body: [
      { t: "p", v: "It all starts with 'you never know', and there is nothing truer than this. There is one life and there is one moment — it all sums up in: there is no guarantee if you will see the next moment or not. I am unsure if I will be able to write this to its end, or if you will be able to read this to the end. And there is no more haunting thought than this uncertainty — but it is also the harshest truth to exist." },
      { t: "h3", v: "Living Inside the Unknown" },
      { t: "p", v: "Imagining the next morning on this earth after a soul leaves it is terrifying. We wake up each day and assume we will see the next one. We plan for years ahead — careers, marriages, milestones — as if the ground beneath us is guaranteed. But it isn't. And perhaps, that is exactly the point." },
      { t: "q", v: "Uncertainty is not the enemy of life. It is the very thing that makes each moment worth inhabiting fully." },
      { t: "h3", v: "The Freedom Inside Impermanence" },
      { t: "p", v: "When we truly accept that nothing is guaranteed, something remarkable happens. We stop postponing kindness. We stop waiting to be happy until conditions are perfect. We stop holding back love in fear of losing it — because we understand that loss was always part of the arrangement." },
      { t: "p", v: "The uncertainty of life is not a tragedy to survive. It is an invitation to be radically present in the life we already have." },
    ]
  },
  {
    id: 3, tag: "Freedom & Identity", emoji: "🦋", bg: "#3A1E2D",
    title: "Freedom",
    excerpt: "Freedom, to me, was just a mere word with some meaning I thought I understood rightly — until yesterday.",
    author: "Angel Tiwari", date: "May 28, 2026", read: "3 min",
    body: [
      { t: "p", v: "Freedom, to me, was just a mere word with some meaning I thought I understood rightly — until yesterday. So, what would you imagine of a woman: literate enough to serve as extremely high-skilled faculty at any institution of the world with the best of pay, but who wouldn't go for work and instead be a homemaker? With a filthy rich husband who loves her more than his own life. Two smart, intelligent kids who are good at everything. A mansion with cars parked outside." },
      { t: "p", v: "You would call her blessed, wouldn't you? Most would. I did too — until I sat with her long enough to hear what she couldn't say in polite company." },
      { t: "h3", v: "The Prison Without Bars" },
      { t: "p", v: "She told me she hadn't chosen any of it. Not the house. Not the role. Not the silence that was expected of her. Every comfort was real. Every cage was invisible. And the most suffocating part? Everyone around her saw only the gilded life and told her she was lucky." },
      { t: "q", v: "Freedom is not the absence of struggle. Sometimes it is the permission to struggle on your own terms." },
      { t: "h3", v: "What Freedom Actually Means" },
      { t: "p", v: "After that conversation, I understood: freedom is not money, not security, not privilege. It is the quiet right to be the author of your own story — to choose your burdens, your joys, and your direction. It is the space to be heard, not just seen. And for far too many of us, that space is what we are still fighting to find." },
    ]
  },
];

const EVENTS = [
  {
    id: 1, title: "Volunteer Meet", type: "Virtual Meet",
    date: "Date & Time TBD", badge: "Upcoming",
    desc: "Join fellow volunteers for an open conversation on how we can expand House of Voices' reach and create more impact in our community.",
    icon: "🤝", link: "https://houseeofvoices.wixsite.com/house-of-voices/event-details/volunteer-meet-2"
  },
  {
    id: 2, title: "Community Open Mic", type: "Virtual / In-Person",
    date: "June 2026 — Date TBD", badge: "Coming Soon",
    desc: "An open platform for community members to read their writings, share poems, or simply speak from the heart. All voices welcome.",
    icon: "🎙️", link: "#"
  },
];

const SERVICES = [
  { icon: "💬", name: "Community Conversations", desc: "Safe, moderated spaces to share experiences, feelings, and perspectives without judgment. Every voice matters here." },
  { icon: "✍️", name: "Written Submissions", desc: "Submit your essays, poems, stories, or reflections. Selected pieces are featured on our platform and shared with our community." },
  { icon: "🤝", name: "Volunteer Programme", desc: "Join our team of passionate volunteers who help facilitate discussions, moderate content, and grow the community." },
  { icon: "📖", name: "Blog & Storytelling", desc: "Regular blog posts exploring themes of connection, identity, freedom, mental health, and life — written by community members." },
];

/* ─────────────────────────────────────────────────────────────────
   STORAGE — localStorage (persists across page refreshes)
───────────────────────────────────────────────────────────────── */
const store = {
  get: (key) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } },
  set: (key, val) => { try { localStorage.setItem(key, JSON.stringify(val)); } catch {} },
};

/* ─────────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────────── */
const AV_COLORS = ["#1E3D30","#C4853A","#1A2E3D","#5B3A8A","#8B3A52","#3D4A1E","#3A2D1E","#1E3A4A"];
const getColor = (s) => AV_COLORS[s.split("").reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];
const ini = (name) => name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
const ago = (iso) => {
  const s = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  return `${Math.floor(s / 86400)}d ago`;
};

/* ─────────────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────────────── */
export default function App() {
  const [view, setView] = useState("home"); // home | post | auth
  const [user, setUser] = useState(() => store.get("hov_session"));
  const [activePost, setActivePost] = useState(null);
  const [comments, setComments] = useState({});
  const [members, setMembers] = useState(() => store.get("hov_members") || []);
  const [toast, setToast] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 3200); };

  // Load comments for all posts
  useEffect(() => {
    const loaded = {};
    POSTS.forEach(p => { loaded[p.id] = store.get(`hov_cmts_${p.id}`) || []; });
    setComments(loaded);
  }, []);

  const openPost = (post) => { setActivePost(post); setView("post"); setMenuOpen(false); window.scrollTo(0, 0); };
  const goHome = () => { setView("home"); setMenuOpen(false); window.scrollTo(0, 0); };
  const goAuth = () => { setView("auth"); setMenuOpen(false); window.scrollTo(0, 0); };

  const logout = () => {
    store.set("hov_session", null);
    setUser(null);
    setView("home");
    showToast("Logged out. See you soon! 👋");
  };

  const onAuth = (u) => {
    store.set("hov_session", u);
    setUser(u);
    const existing = store.get("hov_members") || [];
    if (!existing.find(m => m.email === u.email)) {
      const updated = [...existing, { username: u.username, email: u.email, color: u.color, joined: new Date().toISOString() }];
      store.set("hov_members", updated);
      setMembers(updated);
    }
    setView("home");
    showToast(`Welcome, ${u.username}! 🎉`);
  };

  const addComment = (postId, text) => {
    if (!user) return;
    const newCmt = { id: Date.now(), username: user.username, color: user.color, text, createdAt: new Date().toISOString() };
    const updated = [...(comments[postId] || []), newCmt];
    const newComments = { ...comments, [postId]: updated };
    setComments(newComments);
    store.set(`hov_cmts_${postId}`, updated);
  };

  const scrollTo = (id) => {
    setView("home");
    setMenuOpen(false);
    setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: "smooth" }); }, 80);
  };

  const navLinks = [["Blog", "blog"], ["Events", "events"], ["Services", "services"], ["Submit", "submissions"], ["Members", "members"], ["Connect", "connect"]];

  if (view === "auth") return <AuthScreen onAuth={onAuth} onBack={goHome} />;

  return (
    <>
      <style>{css}</style>

      {/* ── NAV ── */}
      <nav className="nav">
        <div className="nav-logo" onClick={goHome}>
          House of Voices
          <span className="nav-logo-sub">Community Initiative</span>
        </div>
        <div className="nav-center">
          {navLinks.map(([l, id]) => (
            <button className="nav-link" key={id} onClick={() => scrollTo(id)}>{l}</button>
          ))}
        </div>
        <div className="nav-right-btns">
          {user ? (
            <>
              <div className="user-pill">
                <div className="u-av" style={{ background: user.color }}>{ini(user.username)}</div>
                <span className="u-name">{user.username}</span>
              </div>
              <button className="logout-btn" onClick={logout}>Log out</button>
            </>
          ) : (
            <>
              <button className="nav-signin" onClick={goAuth}>Sign In</button>
              <button className="nav-join" onClick={goAuth}>Join Free</button>
            </>
          )}
          <button className="hamburger" onClick={() => setMenuOpen(o => !o)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`mob-menu ${menuOpen ? "open" : ""}`}>
        {navLinks.map(([l, id]) => (
          <button className="mob-link" key={id} onClick={() => scrollTo(id)}>{l}</button>
        ))}
        <div className="mob-divider" />
        {user ? (
          <button className="mob-link" onClick={logout}>Log Out ({user.username})</button>
        ) : (
          <button className="mob-link" onClick={goAuth}>Sign In / Join Free</button>
        )}
      </div>

      {view === "post" && activePost ? (
        /* ── POST VIEW ── */
        <div className="post-wrap">
          <button className="back-btn" onClick={goHome}>← Back to Blog</button>
          <div className="post-hero-band">
            <span className="btag">{activePost.tag}</span>
            <h1>{activePost.title}</h1>
            <div className="post-meta-row">
              <div className="bav" style={{ background: getColor(activePost.author) }}>{ini(activePost.author)}</div>
              <span className="bname">{activePost.author}</span>
              <span className="bdate">{activePost.date} · {activePost.read} read</span>
            </div>
          </div>
          <div className="post-body">
            {activePost.body.map((b, i) => {
              if (b.t === "p") return <p key={i}>{b.v}</p>;
              if (b.t === "h3") return <h3 key={i}>{b.v}</h3>;
              if (b.t === "q") return <blockquote key={i}>{b.v}</blockquote>;
              return null;
            })}
          </div>
          <Comments
            postId={activePost.id}
            comments={comments[activePost.id] || []}
            user={user}
            onAdd={(text) => addComment(activePost.id, text)}
            onLoginClick={goAuth}
          />
        </div>
      ) : (
        <>
          {/* ── HERO ── */}
          <section className="hero">
            <div className="hero-eyebrow">🌿 A Space for Authentic Conversations</div>
            <h1>Where Every <em>Voice</em> Finds Its Place</h1>
            <p className="hero-desc">House of Voices is a community initiative built on openness, empathy, and the belief that sharing your authentic self is an act of courage worth celebrating.</p>
            <div className="hero-btns">
              <button className="btn-gold" onClick={() => scrollTo("blog")}>Read the Blog</button>
              <button className="btn-ghost" onClick={goAuth}>Join the Community</button>
            </div>
            <div className="hero-bar">
              {[["Active", "Community"], ["3", "Blog Posts"], ["Indore", "Based In"], ["Open", "For All"]].map(([n, l]) => (
                <div key={l}><div className="hb-n">{n}</div><div className="hb-l">{l}</div></div>
              ))}
            </div>
          </section>

          {/* ── BLOG ── */}
          <section className="section" id="blog">
            <div className="sec-head">
              <div className="stag">From the Community</div>
              <h2 className="stitle">Latest Blog Posts</h2>
              <p className="ssub">Authentic stories, reflections, and perspectives written by our community members.</p>
              <div className="sdivider" />
            </div>
            <div className="blog-grid">
              {POSTS.map(post => (
                <div className="bcard" key={post.id} onClick={() => openPost(post)}>
                  <div className="bcard-img" style={{ background: post.bg }}>
                    <span>{post.emoji}</span>
                  </div>
                  <div className="bcard-body">
                    <span className="btag">{post.tag}</span>
                    <h3 className="btitle">{post.title}</h3>
                    <p className="bexcerpt">{post.excerpt}</p>
                    <div className="bfooter">
                      <div className="bauthor">
                        <div className="bav" style={{ background: getColor(post.author) }}>{ini(post.author)}</div>
                        <div>
                          <div className="bname">{post.author}</div>
                          <div className="bdate">{post.date} · {post.read} read</div>
                        </div>
                      </div>
                      <span className="bcmt">💬 {(comments[post.id] || []).length}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── EVENTS ── */}
          <section className="section section-alt" id="events">
            <div className="sec-head">
              <div className="stag">What's Happening</div>
              <h2 className="stitle">Upcoming Events</h2>
              <p className="ssub">Join us for conversations, volunteering, and community gatherings — online and in person.</p>
              <div className="sdivider" />
            </div>
            <div className="events-grid">
              {EVENTS.map(ev => (
                <div className="ev-card" key={ev.id}>
                  <div className="ev-top">
                    <div className="ev-date-badge">{ev.badge}</div>
                    <div className="ev-title">{ev.icon} {ev.title}</div>
                    <div className="ev-type">{ev.type}</div>
                  </div>
                  <div className="ev-body">
                    <div className="ev-row">📅 <strong>{ev.date}</strong></div>
                    <p className="ev-desc">{ev.desc}</p>
                    <a className="ev-register" href={ev.link} target="_blank" rel="noreferrer">Register Now →</a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── SERVICES ── */}
          <section className="section" id="services">
            <div className="sec-head">
              <div className="stag">What We Offer</div>
              <h2 className="stitle">Services & Programmes</h2>
              <p className="ssub">Everything we do is designed to give people a platform to be genuinely heard.</p>
              <div className="sdivider" />
            </div>
            <div className="srv-grid">
              {SERVICES.map(s => (
                <div className="srv-card" key={s.name}>
                  <div className="srv-icon">{s.icon}</div>
                  <div className="srv-name">{s.name}</div>
                  <p className="srv-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── SUBMISSIONS ── */}
          <section className="section section-alt" id="submissions">
            <div className="sub-band">
              <div className="sub-visual"><span style={{ position: "relative", zIndex: 1 }}>✍️</span></div>
              <div>
                <div className="stag">Your Words Matter</div>
                <h2 className="stitle">Submit Your Writing</h2>
                <div className="sdivider" style={{ marginBottom: 18 }} />
                <p style={{ color: "var(--muted)", fontSize: 15, fontWeight: 300, lineHeight: 1.7, marginBottom: 8 }}>
                  We encourage written submissions that capture authentic experiences and insights from our community members. Your piece may be featured on House of Voices.
                </p>
                <ul className="sub-steps">
                  {[
                    ["Write your piece", "Essays, poems, reflections, short stories — all forms welcome."],
                    ["Submit via the form", "Fill out our simple Google Form with your submission."],
                    ["We review & reach out", "Selected pieces are featured with your permission."],
                  ].map(([t, d], i) => (
                    <li className="sub-step" key={i}>
                      <div className="sub-num">{i + 1}</div>
                      <div className="sub-text"><strong>{t}</strong>{d}</div>
                    </li>
                  ))}
                </ul>
                <a className="btn-submit" href="https://forms.gle/WbLgWo7kfxNCredR6" target="_blank" rel="noreferrer">
                  Submit Your Piece →
                </a>
              </div>
            </div>
          </section>

          {/* ── MEMBERS ── */}
          <section className="section" id="members">
            <div className="sec-head">
              <div className="stag">Our Community</div>
              <h2 className="stitle">Community Members</h2>
              <p className="ssub">People who have joined the House of Voices family. Every voice adds to ours.</p>
              <div className="sdivider" />
            </div>
            {members.length === 0 ? (
              <div className="no-members">
                <p style={{ fontSize: 32, marginBottom: 12 }}>🌱</p>
                <p>No members yet — be the first to <button onClick={goAuth} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--green2)", fontWeight: 600, fontSize: 15, textDecoration: "underline" }}>join the community</button>!</p>
              </div>
            ) : (
              <div className="members-grid">
                {members.map(m => (
                  <div className="member-card" key={m.email}>
                    <div className="member-av" style={{ background: m.color }}>{ini(m.username)}</div>
                    <div className="member-name">{m.username}</div>
                    <div className="member-joined">Joined {ago(m.joined)}</div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* ── ABOUT ── */}
          <section className="section section-alt">
            <div className="about-grid">
              <div className="about-img"><span style={{ position: "relative", zIndex: 1 }}>🏡</span></div>
              <div>
                <div className="stag">Who We Are</div>
                <h2 className="stitle">A space built on authentic voices</h2>
                <div className="sdivider" style={{ marginBottom: 18 }} />
                <p style={{ color: "var(--muted)", fontSize: 15, fontWeight: 300, lineHeight: 1.7 }}>
                  House of Voices is a community initiative from Indore, Madhya Pradesh, built to give people a safe, nurturing environment to express their feelings and experiences openly. We believe every voice deserves to be heard.
                </p>
                <ul className="val-list">
                  {[
                    ["Authenticity", "We celebrate real, unfiltered voices over polished personas."],
                    ["Inclusivity", "Every background, every story, every perspective is welcome here."],
                    ["Empathy", "We listen to understand, not to respond — and we mean it."],
                  ].map(([t, d]) => (
                    <li className="val-item" key={t}>
                      <div className="val-dot" />
                      <div className="val-body"><strong>{t}</strong>{d}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* ── CONNECT ── */}
          <section className="section section-dark" id="connect">
            <div className="sec-head">
              <div className="stag stag-light">Get In Touch</div>
              <h2 className="stitle stitle-light">Connect with Us</h2>
              <p className="ssub ssub-light">Have a question, idea, or just want to say hello? We'd love to hear from you.</p>
              <div className="sdivider sdivider-light" />
            </div>
            <div className="connect-grid">
              <div className="contact-items">
                {[
                  ["📧", "Email", <a href="mailto:houseeofvoices@gmail.com">houseeofvoices@gmail.com</a>],
                  ["📞", "Phone", "+91 6261817820"],
                  ["📍", "Address", "165, Shalimar Swayam, Bungalow Enclave, Bhangarh, Indore, Madhya Pradesh 453555, India"],
                ].map(([icon, label, val]) => (
                  <div className="ci" key={label}>
                    <div className="ci-icon">{icon}</div>
                    <div>
                      <div className="ci-label">{label}</div>
                      <div className="ci-val">{val}</div>
                    </div>
                  </div>
                ))}
                <div>
                  <div className="ci-label" style={{ color: "#8FC4A0", fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", marginBottom: 10 }}>Follow Us</div>
                  <div className="social-row">
                    <a className="social-btn" href="https://www.linkedin.com/company/houseofvoices/" target="_blank" rel="noreferrer">
                      <span>in</span> LinkedIn
                    </a>
                    <a className="social-btn" href="https://www.instagram.com/houseeofvoices" target="_blank" rel="noreferrer">
                      <span>📷</span> Instagram
                    </a>
                  </div>
                </div>
              </div>
              <ContactForm onToast={showToast} />
            </div>
          </section>
        </>
      )}

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-top">
          <div>
            <div className="ft-brand">House of <span>Voices</span></div>
            <p className="ft-tagline">A nurturing environment for individuals to express their feelings and experiences openly. Indore, Madhya Pradesh, India.</p>
            <div className="ft-social">
              <a className="ft-soc-btn" href="https://www.linkedin.com/company/houseofvoices/" target="_blank" rel="noreferrer">in LinkedIn</a>
              <a className="ft-soc-btn" href="https://www.instagram.com/houseeofvoices" target="_blank" rel="noreferrer">📷 Instagram</a>
            </div>
          </div>
          <div>
            <h4>Explore</h4>
            {[["Blog", "blog"], ["Events", "events"], ["Services", "services"], ["Members", "members"]].map(([l, id]) => (
              <button className="ft-link" key={id} onClick={() => scrollTo(id)}>{l}</button>
            ))}
          </div>
          <div>
            <h4>Get Involved</h4>
            <a className="ft-link" href="https://forms.gle/WbLgWo7kfxNCredR6" target="_blank" rel="noreferrer" style={{ display: "block" }}>Submit Your Writing</a>
            <button className="ft-link" onClick={() => scrollTo("events")}>Upcoming Events</button>
            <button className="ft-link" onClick={goAuth}>Join the Community</button>
            <button className="ft-link" onClick={() => scrollTo("connect")}>Contact Us</button>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="ft-copy">© 2026 House of Voices. Made with ❤️ in Indore.</span>
          <span className="ft-copy">houseeofvoices@gmail.com · +91 6261817820</span>
        </div>
      </footer>

      {toast && <div className="toast">{toast}</div>}
    </>
  );
}

/* ─────────────────────────────────────────────────────────────────
   COMMENTS COMPONENT
───────────────────────────────────────────────────────────────── */
function Comments({ postId, comments, user, onAdd, onLoginClick }) {
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);

  const submit = async () => {
    if (!text.trim() || posting) return;
    setPosting(true);
    onAdd(text.trim());
    setText("");
    setPosting(false);
  };

  return (
    <div className="cmt-wrap">
      <div className="cmt-head">
        <h3>{comments.length} {comments.length === 1 ? "Comment" : "Comments"}</h3>
      </div>
      {comments.length === 0 ? (
        <div className="cmt-empty">No comments yet — be the first to share your perspective!</div>
      ) : (
        <div className="cmt-list">
          {comments.map(c => (
            <div className="cmt-item" key={c.id}>
              <div className="cav" style={{ background: c.color }}>{ini(c.username)}</div>
              <div className="cmt-bubble">
                <div className="cmt-row">
                  <span className="cmt-user">{c.username}</span>
                  <span className="cmt-text">{c.text}</span>
                </div>
                <span className="cmt-time">{ago(c.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      {user ? (
        <div className="cmt-input-area">
          <div className="cmt-input-av" style={{ background: user.color }}>{ini(user.username)}</div>
          <div className="cmt-box-wrap">
            <textarea
              className="cmt-box"
              placeholder="Share your thoughts…"
              value={text}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); submit(); } }}
              rows={1}
            />
            <button className="cmt-post" onClick={submit} disabled={!text.trim() || posting}>
              {posting ? <span className="spinner" /> : "Post"}
            </button>
          </div>
        </div>
      ) : (
        <div className="login-cta-bar">
          <button onClick={onLoginClick}>Sign in</button> to share your perspective on this post.
        </div>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   CONTACT FORM
───────────────────────────────────────────────────────────────── */
function ContactForm({ onToast }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const f = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }));
  const submit = () => {
    if (!form.name.trim() || !form.message.trim()) return;
    window.location.href = `mailto:houseeofvoices@gmail.com?subject=Message from ${form.name}&body=${encodeURIComponent(form.message)}`;
    setForm({ name: "", email: "", message: "" });
    onToast("✓ Opening your email app to send the message!");
  };
  return (
    <div className="connect-form">
      <input className="cf-input" placeholder="Your name" value={form.name} onChange={f("name")} />
      <input className="cf-input" placeholder="Your email" type="email" value={form.email} onChange={f("email")} />
      <textarea className="cf-textarea" placeholder="Your message…" value={form.message} onChange={f("message")} />
      <button className="cf-submit" onClick={submit}>Send Message</button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   AUTH SCREEN
───────────────────────────────────────────────────────────────── */
function AuthScreen({ onAuth, onBack }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [globalErr, setGlobalErr] = useState("");
  const [loading, setLoading] = useState(false);

  const f = (k) => (e) => { setForm(p => ({ ...p, [k]: e.target.value })); setErrors(p => ({ ...p, [k]: "" })); setGlobalErr(""); };

  const validate = () => {
    const e = {};
    if (mode === "signup" && !form.username.trim()) e.username = "Username is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 6) e.password = "Minimum 6 characters";
    if (mode === "signup" && form.password !== form.confirm) e.confirm = "Passwords don't match";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    const users = store.get("hov_users") || [];

    if (mode === "signup") {
      if (users.find(u => u.email.toLowerCase() === form.email.toLowerCase())) {
        setGlobalErr("An account with this email already exists."); setLoading(false); return;
      }
      if (users.find(u => u.username.toLowerCase() === form.username.toLowerCase())) {
        setGlobalErr("That username is already taken."); setLoading(false); return;
      }
      const newUser = { username: form.username.trim(), email: form.email.toLowerCase().trim(), password: form.password, color: getColor(form.username), joined: new Date().toISOString() };
      store.set("hov_users", [...users, newUser]);
      onAuth({ username: newUser.username, email: newUser.email, color: newUser.color });
    } else {
      const found = users.find(u => u.email.toLowerCase() === form.email.toLowerCase() && u.password === form.password);
      if (!found) { setGlobalErr("Incorrect email or password."); setLoading(false); return; }
      onAuth({ username: found.username, email: found.email, color: found.color });
    }
    setLoading(false);
  };

  return (
    <>
      <style>{css}</style>
      <div className="auth-page">
        <div className="auth-left">
          <div className="al-brand">House of <span>Voices</span></div>
          <div className="al-mid">
            <h2>Join a community that <em>truly listens</em></h2>
            <p>Sign up to read daily blogs, share your perspective through comments, and stay connected with everything happening at House of Voices.</p>
          </div>
          <div className="al-stats">
            {[["Open", "Community"], ["Indore", "Based In"], ["Free", "Always"]].map(([n, l]) => (
              <div key={l}><div className="as-n">{n}</div><div className="as-l">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="auth-right">
          <div className="auth-box">
            <h3>{mode === "login" ? "Welcome back" : "Join House of Voices"}</h3>
            <p>{mode === "login" ? "Sign in to read and comment on community posts." : "Create your free account in under a minute."}</p>
            <div className="auth-tabs">
              <button className={`atab ${mode === "login" ? "active" : ""}`} onClick={() => { setMode("login"); setErrors({}); setGlobalErr(""); }}>Sign In</button>
              <button className={`atab ${mode === "signup" ? "active" : ""}`} onClick={() => { setMode("signup"); setErrors({}); setGlobalErr(""); }}>Create Account</button>
            </div>
            {mode === "signup" && (
              <div className="field">
                <label>Username</label>
                <input className={errors.username ? "err" : ""} placeholder="e.g. AngelTiwari" value={form.username} onChange={f("username")} />
                {errors.username && <div className="err-msg">{errors.username}</div>}
              </div>
            )}
            <div className="field">
              <label>Email</label>
              <input className={errors.email ? "err" : ""} type="email" placeholder="you@example.com" value={form.email} onChange={f("email")} />
              {errors.email && <div className="err-msg">{errors.email}</div>}
            </div>
            <div className="field">
              <label>Password</label>
              <input className={errors.password ? "err" : ""} type="password" placeholder="••••••••" value={form.password} onChange={f("password")} />
              {errors.password && <div className="err-msg">{errors.password}</div>}
            </div>
            {mode === "signup" && (
              <div className="field">
                <label>Confirm Password</label>
                <input className={errors.confirm ? "err" : ""} type="password" placeholder="••••••••" value={form.confirm} onChange={f("confirm")} />
                {errors.confirm && <div className="err-msg">{errors.confirm}</div>}
              </div>
            )}
            {globalErr && <div className="g-err">{globalErr}</div>}
            <button className="auth-submit" onClick={submit} disabled={loading}>
              {loading ? <span className="spinner" /> : mode === "login" ? "Sign In →" : "Create Account →"}
            </button>
            <div className="auth-back">
              <button onClick={onBack}>← Back to site</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}