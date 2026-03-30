import { useState, useEffect, useRef } from "react";

// ─── THEME ────────────────────────────────────────────────────────
const C = {
  bg:"#07070f", card:"#0f0f1c", alt:"#15152a",
  accent:"#ff3b5c", blue:"#3b82f6", green:"#22c55e",
  yellow:"#facc15", purple:"#a855f7", orange:"#f97316",
  gold:"#f59e0b", teal:"#06b6d4",
  text:"#f0f0f8", muted:"#54546e", border:"#1a1a2e",
};

// ─── MONETIZATION CONFIG ──────────────────────────────────────────
const PLANS = {
  free:    { id:"free",    name:"Free",          icon:"🆓", color:"#54546e", price:0,     yearly:0,     freeVideos:3,  aiGen:1,  badge:null },
  monthly: { id:"monthly", name:"Pro Monthly",   icon:"⭐", color:"#3b82f6", price:4.99,  yearly:null,  freeVideos:999,aiGen:30, badge:"POPULAR" },
  yearly:  { id:"yearly",  name:"Pro Yearly",    icon:"👑", color:"#f59e0b", price:39.99, yearly:39.99, freeVideos:999,aiGen:999,badge:"BEST VALUE", monthly:"3.33" },
};

const COIN_PACKS = [
  { id:"c50",   coins:50,   bonus:0,   price:0.99, label:"Starter",    icon:"🪙", color:"#54546e" },
  { id:"c200",  coins:200,  bonus:20,  price:2.99, label:"Popular",    icon:"💰", color:"#3b82f6", tag:"POPULAR" },
  { id:"c500",  coins:500,  bonus:75,  price:5.99, label:"Value",      icon:"💎", color:"#f59e0b", tag:"BEST VALUE" },
  { id:"c1200", coins:1200, bonus:300, price:9.99, label:"Pro Bundle", icon:"🏆", color:"#a855f7" },
];

const EARN_ACTIONS = [
  { label:"Complete a lesson",    coins:5,   icon:"📚", desc:"Per lesson completed" },
  { label:"Watch full video",     coins:10,  icon:"▶️",  desc:"Watch without skipping" },
  { label:"Perfect quiz score",   coins:15,  icon:"🎯", desc:"All questions correct" },
  { label:"Daily login",          coins:3,   icon:"☀️",  desc:"Log in each day" },
  { label:"7-day streak",         coins:50,  icon:"🔥", desc:"Bonus every 7 days" },
  { label:"Invite a friend",      coins:100, icon:"👥", desc:"When they sign up" },
  { label:"Rate the app",         coins:25,  icon:"⭐", desc:"Leave a review" },
  { label:"Complete a course",    coins:200, icon:"🎓", desc:"Finish any paid course" },
];

const COURSES = [
  { id:"c1", title:"Business English Pro",      level:"intermediate", instructor:"Dr. Sarah Mitchell", avatar:"👩‍🏫", price:29,  coins:500, lessons:24, hours:"6h",  rating:4.9, students:2840, cert:true, pro:false, emoji:"💼", color:"#3b82f6",
    desc:"Master professional English for meetings, emails, and presentations.",
    topics:["Business Vocabulary","Email Writing","Presentation Skills","Negotiation Language","Meeting Phrases","Professional Tone"] },
  { id:"c2", title:"IELTS Complete Prep",        level:"advanced",     instructor:"Prof. James Carter", avatar:"👨‍🏫", price:49,  coins:900, lessons:36, hours:"12h", rating:4.8, students:5120, cert:true, pro:true,  emoji:"🎓", color:"#ff3b5c",
    desc:"Full IELTS preparation: Reading, Writing, Listening & Speaking modules.",
    topics:["Reading Strategies","Academic Writing","Listening Practice","Speaking Band 7+","Mock Tests","Exam Tactics"] },
  { id:"c3", title:"Everyday Conversations",     level:"beginner",     instructor:"Emma Thompson",     avatar:"👩‍💼", price:19,  coins:350, lessons:18, hours:"4h",  rating:4.7, students:8930, cert:true, pro:false, emoji:"💬", color:"#22c55e",
    desc:"Speak naturally in everyday English situations starting from day one.",
    topics:["Greetings & Introductions","Shopping & Dining","Asking Directions","Making Plans","Expressing Opinions","Small Talk"] },
  { id:"c4", title:"American Accent Training",   level:"intermediate", instructor:"Dr. Lisa Park",     avatar:"👩‍🔬", price:39,  coins:700, lessons:30, hours:"8h",  rating:4.9, students:3670, cert:true, pro:true,  emoji:"🗣️", color:"#a855f7",
    desc:"Reduce accent and speak with clear, natural American English pronunciation.",
    topics:["Vowel Sounds","Consonant Clusters","Word Stress","Intonation Patterns","Connected Speech","Rhythm & Flow"] },
  { id:"c5", title:"English for Travel",         level:"beginner",     instructor:"Carlos Rivera",     avatar:"👨‍✈️", price:15,  coins:250, lessons:14, hours:"3h",  rating:4.6, students:11200,cert:true, pro:false, emoji:"✈️", color:"#f97316",
    desc:"Travel confidently in English-speaking countries with practical phrases.",
    topics:["At the Airport","Hotel Check-in","Restaurant Ordering","Emergency Phrases","Shopping Abroad","Cultural Tips"] },
];

const VIDEO_LESSONS = [
  { id:"vl1", title:"5 Power Greetings", level:"beginner", category:"conversation", duration:"0:45", creator:"EnglishTok", creatorAvatar:"🎓", likes:312, color:"#ff3b5c", pro:false, desc:"Master 5 essential English greetings.", bg:"linear-gradient(160deg,#1a0510,#2d0a20,#0a0215)", slides:[
    { type:"intro",   emoji:"👋", title:"5 Power Greetings", subtitle:"Speak English from day one!", accent:"#ff3b5c" },
    { type:"word",    emoji:"😊", word:"Hey!", phonetic:"/heɪ/", meaning:"Casual hello for friends", example:"Hey! How are you doing today?", tip:"For close friends only", accent:"#ff3b5c" },
    { type:"word",    emoji:"🤝", word:"Nice to meet you", phonetic:"/naɪs tə miːt juː/", meaning:"First-time introduction", example:"Hi, I'm Sara. Nice to meet you!", tip:"Always smile when saying this!", accent:"#f97316" },
    { type:"quiz",    question:"Which is the most FORMAL greeting?", options:["Hey!","What's up?","How do you do?","Good morning!"], answer:2, accent:"#ff3b5c" },
    { type:"outro",   emoji:"🏆", title:"Amazing work!", subtitle:"You earned 10 coins! 🪙", accent:"#ff3b5c" },
  ]},
  { id:"vl2", title:"Present Perfect Mastery", level:"intermediate", category:"grammar", duration:"1:00", creator:"EnglishTok", creatorAvatar:"🎓", likes:241, color:"#3b82f6", pro:false, desc:"Crack the Present Perfect tense visually.", bg:"linear-gradient(160deg,#050d1a,#0a1830,#050a15)", slides:[
    { type:"intro",   emoji:"⏰", title:"Present Perfect", subtitle:"Past → Still matters NOW!", accent:"#3b82f6" },
    { type:"concept", emoji:"🔗", headline:"The Formula", formula:"have / has  +  past participle", note:"Connects PAST action to PRESENT moment", accent:"#3b82f6" },
    { type:"word",    emoji:"✈️", word:"I have visited Paris", phonetic:"", meaning:"Visited at some past time — relevant now", example:"I have visited Paris twice.", tip:"Don't say WHEN — use simple past for that", accent:"#06b6d4" },
    { type:"quiz",    question:"Which uses Present Perfect correctly?", options:["I have seen him yesterday","I have seen him before","I seen him","I seeing him"], answer:1, accent:"#3b82f6" },
    { type:"outro",   emoji:"⭐", title:"Grammar unlocked!", subtitle:"+10 coins added to your wallet! 🪙", accent:"#3b82f6" },
  ]},
  { id:"vl3", title:"10 Emotion Words", level:"intermediate", category:"vocabulary", duration:"0:50", creator:"EnglishTok", creatorAvatar:"🎓", likes:198, color:"#a855f7", pro:true, desc:"Express feelings precisely with power words.", bg:"linear-gradient(160deg,#100518,#1a0828,#080310)", slides:[
    { type:"intro",   emoji:"🎭", title:"10 Emotion Words", subtitle:"Say exactly how you feel!", accent:"#a855f7" },
    { type:"word",    emoji:"😤", word:"Frustrated", phonetic:"/frʌˈstreɪtɪd/", meaning:"Annoyed because something isn't working", example:"I'm frustrated that the internet is slow.", tip:"Stronger than 'annoyed', milder than 'angry'", accent:"#f97316" },
    { type:"word",    emoji:"✨", word:"Elated", phonetic:"/ɪˈleɪtɪd/", meaning:"Extremely happy and excited", example:"She was elated when she got the job!", tip:"Much stronger than 'happy'", accent:"#facc15" },
    { type:"quiz",    question:"'I'm ___ about my upcoming exam' — best fit?", options:["Elated","Apprehensive","Melancholy","Frustrated"], answer:1, accent:"#a855f7" },
    { type:"outro",   emoji:"🎭", title:"Emotions mastered!", subtitle:"Pro lesson complete! +15 coins 🪙", accent:"#a855f7" },
  ]},
  { id:"vl4", title:"Business Email Writing", level:"advanced", category:"vocabulary", duration:"1:10", creator:"EnglishTok Pro", creatorAvatar:"💼", likes:445, color:"#f59e0b", pro:true, desc:"Write professional emails that get responses.", bg:"linear-gradient(160deg,#140d00,#1f1500,#0a0800)", slides:[
    { type:"intro",   emoji:"📧", title:"Business Emails", subtitle:"Professional English that works!", accent:"#f59e0b" },
    { type:"word",    emoji:"✍️", word:"I am writing to enquire…", phonetic:"", meaning:"Formal opening for information requests", example:"I am writing to enquire about your services.", tip:"Use 'enquire' not 'ask' in formal emails", accent:"#f59e0b" },
    { type:"concept", emoji:"📋", headline:"Email Structure", formula:"Subject → Greeting → Purpose → Detail → CTA → Sign-off", note:"Every professional email follows this formula", accent:"#f97316" },
    { type:"quiz",    question:"Best subject line for a job application?", options:["Job!!!","Application for Marketing Manager – Sara Ahmed","Hello","Need Job"], answer:1, accent:"#f59e0b" },
    { type:"outro",   emoji:"📧", title:"Email Pro!", subtitle:"Business mastered! +15 coins 🪙", accent:"#f59e0b" },
  ]},
  { id:"vl5", title:"Advanced Connectors", level:"advanced", category:"grammar", duration:"1:00", creator:"EnglishTok", creatorAvatar:"🎓", likes:143, color:"#facc15", pro:false, desc:"Level up your writing with powerful linking words.", bg:"linear-gradient(160deg,#100d00,#1a1500,#0a0800)", slides:[
    { type:"intro",   emoji:"🔗", title:"Advanced Connectors", subtitle:"Sound fluent instantly!", accent:"#facc15" },
    { type:"word",    emoji:"↔️", word:"Nevertheless", phonetic:"/ˌnevərðəˈles/", meaning:"Despite that / however", example:"It was raining. Nevertheless, we went out.", tip:"More formal than 'but' or 'however'", accent:"#facc15" },
    { type:"word",    emoji:"✅", word:"Consequently", phonetic:"/ˈkɒnsɪkwəntli/", meaning:"As a result / therefore", example:"He didn't study. Consequently, he failed.", tip:"Cause → RESULT relationship", accent:"#22c55e" },
    { type:"quiz",    question:"'He was tired. ___, he kept working.'", options:["Furthermore","Consequently","Nevertheless","Conversely"], answer:2, accent:"#facc15" },
    { type:"outro",   emoji:"📝", title:"Pro-level English!", subtitle:"+10 coins earned! 🪙", accent:"#facc15" },
  ]},
];

const LESSONS_DATA = [
  { id:1, type:"vocabulary",  level:"beginner",     word:"Serendipity",    emoji:"✨", def:"The occurrence of happy events by chance",                        ex:"Finding $20 on your birthday — pure serendipity!",    tip:"Think: 'serene' + 'dip' into luck 🍀",                   color:"#ff3b5c", coins:5, quiz:{q:"What does 'serendipity' mean?",opts:["Bad luck","A type of food","Happy accident","Hard work"],a:2}},
  { id:2, type:"grammar",     level:"intermediate", word:"Present Perfect", emoji:"⏰", def:"Use 'have/has + past participle' for past actions still relevant now",ex:"I have eaten sushi. She has lived here for 5 years.",   tip:"Ask: Does the past affect NOW? Yes → Present Perfect!",   color:"#3b82f6", coins:5, quiz:{q:"Which is correct?",opts:["I eaten breakfast","I have eaten breakfast","I was eating","I eat"],a:1}},
  { id:3, type:"conversation", level:"beginner",     word:"Small Talk",     emoji:"💬", def:"Casual, polite conversation about everyday topics",                ex:"\"Lovely weather today, isn't it?\" — classic!",          tip:"Weather, weekend plans, compliments — always safe 😊",    color:"#22c55e", coins:5, quiz:{q:"Best small talk opener?",opts:["What's your salary?","Nice weather today!","How old are you?","Religion?"],a:1}},
  { id:4, type:"vocabulary",  level:"advanced",     word:"Ephemeral",      emoji:"🌸", def:"Lasting for a very short time; transitory",                        ex:"Cherry blossoms are ephemeral — beautiful but gone fast.", tip:"Greek: 'epi' + 'hemera' (day) = lasts one day",           color:"#a855f7", coins:8, quiz:{q:"Best synonym for 'ephemeral'?",opts:["Permanent","Fleeting","Enormous","Colorful"],a:1}},
  { id:5, type:"vocabulary",  level:"intermediate", word:"Resilience",     emoji:"💪", def:"The ability to recover quickly from difficulties",                 ex:"Her resilience after losing her job inspired everyone.",   tip:"Resilient = bouncing back like a rubber ball 🏀",          color:"#f97316", coins:5, quiz:{q:"Resilience means:",opts:["Being stubborn","Recovering from hardship","Being fast","Giving up"],a:1}},
];

const ADS = [
  { id:"a1", brand:"Cambridge English",  text:"Official exam prep materials",      cta:"Explore", color:"#3b82f6", emoji:"📚" },
  { id:"a2", brand:"Grammarly",          text:"Write mistake-free in seconds",     cta:"Try Free", color:"#22c55e", emoji:"✍️" },
  { id:"a3", brand:"EnglishTok Pro",     text:"Remove all ads — just $4.99/mo",   cta:"Upgrade", color:"#f59e0b", emoji:"👑", isUpgrade:true },
];

const LB_USERS = [
  { name:"Sara Al-Rashidi", avatar:"🦄", ac:"#a855f7", xp:2840, streak:21, country:"🇸🇦", lv:28 },
  { name:"Ahmed Khalil",    avatar:"🐯", ac:"#f97316", xp:2610, streak:14, country:"🇪🇬", lv:26 },
  { name:"Lena Müller",     avatar:"🦋", ac:"#3b82f6", xp:2390, streak:9,  country:"🇩🇪", lv:23 },
  { name:"Carlos Ruiz",     avatar:"🌟", ac:"#facc15", xp:2100, streak:7,  country:"🇲🇽", lv:21 },
  { name:"Yuki Tanaka",     avatar:"🐼", ac:"#22c55e", xp:1880, streak:5,  country:"🇯🇵", lv:18 },
];

const FEED_POSTS = [
  { id:"p1", user:"Sara Al-Rashidi", avatar:"🦄", ac:"#a855f7", flag:"🇸🇦", time:"2m ago", type:"milestone", content:"Just finished '5 Power Greetings' — Day 21 streak! 🔥",          xp:500, likes:34, comments:[{user:"Ahmed",avatar:"🐯",text:"Impressive! 💪"}] },
  { id:"p2", user:"Ahmed Khalil",    avatar:"🐯", ac:"#f97316", flag:"🇪🇬", time:"15m ago",type:"lesson",    content:"The Present Perfect video finally made it click! ⏰✨",              xp:30,  likes:18, comments:[] },
  { id:"p3", user:"Lena Müller",     avatar:"🦋", ac:"#3b82f6", flag:"🇩🇪", time:"1h ago", type:"badge",     content:"Just earned Video Master badge — watched 5 lessons today 🎬",  xp:0,   likes:27, comments:[{user:"Carlos",avatar:"🌟",text:"Awesome! 🎉"}] },
];

const LEVEL_CLR = { beginner:"#22c55e", intermediate:"#facc15", advanced:"#ff3b5c" };
const AVATARS   = ["🦊","🐼","🦋","🐸","🦄","🐯","🦁","🐙","🦅","🐬","🌟","🔥"];
const AV_COLS   = ["#ff3b5c","#3b82f6","#22c55e","#a855f7","#facc15","#f97316","#06b6d4","#ec4899"];

// ─── MICRO COMPONENTS ─────────────────────────────────────────────
const Av = ({ e, c, size=38, ring }) => (
  <div style={{ width:size, height:size, borderRadius:"50%", background:`${c}28`, border:`${ring?2:1.5}px solid ${ring?c:c+"55"}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:size*.44, flexShrink:0 }}>{e}</div>
);
const XPBar = ({ xp }) => {
  const lv=Math.floor(xp/100)+1, p=xp%100;
  return (
    <div style={{ display:"flex", alignItems:"center", gap:8 }}>
      <div style={{ background:"linear-gradient(135deg,#ff3b5c,#a855f7)", borderRadius:18, padding:"3px 9px", fontSize:11, fontWeight:700, color:"#fff", whiteSpace:"nowrap" }}>Lv.{lv}</div>
      <div style={{ flex:1, background:C.border, borderRadius:8, height:6, overflow:"hidden" }}>
        <div style={{ width:`${p}%`, height:"100%", background:"linear-gradient(90deg,#ff3b5c,#a855f7)", borderRadius:8, transition:"width 0.5s" }}/>
      </div>
      <span style={{ fontSize:11, color:C.muted, whiteSpace:"nowrap" }}>{xp} XP</span>
    </div>
  );
};
const Coins = ({ n, lg }) => (
  <div style={{ display:"flex", alignItems:"center", gap:3, background:"#f59e0b18", border:"1px solid #f59e0b44", borderRadius:18, padding:lg?"5px 12px":"3px 8px" }}>
    <span style={{ fontSize:lg?15:12 }}>🪙</span>
    <span style={{ fontSize:lg?14:11, fontWeight:700, color:"#f59e0b" }}>{n.toLocaleString()}</span>
  </div>
);
const ProBadge = () => (
  <span style={{ display:"inline-flex", alignItems:"center", gap:2, background:"linear-gradient(135deg,#f59e0b22,#f9731622)", border:"1px solid #f59e0b55", borderRadius:7, padding:"1px 6px", fontSize:9, fontWeight:800, color:"#f59e0b" }}>👑 PRO</span>
);
const Flame = ({ n }) => (
  <div style={{ display:"flex", alignItems:"center", gap:3, background:n>0?"#f9731618":C.alt, border:`1px solid ${n>0?"#f9731655":C.border}`, borderRadius:16, padding:"3px 8px" }}>
    <span style={{ fontSize:12, filter:n>0?"none":"grayscale(1) opacity(0.4)" }}>🔥</span>
    <span style={{ fontSize:11, fontWeight:700, color:n>0?"#f97316":C.muted }}>{n}</span>
  </div>
);

// ─── COIN FLOAT ANIMATION ─────────────────────────────────────────
function CoinFloat({ amount, onDone }) {
  useEffect(() => { const t = setTimeout(onDone, 1800); return () => clearTimeout(t); }, []);
  return (
    <div style={{ position:"fixed", top:"38%", left:"50%", transform:"translateX(-50%)", zIndex:900, textAlign:"center", animation:"coinFloat 1.8s ease forwards", pointerEvents:"none" }}>
      <div style={{ fontSize:36 }}>🪙</div>
      <div style={{ color:"#f59e0b", fontSize:20, fontWeight:900, marginTop:4, textShadow:"0 0 16px #f59e0b88" }}>+{amount}</div>
    </div>
  );
}

// ─── AD BANNER ────────────────────────────────────────────────────
function AdBanner({ adIdx, onUpgrade, onDismiss }) {
  const ad = ADS[adIdx % ADS.length];
  return (
    <div style={{ background:`${ad.color}10`, border:`1px solid ${ad.color}28`, borderRadius:13, padding:"9px 11px", marginBottom:10, display:"flex", alignItems:"center", gap:9 }}>
      <div style={{ width:34, height:34, borderRadius:9, background:`${ad.color}20`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>{ad.emoji}</div>
      <div style={{ flex:1, minWidth:0 }}>
        <div style={{ color:C.muted, fontSize:8, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>Sponsored</div>
        <div style={{ color:C.text, fontSize:12, fontWeight:600 }}>{ad.brand}</div>
        <div style={{ color:C.muted, fontSize:10 }}>{ad.text}</div>
      </div>
      <button onClick={ad.isUpgrade ? onUpgrade : undefined} style={{ background:`${ad.color}20`, border:`1px solid ${ad.color}40`, borderRadius:9, padding:"4px 9px", color:ad.color, fontSize:10, fontWeight:700, cursor:"pointer", whiteSpace:"nowrap", flexShrink:0 }}>{ad.cta}</button>
      <button onClick={onDismiss} style={{ background:"none", border:"none", color:C.muted, cursor:"pointer", fontSize:13, padding:0, flexShrink:0 }}>✕</button>
    </div>
  );
}

// ─── PAYWALL MODAL ────────────────────────────────────────────────
function PaywallModal({ type, onClose, onStore }) {
  const copy = {
    video:   { icon:"🔒", title:"Premium Video",      body:"This video is for Pro members. Upgrade to unlock all premium lessons and courses." },
    ai:      { icon:"✨", title:"Daily AI Limit",      body:"Free users get 1 AI lesson/day. Go Pro for 30/day or Yearly for unlimited!" },
    course:  { icon:"🎓", title:"Advanced Course",     body:"Enroll with your coins or upgrade to Pro to get all courses included free." },
    generic: { icon:"⭐", title:"Unlock Everything",   body:"Go Pro to access all videos, unlimited AI lessons, and advanced courses." },
  };
  const r = copy[type] || copy.generic;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.88)", zIndex:700, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:C.card, borderRadius:24, padding:"28px 22px", width:"100%", maxWidth:360, border:`1px solid ${C.border}`, animation:"popIn 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <div style={{ textAlign:"center", marginBottom:22 }}>
          <div style={{ fontSize:52, marginBottom:10 }}>{r.icon}</div>
          <h2 style={{ margin:"0 0 8px", color:C.text, fontSize:19, fontWeight:800 }}>{r.title}</h2>
          <p style={{ margin:0, color:C.muted, fontSize:13, lineHeight:1.6 }}>{r.body}</p>
        </div>
        <button onClick={onStore} style={{ width:"100%", padding:"13px", borderRadius:14, background:"linear-gradient(135deg,#f59e0b,#f97316)", border:"none", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 18px #f59e0b44", marginBottom:9 }}>
          👑 Upgrade to Pro
        </button>
        <button onClick={onClose} style={{ width:"100%", padding:"11px", borderRadius:14, background:C.alt, border:`1px solid ${C.border}`, color:C.muted, fontSize:12, fontWeight:600, cursor:"pointer" }}>
          Maybe later
        </button>
      </div>
    </div>
  );
}

// ─── STORE SCREEN ─────────────────────────────────────────────────
function StoreScreen({ plan, coins, onUpgrade, onBuyCoins }) {
  const [tab, setTab] = useState("plans");
  const isPro = plan !== "free";
  const savings = ((PLANS.monthly.price * 12) - PLANS.yearly.price).toFixed(0);

  return (
    <div style={{ padding:"14px 14px 40px" }}>
      {/* Header */}
      <div style={{ textAlign:"center", marginBottom:20 }}>
        <div style={{ fontSize:40, marginBottom:8 }}>🏪</div>
        <h2 style={{ margin:"0 0 4px", color:C.text, fontSize:20, fontWeight:900 }}>EnglishTok Store</h2>
        <p style={{ margin:"0 0 12px", color:C.muted, fontSize:12 }}>Unlock your full English potential</p>
        <Coins n={coins} lg/>
      </div>

      {isPro && (
        <div style={{ background:"linear-gradient(135deg,#f59e0b18,#f9731618)", border:"1px solid #f59e0b44", borderRadius:16, padding:"12px 16px", marginBottom:18, display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:24 }}>👑</span>
          <div style={{ flex:1 }}>
            <div style={{ color:"#f59e0b", fontSize:13, fontWeight:800 }}>Pro Member · {plan === "yearly" ? "Yearly" : "Monthly"}</div>
            <div style={{ color:C.muted, fontSize:11 }}>Full access to all content — enjoy learning!</div>
          </div>
          <div style={{ color:"#22c55e", fontSize:11, fontWeight:700 }}>✓ Active</div>
        </div>
      )}

      {/* Tabs */}
      <div style={{ display:"flex", background:C.alt, borderRadius:14, padding:3, gap:2, marginBottom:18 }}>
        {[["plans","📋 Plans"],["coins","🪙 Coins"],["earn","🎁 Earn Free"]].map(([k,l]) => (
          <button key={k} onClick={() => setTab(k)} style={{ flex:1, padding:"8px 4px", borderRadius:11, background:tab===k?"linear-gradient(135deg,#ff3b5c,#a855f7)":C.alt, border:"none", color:tab===k?"#fff":C.muted, fontSize:11, fontWeight:700, cursor:"pointer", transition:"all 0.2s" }}>{l}</button>
        ))}
      </div>

      {/* ── PLANS ── */}
      {tab === "plans" && (
        <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
          {/* Yearly featured */}
          <div style={{ background:"linear-gradient(135deg,#1a1200,#241800)", border:"2px solid #f59e0b55", borderRadius:20, padding:"18px 16px", position:"relative", overflow:"hidden" }}>
            <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg,#f59e0b,#f97316)" }}/>
            <div style={{ position:"absolute", top:10, right:10, background:"linear-gradient(135deg,#f59e0b,#f97316)", borderRadius:8, padding:"2px 9px", color:"#fff", fontSize:9, fontWeight:800, letterSpacing:0.5 }}>BEST VALUE</div>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <div style={{ width:48, height:48, borderRadius:"50%", background:"#f59e0b22", border:"2px solid #f59e0b55", display:"flex", alignItems:"center", justifyContent:"center", fontSize:24 }}>👑</div>
              <div>
                <div style={{ color:C.text, fontSize:16, fontWeight:800 }}>Pro Yearly</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:6 }}>
                  <span style={{ color:"#f59e0b", fontSize:22, fontWeight:900 }}>$39.99</span>
                  <span style={{ color:C.muted, fontSize:11 }}>/year</span>
                  <span style={{ color:"#22c55e", fontSize:11, fontWeight:700 }}>· $3.33/mo</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:14 }}>
              {["Unlimited videos & AI lessons","All 5 advanced courses included","Ad-free experience","Priority support","Save $${savings} vs monthly"].map((f,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:8, color:C.text, fontSize:12 }}>
                  <span style={{ color:"#f59e0b", fontSize:13 }}>✦</span>{f.replace("$${savings}",`$${savings}`)}
                </div>
              ))}
            </div>
            {plan === "yearly" ? (
              <div style={{ textAlign:"center", color:"#22c55e", fontSize:13, fontWeight:700, padding:"10px", background:"#22c55e18", borderRadius:12 }}>✓ Your current plan</div>
            ) : (
              <button onClick={() => onUpgrade("yearly")} style={{ width:"100%", padding:"13px", borderRadius:14, background:"linear-gradient(135deg,#f59e0b,#f97316)", border:"none", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 18px #f59e0b44" }}>
                Start Yearly — Save ${savings} 🎉
              </button>
            )}
          </div>

          {/* Monthly */}
          <div style={{ background:C.card, border:`2px solid ${plan==="monthly"?"#22c55e":C.border}`, borderRadius:18, padding:"16px 16px", position:"relative" }}>
            <div style={{ position:"absolute", top:10, right:10, background:"linear-gradient(135deg,#3b82f6,#06b6d4)", borderRadius:8, padding:"2px 9px", color:"#fff", fontSize:9, fontWeight:800 }}>POPULAR</div>
            <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <div style={{ width:44, height:44, borderRadius:"50%", background:"#3b82f622", border:"2px solid #3b82f655", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>⭐</div>
              <div>
                <div style={{ color:C.text, fontSize:15, fontWeight:800 }}>Pro Monthly</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:4 }}>
                  <span style={{ color:"#3b82f6", fontSize:20, fontWeight:900 }}>$4.99</span>
                  <span style={{ color:C.muted, fontSize:11 }}>/month</span>
                </div>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:12 }}>
              {["30 AI-generated lessons/day","Unlimited free & premium videos","2 advanced courses included","Ad-free experience"].map((f,i) => (
                <div key={i} style={{ display:"flex", alignItems:"center", gap:7, color:C.text, fontSize:12 }}>
                  <span style={{ color:"#3b82f6" }}>✓</span>{f}
                </div>
              ))}
            </div>
            {plan === "monthly" ? (
              <div style={{ textAlign:"center", color:"#22c55e", fontSize:13, fontWeight:700, padding:"10px", background:"#22c55e18", borderRadius:12 }}>✓ Your current plan</div>
            ) : (
              <button onClick={() => onUpgrade("monthly")} style={{ width:"100%", padding:"12px", borderRadius:13, background:"linear-gradient(135deg,#3b82f6,#06b6d4)", border:"none", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer" }}>
                Start Monthly — $4.99
              </button>
            )}
          </div>

          {/* Free */}
          <div style={{ background:C.card, border:`1px solid ${plan==="free"?"#22c55e33":C.border}`, borderRadius:16, padding:"13px 14px" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
              <div style={{ width:38, height:38, borderRadius:"50%", background:"#54546e22", border:"1px solid #54546e44", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🆓</div>
              <div>
                <div style={{ color:C.text, fontSize:14, fontWeight:700 }}>Free Plan</div>
                <div style={{ color:C.muted, fontSize:12 }}>Always free, limited access</div>
              </div>
              {plan === "free" && <div style={{ marginLeft:"auto", color:"#22c55e", fontSize:11, fontWeight:700 }}>✓ Current</div>}
            </div>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              {["3 free videos","1 AI lesson/day","Ads shown","No courses"].map((f,i) => (
                <div key={i} style={{ color:C.muted, fontSize:11 }}>{"✗"} {f}</div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── COINS ── */}
      {tab === "coins" && (
        <div>
          <div style={{ background:"linear-gradient(135deg,#f59e0b18,#f9731618)", border:"1px solid #f59e0b33", borderRadius:16, padding:"14px 16px", marginBottom:16, textAlign:"center" }}>
            <div style={{ color:C.muted, fontSize:11, marginBottom:4 }}>Your Balance</div>
            <Coins n={coins} lg/>
            <div style={{ color:C.muted, fontSize:11, marginTop:6 }}>Use coins to unlock courses or extra AI lessons</div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {COIN_PACKS.map(p => (
              <button key={p.id} onClick={() => onBuyCoins(p)} style={{ background:C.card, border:`1px solid ${p.tag?p.color+"55":C.border}`, borderRadius:16, padding:"14px 12px", cursor:"pointer", position:"relative", transition:"transform 0.15s", textAlign:"center" }}
                onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
                onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
              >
                {p.tag && <div style={{ position:"absolute", top:-8, left:"50%", transform:"translateX(-50%)", background:`linear-gradient(135deg,${p.color},${p.color}cc)`, borderRadius:8, padding:"2px 8px", color:"#fff", fontSize:8, fontWeight:800, whiteSpace:"nowrap" }}>{p.tag}</div>}
                <div style={{ fontSize:28, marginBottom:6 }}>{p.icon}</div>
                <div style={{ color:C.text, fontSize:14, fontWeight:800, marginBottom:2 }}>{p.coins.toLocaleString()}</div>
                {p.bonus > 0 && <div style={{ color:"#22c55e", fontSize:10, fontWeight:700, marginBottom:6 }}>+{p.bonus} bonus</div>}
                <div style={{ color:p.color, fontSize:13, fontWeight:800 }}>${p.price}</div>
                <div style={{ color:C.muted, fontSize:9, marginTop:2 }}>{p.label}</div>
              </button>
            ))}
          </div>
          <div style={{ marginTop:14, background:C.alt, borderRadius:14, padding:"12px 14px" }}>
            <div style={{ color:C.text, fontSize:12, fontWeight:700, marginBottom:8 }}>💡 What can you do with coins?</div>
            {[["Unlock a course","250–900 🪙"],["Extra AI lesson","20 🪙 each"],["Custom avatar","50 🪙"],["Remove ads 24h","30 🪙"]].map(([a,c],i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", color:C.muted, fontSize:12, marginBottom:5 }}><span>{a}</span><span style={{ color:"#f59e0b" }}>{c}</span></div>
            ))}
          </div>
        </div>
      )}

      {/* ── EARN FREE ── */}
      {tab === "earn" && (
        <div>
          <div style={{ background:"linear-gradient(135deg,#22c55e18,#06b6d418)", border:"1px solid #22c55e33", borderRadius:16, padding:"14px 16px", marginBottom:14, textAlign:"center" }}>
            <div style={{ fontSize:32, marginBottom:6 }}>🎁</div>
            <div style={{ color:C.text, fontSize:14, fontWeight:700, marginBottom:4 }}>Earn Coins for Free!</div>
            <div style={{ color:C.muted, fontSize:12 }}>Complete activities to earn coins — no purchase needed</div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            {EARN_ACTIONS.map((a, i) => (
              <div key={i} style={{ background:C.card, borderRadius:14, padding:"11px 13px", border:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:12 }}>
                <div style={{ width:38, height:38, borderRadius:11, background:"#f59e0b18", border:"1px solid #f59e0b33", display:"flex", alignItems:"center", justifyContent:"center", fontSize:18, flexShrink:0 }}>{a.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ color:C.text, fontSize:13, fontWeight:600 }}>{a.label}</div>
                  <div style={{ color:C.muted, fontSize:10 }}>{a.desc}</div>
                </div>
                <Coins n={a.coins}/>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── COURSES SCREEN ───────────────────────────────────────────────
function CoursesScreen({ plan, coins, enrolled, onEnroll, onCert, onPaywall, onStore }) {
  const [selected, setSelected] = useState(null);
  const isPro = plan !== "free";

  if (selected) {
    const c = selected;
    const isEnrolled = enrolled.has(c.id);
    const canAffordCoins = coins >= c.coins;
    return (
      <div style={{ padding:"12px 12px 100px" }}>
        <button onClick={() => setSelected(null)} style={{ background:"none", border:"none", color:C.muted, fontSize:12, cursor:"pointer", marginBottom:14, padding:0 }}>← Back to Courses</button>
        {/* Hero */}
        <div style={{ background:`linear-gradient(160deg,${c.color}18,${c.color}08)`, border:`1px solid ${c.color}30`, borderRadius:20, padding:"20px 18px", marginBottom:16 }}>
          <div style={{ display:"flex", gap:14, alignItems:"flex-start", marginBottom:12 }}>
            <div style={{ width:56, height:56, borderRadius:16, background:`${c.color}20`, border:`2px solid ${c.color}44`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, flexShrink:0 }}>{c.emoji}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", gap:5, marginBottom:5, flexWrap:"wrap" }}>
                <span style={{ background:`${LEVEL_CLR[c.level]}18`, color:LEVEL_CLR[c.level], borderRadius:7, padding:"2px 7px", fontSize:9, fontWeight:700, textTransform:"capitalize" }}>{c.level}</span>
                {c.pro && <ProBadge/>}
                {c.cert && <span style={{ background:"#a855f718", color:"#a855f7", borderRadius:7, padding:"2px 7px", fontSize:9, fontWeight:700 }}>🏅 Certificate</span>}
                {isEnrolled && <span style={{ background:"#22c55e18", color:"#22c55e", borderRadius:7, padding:"2px 7px", fontSize:9, fontWeight:700 }}>✓ Enrolled</span>}
              </div>
              <h2 style={{ margin:"0 0 3px", color:C.text, fontSize:17, fontWeight:800, lineHeight:1.2 }}>{c.title}</h2>
              <div style={{ color:C.muted, fontSize:11 }}>by {c.avatar} {c.instructor}</div>
            </div>
          </div>
          <p style={{ margin:"0 0 12px", color:"#c0c0d8", fontSize:13, lineHeight:1.6 }}>{c.desc}</p>
          <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            {[["⭐",c.rating],["👥",c.students.toLocaleString()+" students"],["📹",c.lessons+" lessons"],["⏱️",c.hours]].map(([icon,val]) => (
              <span key={val} style={{ color:C.muted, fontSize:11 }}>{icon} {val}</span>
            ))}
          </div>
        </div>

        {/* Topics */}
        <h3 style={{ color:C.text, fontSize:14, fontWeight:700, margin:"0 0 10px" }}>What you'll learn</h3>
        <div style={{ display:"flex", flexDirection:"column", gap:6, marginBottom:18 }}>
          {c.topics.map((t, i) => (
            <div key={i} style={{ display:"flex", gap:10, alignItems:"center" }}>
              <div style={{ width:22, height:22, borderRadius:"50%", background:`${c.color}18`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:10, color:c.color, fontWeight:700, flexShrink:0 }}>{i+1}</div>
              <span style={{ color:C.text, fontSize:13 }}>{t}</span>
              {isEnrolled && <span style={{ marginLeft:"auto", color:"#22c55e", fontSize:12 }}>✓</span>}
              {!isEnrolled && !isPro && <span style={{ marginLeft:"auto", fontSize:12 }}>🔒</span>}
            </div>
          ))}
        </div>

        {/* CTA */}
        {isEnrolled ? (
          <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
            <div style={{ background:"#22c55e18", border:"1px solid #22c55e44", borderRadius:14, padding:"13px", textAlign:"center", color:"#22c55e", fontSize:13, fontWeight:700 }}>✓ You're enrolled — keep learning! 🎉</div>
            {c.cert && <button onClick={() => onCert(c)} style={{ width:"100%", padding:"12px", borderRadius:14, background:"linear-gradient(135deg,#f59e0b,#f97316)", border:"none", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 16px #f59e0b44" }}>🏅 View My Certificate</button>}
          </div>
        ) : isPro ? (
          <button onClick={() => onEnroll(c)} style={{ width:"100%", padding:"13px", borderRadius:14, background:`linear-gradient(135deg,${c.color},${c.color}cc)`, border:"none", color:"#fff", fontSize:14, fontWeight:700, cursor:"pointer", boxShadow:`0 4px 16px ${c.color}44` }}>
            Enroll Now — Included in Pro 👑
          </button>
        ) : (
          <div style={{ display:"flex", flexDirection:"column", gap:9 }}>
            <div style={{ background:C.alt, borderRadius:14, padding:"11px 14px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", marginBottom:10 }}>
                <div style={{ color:C.text, fontSize:13, fontWeight:700 }}>Pay with coins</div>
                <Coins n={coins}/>
              </div>
              <button onClick={() => { if (canAffordCoins) onEnroll(c); else onPaywall("course"); }} style={{ width:"100%", padding:"12px", borderRadius:13, background:canAffordCoins?"linear-gradient(135deg,#f59e0b,#f97316)":C.card, border:`1px solid ${canAffordCoins?"#f59e0b55":C.border}`, color:canAffordCoins?"#fff":C.muted, fontSize:13, fontWeight:700, cursor:"pointer" }}>
                🪙 {canAffordCoins ? `Unlock for ${c.coins} coins` : `Need ${c.coins - coins} more coins`}
              </button>
            </div>
            <div style={{ background:"linear-gradient(135deg,#f59e0b10,#f9731610)", borderRadius:14, padding:"11px 14px" }}>
              <div style={{ color:"#f59e0b", fontSize:12, fontWeight:700, marginBottom:6 }}>👑 Pro — All courses included</div>
              <button onClick={onStore} style={{ width:"100%", padding:"11px", borderRadius:13, background:"linear-gradient(135deg,#f59e0b22,#f9731622)", border:"1px solid #f59e0b44", color:"#f59e0b", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                Upgrade to Pro · from $4.99/mo
              </button>
            </div>
            <div style={{ textAlign:"center", color:C.muted, fontSize:11 }}>or buy with <span style={{ color:"#f59e0b" }}>$${c.price}</span> one-time purchase</div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ padding:"12px 12px 100px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:14 }}>
        <div>
          <h2 style={{ margin:"0 0 2px", color:C.text, fontSize:17, fontWeight:900 }}>🎓 Courses</h2>
          <p style={{ margin:0, color:C.muted, fontSize:11 }}>Structured learning · Earn certificates</p>
        </div>
        {!isPro && (
          <button onClick={onStore} style={{ background:"linear-gradient(135deg,#f59e0b22,#f9731622)", border:"1px solid #f59e0b44", borderRadius:11, padding:"5px 10px", color:"#f59e0b", fontSize:10, fontWeight:700, cursor:"pointer" }}>👑 Go Pro</button>
        )}
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:8, marginBottom:14 }}>
        {[{l:"Courses",v:COURSES.length,i:"📚",c:"#a855f7"},{l:"Enrolled",v:enrolled.size,i:"✅",c:"#22c55e"},{l:"Certs",v:enrolled.size,i:"🏅",c:"#f59e0b"}].map(s=>(
          <div key={s.l} style={{ background:C.card, borderRadius:13, padding:"10px 7px", border:`1px solid ${C.border}`, textAlign:"center" }}>
            <div style={{ fontSize:16, marginBottom:2 }}>{s.i}</div>
            <div style={{ fontSize:17, fontWeight:800, color:s.c }}>{s.v}</div>
            <div style={{ fontSize:9, color:C.muted, textTransform:"uppercase" }}>{s.l}</div>
          </div>
        ))}
      </div>

      {COURSES.map(c => {
        const isEnrolled = enrolled.has(c.id);
        return (
          <div key={c.id} onClick={() => setSelected(c)} style={{ background:C.card, borderRadius:18, border:`1px solid ${isEnrolled?"#22c55e33":C.border}`, overflow:"hidden", marginBottom:10, cursor:"pointer", transition:"transform 0.15s" }}
            onMouseEnter={e=>e.currentTarget.style.transform="scale(1.01)"}
            onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
          >
            <div style={{ height:3, background:`linear-gradient(90deg,${c.color},transparent)` }}/>
            <div style={{ padding:"12px 13px" }}>
              <div style={{ display:"flex", gap:11, alignItems:"flex-start" }}>
                <div style={{ width:44, height:44, borderRadius:12, background:`${c.color}18`, border:`1.5px solid ${c.color}40`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, flexShrink:0 }}>{c.emoji}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", gap:4, marginBottom:4, flexWrap:"wrap" }}>
                    <span style={{ background:`${LEVEL_CLR[c.level]}15`, color:LEVEL_CLR[c.level], borderRadius:6, padding:"1px 5px", fontSize:8, fontWeight:700, textTransform:"capitalize" }}>{c.level}</span>
                    {c.pro && !isPro && <ProBadge/>}
                    {isEnrolled && <span style={{ background:"#22c55e15", color:"#22c55e", borderRadius:6, padding:"1px 5px", fontSize:8, fontWeight:700 }}>✓ Enrolled</span>}
                    {c.cert && <span style={{ background:"#a855f715", color:"#a855f7", borderRadius:6, padding:"1px 5px", fontSize:8, fontWeight:700 }}>🏅 Cert</span>}
                  </div>
                  <div style={{ color:C.text, fontSize:13, fontWeight:700, marginBottom:2 }}>{c.title}</div>
                  <div style={{ color:C.muted, fontSize:10 }}>{c.instructor} · {c.lessons} lessons · {c.hours}</div>
                </div>
              </div>
              <div style={{ display:"flex", alignItems:"center", marginTop:10 }}>
                <span style={{ color:"#facc15", fontSize:11 }}>⭐ {c.rating}</span>
                <span style={{ color:C.muted, fontSize:10, marginLeft:4 }}>({c.students.toLocaleString()})</span>
                <div style={{ marginLeft:"auto" }}>
                  {isPro ? <span style={{ color:"#22c55e", fontSize:11, fontWeight:700 }}>✓ Included</span> : <Coins n={c.coins}/>}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ─── CERTIFICATE MODAL ────────────────────────────────────────────
function CertModal({ course, name, onClose }) {
  const certId = `ET-${course.id.toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
  const date = new Date().toLocaleDateString("en-GB", { day:"numeric", month:"long", year:"numeric" });
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.92)", zIndex:700, display:"flex", alignItems:"center", justifyContent:"center", padding:18 }}>
      <div style={{ background:"linear-gradient(160deg,#0f0c00,#1c1600,#0f0c00)", borderRadius:24, padding:"28px 22px", width:"100%", maxWidth:400, border:"2px solid #f59e0b44", animation:"popIn 0.35s cubic-bezier(0.34,1.56,0.64,1)", position:"relative", overflow:"hidden" }}>
        {/* Corner decorations */}
        {[[0,0,"top","left"],[0,0,"top","right"],[0,0,"bottom","left"],[0,0,"bottom","right"]].map((_,i) => {
          const isRight = i%2===1, isBottom = i>1;
          return <div key={i} style={{ position:"absolute", [isBottom?"bottom":"top"]:10, [isRight?"right":"left"]:10, width:28, height:28, border:"2px solid #f59e0b44", borderRight:isRight?"none":"2px solid #f59e0b44", borderLeft:!isRight?"none":"2px solid #f59e0b44", borderTop:isBottom?"none":"2px solid #f59e0b44", borderBottom:!isBottom?"none":"2px solid #f59e0b44" }}/>;
        })}
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:44, marginBottom:8 }}>🏅</div>
          <div style={{ color:"#f59e0b", fontSize:10, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:5 }}>Certificate of Completion</div>
          <div style={{ color:C.muted, fontSize:11, marginBottom:10 }}>This certifies that</div>
          <div style={{ color:"#fff", fontSize:21, fontWeight:900, fontFamily:"Georgia, serif", marginBottom:8, textShadow:"0 0 16px #f59e0b33" }}>{name}</div>
          <div style={{ color:C.muted, fontSize:11, marginBottom:6 }}>has successfully completed</div>
          <div style={{ color:"#f59e0b", fontSize:15, fontWeight:800, marginBottom:14 }}>{course.title}</div>
          <div style={{ display:"flex", justifyContent:"center", gap:14, color:C.muted, fontSize:10, marginBottom:16 }}>
            <span>📅 {date}</span>
            <span>🎓 {course.instructor}</span>
          </div>
          <div style={{ background:"#f59e0b18", border:"1px solid #f59e0b40", borderRadius:10, padding:"7px 12px", marginBottom:16, display:"inline-flex", alignItems:"center", gap:6 }}>
            <span style={{ fontSize:12 }}>🔐</span>
            <span style={{ color:"#f59e0b", fontSize:9, fontWeight:700 }}>ID: {certId}</span>
          </div>
          <div style={{ display:"flex", gap:7 }}>
            <button style={{ flex:1, padding:"10px", borderRadius:12, background:"linear-gradient(135deg,#f59e0b,#f97316)", border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer" }}>⬇️ Download</button>
            <button style={{ flex:1, padding:"10px", borderRadius:12, background:C.alt, border:`1px solid ${C.border}`, color:C.muted, fontSize:12, fontWeight:700, cursor:"pointer" }}>📤 Share</button>
            <button onClick={onClose} style={{ padding:"10px 14px", borderRadius:12, background:C.alt, border:`1px solid ${C.border}`, color:C.muted, fontSize:12, cursor:"pointer" }}>✕</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── VIDEO SLIDE ──────────────────────────────────────────────────
function QuizOpt({ opt, idx, correct, accent }) {
  const [st, setSt] = useState("idle");
  const s = { idle:{ bg:"rgba(255,255,255,0.06)", br:"rgba(255,255,255,0.12)", cl:"rgba(255,255,255,0.85)" }, right:{ bg:"#22c55e22", br:"#22c55e", cl:"#22c55e" }, wrong:{ bg:"#ff3b5c22", br:"#ff3b5c", cl:"#ff3b5c" } }[st];
  return <button onClick={() => { if(st!=="idle") return; setSt(idx===correct?"right":"wrong"); }} style={{ background:s.bg, border:`2px solid ${s.br}`, borderRadius:13, padding:"11px 13px", color:s.cl, fontSize:13, fontWeight:600, cursor:st==="idle"?"pointer":"default", textAlign:"left", width:"100%", transition:"all 0.2s" }}><span style={{ opacity:0.4, marginRight:9 }}>{["A","B","C","D"][idx]}.</span>{opt}{st==="right"&&<span style={{ float:"right" }}>✓</span>}{st==="wrong"&&<span style={{ float:"right" }}>✗</span>}</button>;
}

function VideoSlide({ slide, vis }) {
  const [in_, setIn] = useState(false);
  useEffect(() => { if(vis){ setIn(false); const t=setTimeout(()=>setIn(true),60); return ()=>clearTimeout(t); }}, [vis]);
  const base = { position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"28px 22px", opacity:vis&&in_?1:0, transform:vis&&in_?"translateY(0)":"translateY(16px)", transition:"opacity 0.3s, transform 0.3s", pointerEvents:vis?"auto":"none" };
  if (slide.type==="intro") return <div style={base}><div style={{ fontSize:64, marginBottom:14, animation:vis?"pulse 2s infinite":"none", filter:`drop-shadow(0 0 20px ${slide.accent}88)` }}>{slide.emoji}</div><h1 style={{ margin:"0 0 8px", fontSize:26, fontWeight:900, color:"#fff", textAlign:"center", textShadow:`0 0 24px ${slide.accent}66` }}>{slide.title}</h1><p style={{ margin:0, color:"rgba(255,255,255,0.6)", fontSize:13, textAlign:"center" }}>{slide.subtitle}</p></div>;
  if (slide.type==="outro") return <div style={base}><div style={{ width:76, height:76, borderRadius:"50%", background:`linear-gradient(135deg,${slide.accent},${slide.accent}88)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, marginBottom:16, boxShadow:`0 0 32px ${slide.accent}66` }}>{slide.emoji}</div><h1 style={{ margin:"0 0 8px", fontSize:24, fontWeight:900, color:"#fff", textAlign:"center" }}>{slide.title}</h1><p style={{ margin:0, color:"rgba(255,255,255,0.6)", fontSize:13, textAlign:"center" }}>{slide.subtitle}</p></div>;
  if (slide.type==="word") return <div style={{ ...base, justifyContent:"flex-start", paddingTop:44 }}><div style={{ fontSize:46, marginBottom:10 }}>{slide.emoji}</div><div style={{ background:`${slide.accent}18`, border:`1px solid ${slide.accent}38`, borderRadius:13, padding:"4px 13px", marginBottom:11, color:slide.accent, fontSize:10, fontWeight:700 }}>NEW WORD</div><h2 style={{ margin:"0 0 4px", fontSize:26, fontWeight:900, color:"#fff", textAlign:"center" }}>{slide.word}</h2>{slide.phonetic&&<p style={{ margin:"0 0 12px", color:"rgba(255,255,255,0.4)", fontSize:13, fontStyle:"italic" }}>{slide.phonetic}</p>}<div style={{ width:"100%", background:"rgba(255,255,255,0.06)", borderRadius:14, padding:"12px 14px", marginBottom:9, border:"1px solid rgba(255,255,255,0.09)" }}><p style={{ margin:"0 0 2px", color:"rgba(255,255,255,0.38)", fontSize:9, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>Meaning</p><p style={{ margin:0, color:"#fff", fontSize:13, lineHeight:1.55, fontFamily:"'Lora',serif" }}>{slide.meaning}</p></div><div style={{ width:"100%", background:`${slide.accent}10`, borderRadius:13, padding:"10px 13px", borderLeft:`3px solid ${slide.accent}` }}><p style={{ margin:"0 0 2px", color:slide.accent, fontSize:9, fontWeight:700, textTransform:"uppercase", letterSpacing:1 }}>Example</p><p style={{ margin:0, color:"rgba(255,255,255,0.8)", fontSize:12, fontStyle:"italic", fontFamily:"'Lora',serif" }}>"{slide.example}"</p></div></div>;
  if (slide.type==="concept") return <div style={base}><div style={{ fontSize:46, marginBottom:13 }}>{slide.emoji}</div><div style={{ background:`${slide.accent}18`, border:`1px solid ${slide.accent}44`, borderRadius:12, padding:"4px 13px", marginBottom:13, color:slide.accent, fontSize:11, fontWeight:700 }}>{slide.headline}</div><div style={{ width:"100%", background:"rgba(255,255,255,0.06)", borderRadius:16, padding:"16px 14px", marginBottom:13, border:"1px solid rgba(255,255,255,0.1)", textAlign:"center" }}><p style={{ margin:0, fontSize:15, fontWeight:800, color:"#fff", lineHeight:1.6 }}>{slide.formula}</p></div><p style={{ margin:0, color:"rgba(255,255,255,0.5)", fontSize:12, textAlign:"center" }}>{slide.note}</p></div>;
  if (slide.type==="quiz") return <div style={{ ...base, justifyContent:"flex-start", paddingTop:40 }}><div style={{ background:`${slide.accent}20`, border:`1px solid ${slide.accent}50`, borderRadius:11, padding:"4px 13px", marginBottom:14, color:slide.accent, fontSize:11, fontWeight:700 }}>🧠 Quick Quiz</div><h3 style={{ margin:"0 0 16px", fontSize:15, fontWeight:800, color:"#fff", textAlign:"center", lineHeight:1.4 }}>{slide.question}</h3><div style={{ width:"100%", display:"flex", flexDirection:"column", gap:8 }}>{slide.options.map((o,i)=><QuizOpt key={i} opt={o} idx={i} correct={slide.answer} accent={slide.accent}/>)}</div></div>;
  return null;
}

function VideoPlayer({ lesson, onClose, onComplete }) {
  const [slide, setSlide] = useState(0);
  const [liked, setLiked] = useState(false);
  const total = lesson.slides.length;
  const touchX = useRef(null);
  const go = d => { const next = Math.max(0, Math.min(total-1, slide+d)); setSlide(next); if(next===total-1) onComplete && onComplete(lesson); };
  return (
    <div style={{ position:"fixed", inset:0, zIndex:500, background:"#000", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ position:"relative", width:"100%", maxWidth:480, height:"100%", background:lesson.bg, overflow:"hidden" }} onTouchStart={e=>{ touchX.current=e.touches[0].clientX; }} onTouchEnd={e=>{ if(!touchX.current) return; const dx=touchX.current-e.changedTouches[0].clientX; if(Math.abs(dx)>40) go(dx>0?1:-1); touchX.current=null; }}>
        <style>{`@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}`}</style>
        <div style={{ position:"absolute", bottom:0, left:0, right:0, height:"32%", background:"linear-gradient(transparent,rgba(0,0,0,0.72))", pointerEvents:"none", zIndex:2 }}/>
        {lesson.slides.map((s,i) => <VideoSlide key={i} slide={s} vis={i===slide}/>)}
        <div style={{ position:"absolute", top:0, left:0, right:0, zIndex:10, padding:"11px 13px 0" }}>
          <div style={{ display:"flex", gap:3, marginBottom:8 }}>{lesson.slides.map((_,i) => <div key={i} style={{ flex:1, height:2.5, borderRadius:2, background:i<slide?"rgba(255,255,255,0.8)":i===slide?"rgba(255,255,255,0.44)":"rgba(255,255,255,0.16)", transition:"background 0.3s" }}/>)}</div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div style={{ display:"flex", alignItems:"center", gap:7 }}>
              <div style={{ width:24, height:24, borderRadius:"50%", background:`${lesson.color}30`, border:`1px solid ${lesson.color}55`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11 }}>{lesson.creatorAvatar}</div>
              <div><p style={{ margin:0, color:"#fff", fontSize:11, fontWeight:700 }}>{lesson.creator}</p><p style={{ margin:0, color:"rgba(255,255,255,0.48)", fontSize:9 }}>{lesson.title}</p></div>
            </div>
            <button onClick={onClose} style={{ background:"rgba(0,0,0,0.4)", border:"1px solid rgba(255,255,255,0.18)", borderRadius:18, padding:"4px 11px", color:"rgba(255,255,255,0.8)", fontSize:11, cursor:"pointer", fontWeight:600 }}>✕</button>
          </div>
        </div>
        <div style={{ position:"absolute", right:11, bottom:110, zIndex:10, display:"flex", flexDirection:"column", gap:14, alignItems:"center" }}>
          <button onClick={() => setLiked(l=>!l)} style={{ background:"rgba(0,0,0,0.38)", border:"none", borderRadius:"50%", width:42, height:42, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", flexDirection:"column", gap:1 }}>
            <span style={{ fontSize:20 }}>{liked?"❤️":"🤍"}</span>
            <span style={{ color:"#fff", fontSize:8, fontWeight:700 }}>{lesson.likes+(liked?1:0)}</span>
          </button>
          <button style={{ background:"rgba(0,0,0,0.38)", border:"none", borderRadius:"50%", width:42, height:42, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}><span style={{ fontSize:18 }}>💬</span></button>
          <button style={{ background:"rgba(0,0,0,0.38)", border:"none", borderRadius:"50%", width:42, height:42, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}><span style={{ fontSize:18 }}>📤</span></button>
        </div>
        <div style={{ position:"absolute", bottom:24, left:0, right:0, zIndex:10, display:"flex", justifyContent:"center", gap:11 }}>
          <button onClick={() => go(-1)} disabled={slide===0} style={{ background:"rgba(255,255,255,0.1)", border:"1px solid rgba(255,255,255,0.18)", borderRadius:20, padding:"9px 20px", color:slide===0?"rgba(255,255,255,0.22)":"#fff", fontSize:12, fontWeight:700, cursor:slide===0?"default":"pointer" }}>← Prev</button>
          <button onClick={() => go(1)} disabled={slide===total-1} style={{ background:slide<total-1?`linear-gradient(135deg,${lesson.color},${lesson.color}aa)`:"rgba(255,255,255,0.1)", border:`1px solid ${slide<total-1?lesson.color+"66":"rgba(255,255,255,0.18)"}`, borderRadius:20, padding:"9px 20px", color:slide===total-1?"rgba(255,255,255,0.22)":"#fff", fontSize:12, fontWeight:700, cursor:slide===total-1?"default":"pointer", boxShadow:slide<total-1?`0 4px 14px ${lesson.color}55`:"none" }}>
            {slide===total-1?"Done ✓":"Next →"}
          </button>
        </div>
        <div style={{ position:"absolute", bottom:72, left:0, right:0, textAlign:"center", zIndex:10 }}><span style={{ color:"rgba(255,255,255,0.35)", fontSize:10 }}>{slide+1} / {total}</span></div>
      </div>
    </div>
  );
}

// ─── AI VIDEO GENERATOR ───────────────────────────────────────────
function AIVideoGen({ onGenerated, onClose, aiCount, plan }) {
  const [topic, setTopic] = useState("");
  const [level, setLevel] = useState("beginner");
  const [cat, setCat] = useState("vocabulary");
  const [step, setStep] = useState("form");
  const isPro = plan !== "free";
  const limit = PLANS[plan].aiGen;
  const remaining = Math.max(0, limit - aiCount);

  const generate = async () => {
    if (!topic.trim() || remaining <= 0) return;
    setStep("gen");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({ model:"claude-sonnet-4-20250514", max_tokens:2000,
        system:`You are an expert English teacher. Return ONLY valid JSON, no markdown. Structure:
{"title":"..","description":"..","color":"#hex","slides":[
  {"type":"intro","emoji":"..","title":"..","subtitle":"..","accent":"#hex"},
  {"type":"word","emoji":"..","word":"..","phonetic":"..","meaning":"..","example":"..","tip":"..","accent":"#hex"},
  {"type":"quiz","question":"..","options":["A","B","C","D"],"answer":0,"accent":"#hex"},
  {"type":"outro","emoji":"🏆","title":"Great job!","subtitle":"..mastered! +10 coins 🪙","accent":"#hex"}
]}
Rules: 5-7 slides total. Start intro, end quiz then outro. Vivid emojis. Level: ${level}.`,
        messages:[{ role:"user", content:`Create a video lesson about: "${topic}" for ${level} ${cat} learners.` }]
      })});
      const data = await res.json();
      const raw = data.content?.map(c=>c.text||"").join("") || "{}";
      const parsed = JSON.parse(raw.replace(/```json|```/g,"").trim());
      onGenerated({ ...parsed, id:`ai_${Date.now()}`, level, category:cat, duration:"0:40", creator:"AI Generated", creatorAvatar:"🤖", likes:0, pro:false, bg:"linear-gradient(160deg,#07070f,#10101b,#07070f)" });
      setStep("done");
      setTimeout(onClose, 900);
    } catch { setStep("form"); alert("Failed — try again!"); }
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.88)", zIndex:400, display:"flex", alignItems:"flex-end", justifyContent:"center" }}>
      <div style={{ background:C.card, borderRadius:"22px 22px 0 0", width:"100%", maxWidth:480, maxHeight:"88vh", overflowY:"auto", border:`1px solid ${C.border}`, borderBottom:"none", animation:"slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <div style={{ padding:"14px 16px 11px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:C.card, zIndex:1 }}>
          <div><h3 style={{ margin:0, color:C.text, fontSize:14, fontWeight:800 }}>✨ AI Video Generator</h3><p style={{ margin:0, color:C.muted, fontSize:10 }}>{remaining} / {isPro?`${limit==="999"?"∞":limit}`:"1"} uses left today</p></div>
          <button onClick={onClose} style={{ background:C.alt, border:"none", borderRadius:9, padding:"4px 11px", color:C.muted, cursor:"pointer", fontSize:12 }}>✕</button>
        </div>

        {step==="gen" && <div style={{ padding:"48px 20px", textAlign:"center" }}><div style={{ fontSize:44, animation:"spin 1s linear infinite", display:"inline-block", marginBottom:14 }}>⚙️</div><h3 style={{ color:C.text, margin:"0 0 6px", fontSize:15, fontWeight:700 }}>Creating your lesson…</h3><p style={{ color:C.muted, fontSize:12 }}>Claude is crafting slides, examples & quiz for "{topic}"</p></div>}
        {step==="done" && <div style={{ padding:"48px 20px", textAlign:"center" }}><div style={{ fontSize:44, marginBottom:12 }}>✅</div><h3 style={{ color:"#22c55e", margin:"0 0 6px", fontSize:15, fontWeight:700 }}>Lesson ready!</h3><p style={{ color:C.muted, fontSize:12 }}>Adding to your feed…</p></div>}

        {step==="form" && (
          <div style={{ padding:"16px 16px 28px" }}>
            {remaining <= 0 && (
              <div style={{ background:"#ff3b5c18", border:"1px solid #ff3b5c44", borderRadius:14, padding:"12px 14px", marginBottom:14, display:"flex", gap:10, alignItems:"center" }}>
                <span style={{ fontSize:20 }}>⚠️</span>
                <div>
                  <div style={{ color:"#ff3b5c", fontSize:12, fontWeight:700 }}>Daily limit reached</div>
                  <div style={{ color:C.muted, fontSize:11 }}>Upgrade to Pro for {isPro?"unlimited":"30"} AI lessons/day</div>
                </div>
              </div>
            )}
            <label style={{ display:"block", color:C.muted, fontSize:10, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:5 }}>What to learn?</label>
            <input value={topic} onChange={e=>setTopic(e.target.value)} onKeyDown={e=>e.key==="Enter"&&generate()} placeholder='e.g. "phrasal verbs with get"' style={{ width:"100%", background:C.alt, border:`1px solid ${C.border}`, borderRadius:13, padding:"11px 13px", color:C.text, fontSize:13, outline:"none", marginBottom:13 }}/>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:9, marginBottom:16 }}>
              {[{l:"Level",v:level,set:setLevel,opts:[["beginner","🌱 Beginner"],["intermediate","⚡ Intermediate"],["advanced","🚀 Advanced"]]},{l:"Type",v:cat,set:setCat,opts:[["vocabulary","📖 Vocab"],["grammar","✏️ Grammar"],["conversation","💬 Convo"]]}].map(s=>(
                <div key={s.l}><label style={{ display:"block", color:C.muted, fontSize:9, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:4 }}>{s.l}</label>
                <select value={s.v} onChange={e=>s.set(e.target.value)} style={{ width:"100%", background:C.alt, border:`1px solid ${C.border}`, borderRadius:11, padding:"8px 10px", color:C.text, fontSize:12, outline:"none", cursor:"pointer" }}>
                  {s.opts.map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></div>
              ))}
            </div>
            <p style={{ margin:"0 0 7px", color:C.muted, fontSize:9, fontWeight:700, textTransform:"uppercase", letterSpacing:0.5 }}>Quick ideas</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
              {["Phrasal verbs","Job interview","Travel phrases","British slang","Email writing","Food vocabulary"].map(idea=>(
                <button key={idea} onClick={()=>setTopic(idea)} style={{ background:topic===idea?`${C.accent}22`:C.alt, border:`1px solid ${topic===idea?C.accent+"55":C.border}`, borderRadius:15, padding:"4px 10px", color:topic===idea?C.accent:C.muted, fontSize:11, fontWeight:600, cursor:"pointer" }}>{idea}</button>
              ))}
            </div>
            <button onClick={generate} disabled={!topic.trim()||remaining<=0} style={{ width:"100%", padding:"13px", borderRadius:13, background:(topic.trim()&&remaining>0)?"linear-gradient(135deg,#ff3b5c,#a855f7)":C.alt, border:"none", color:(topic.trim()&&remaining>0)?"#fff":C.muted, fontSize:13, fontWeight:700, cursor:(topic.trim()&&remaining>0)?"pointer":"default", boxShadow:(topic.trim()&&remaining>0)?"0 4px 18px #ff3b5c44":"none" }}>
              ✨ Generate Video Lesson
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LESSON CARD ─────────────────────────────────────────────────
function LessonCard({ lesson, onComplete, done, onCoinEarn }) {
  const [showQuiz, setShowQuiz] = useState(false);
  const [sel, setSel] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [correct, setCorrect] = useState(false);
  const [in_, setIn] = useState(false);
  useEffect(() => { setTimeout(()=>setIn(true),50); },[]);

  const answer = i => {
    if(answered) return; setSel(i); setAnswered(true);
    const ok = i===lesson.quiz.a; setCorrect(ok);
    if(ok){ onCoinEarn(lesson.coins); setTimeout(()=>onComplete(lesson),700); }
  };
  const TL = { vocabulary:"📖 Vocab", grammar:"✏️ Grammar", conversation:"💬 Convo" };
  return (
    <div style={{ background:C.card, borderRadius:20, border:`1px solid ${C.border}`, overflow:"hidden", transform:in_?"translateY(0)":"translateY(20px)", opacity:in_?1:0, transition:"all 0.4s cubic-bezier(0.34,1.56,0.64,1)" }}>
      <div style={{ height:3, background:`linear-gradient(90deg,${lesson.color},transparent)` }}/>
      <div style={{ padding:"13px 13px 10px", display:"flex", justifyContent:"space-between" }}>
        <div>
          <div style={{ display:"flex", gap:5, marginBottom:6 }}>
            <span style={{ background:`${lesson.color}18`, color:lesson.color, borderRadius:7, padding:"1px 7px", fontSize:9, fontWeight:700 }}>{TL[lesson.type]}</span>
            <span style={{ background:`${LEVEL_CLR[lesson.level]}18`, color:LEVEL_CLR[lesson.level], borderRadius:7, padding:"1px 7px", fontSize:9, fontWeight:700, textTransform:"capitalize" }}>{lesson.level}</span>
          </div>
          <h2 style={{ margin:0, fontSize:20, fontWeight:800, color:C.text }}>{lesson.emoji} {lesson.word}</h2>
        </div>
        <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:4 }}>
          {done && <div style={{ background:"#22c55e18", color:"#22c55e", borderRadius:8, padding:"3px 7px", fontSize:13 }}>✓</div>}
          <Coins n={lesson.coins}/>
        </div>
      </div>
      {!showQuiz ? (
        <div style={{ padding:"0 13px 13px" }}>
          <div style={{ background:C.alt, borderRadius:11, padding:11, marginBottom:9, borderLeft:`3px solid ${lesson.color}` }}>
            <p style={{ margin:0, color:C.text, fontSize:12, lineHeight:1.6, fontFamily:"'Lora',serif" }}>{lesson.def}</p>
          </div>
          <p style={{ margin:"0 0 2px", fontSize:9, color:C.muted, letterSpacing:1, textTransform:"uppercase" }}>Example</p>
          <p style={{ margin:"0 0 9px", color:"#a8a8c0", fontSize:12, fontStyle:"italic", fontFamily:"'Lora',serif" }}>"{lesson.ex}"</p>
          <div style={{ background:`${lesson.color}10`, borderRadius:10, padding:"7px 10px", marginBottom:11, display:"flex", gap:6 }}>
            <span>💡</span><p style={{ margin:0, color:C.muted, fontSize:11, lineHeight:1.5 }}>{lesson.tip}</p>
          </div>
          <button onClick={()=>setShowQuiz(true)} style={{ width:"100%", padding:"11px", borderRadius:12, background:`linear-gradient(135deg,${lesson.color},${lesson.color}bb)`, border:"none", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer", boxShadow:`0 3px 13px ${lesson.color}44` }}>Take the Quiz →</button>
        </div>
      ) : (
        <div style={{ padding:"0 13px 13px" }}>
          <p style={{ margin:"0 0 11px", color:C.text, fontSize:13, fontWeight:600 }}>{lesson.quiz.q}</p>
          <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
            {lesson.quiz.opts.map((opt,i) => {
              let bg=C.alt, br=C.border, cl=C.text;
              if(answered){ if(i===lesson.quiz.a){bg="#22c55e18";br="#22c55e";cl="#22c55e";} else if(i===sel&&!correct){bg="#ff3b5c18";br="#ff3b5c";cl="#ff3b5c";} }
              return <button key={i} onClick={()=>answer(i)} style={{ background:bg, border:`2px solid ${br}`, borderRadius:11, padding:"9px 12px", color:cl, fontSize:12, fontWeight:500, cursor:answered?"default":"pointer", textAlign:"left", transition:"all 0.2s" }}><span style={{ opacity:0.4, marginRight:8 }}>{["A","B","C","D"][i]}.</span>{opt}</button>;
            })}
          </div>
          {answered && <div style={{ marginTop:9, padding:"9px 12px", borderRadius:10, background:correct?"#22c55e18":"#ff3b5c18", border:`1px solid ${correct?"#22c55e":"#ff3b5c"}`, color:correct?"#22c55e":"#ff3b5c", fontSize:12, fontWeight:600, textAlign:"center" }}>{correct?`🎉 Correct! +${lesson.coins} coins 🪙`:"❌ Not quite — review the lesson!"}</div>}
          {answered&&!correct&&<button onClick={()=>{setShowQuiz(false);setAnswered(false);setSel(null);}} style={{ marginTop:6, width:"100%", padding:"9px", borderRadius:10, background:C.alt, border:`1px solid ${C.border}`, color:C.muted, fontSize:11, cursor:"pointer", fontWeight:600 }}>← Review Lesson</button>}
        </div>
      )}
    </div>
  );
}

// ─── VIDEO FEED CARD ──────────────────────────────────────────────
function VideoFeedCard({ v, watched, onPlay, isPro, onPaywall }) {
  const locked = v.pro && !isPro;
  return (
    <div onClick={() => locked ? onPaywall("video") : onPlay(v)} style={{ background:C.card, borderRadius:18, border:`1px solid ${watched?"#22c55e33":C.border}`, overflow:"hidden", cursor:"pointer", marginBottom:11, transition:"transform 0.15s" }}
      onMouseEnter={e=>e.currentTarget.style.transform="scale(1.01)"}
      onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
    >
      <div style={{ position:"relative", background:v.bg, height:160, display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ textAlign:"center" }}>
          <div style={{ fontSize:52, filter:`drop-shadow(0 0 18px ${v.color}88)`, marginBottom:6 }}>
            {v.slides[0].emoji}
          </div>
        </div>
        <div style={{ position:"absolute", inset:0, background:locked?"rgba(0,0,0,0.55)":"rgba(0,0,0,0.28)", display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ width:48, height:48, borderRadius:"50%", background:locked?"rgba(0,0,0,0.5)":v.color+"cc", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:locked?"none":`0 4px 18px ${v.color}88` }}>
            {locked ? "🔒" : "▶"}
          </div>
        </div>
        {v.duration && <div style={{ position:"absolute", bottom:7, right:7, background:"rgba(0,0,0,0.72)", borderRadius:6, padding:"2px 6px", color:"#fff", fontSize:9 }}>{v.duration}</div>}
        <div style={{ position:"absolute", top:7, left:7, background:`${v.color}cc`, borderRadius:6, padding:"2px 7px", color:"#fff", fontSize:8, fontWeight:700, textTransform:"uppercase" }}>{v.category}</div>
        {v.pro && <div style={{ position:"absolute", top:7, right:7 }}><ProBadge/></div>}
        {watched && <div style={{ position:"absolute", top:7, right:v.pro?60:7, background:"#22c55ecc", borderRadius:6, padding:"2px 7px", color:"#fff", fontSize:8, fontWeight:700 }}>✓ Watched</div>}
      </div>
      <div style={{ padding:"10px 12px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:3 }}>
          <h3 style={{ margin:0, color:C.text, fontSize:13, fontWeight:700, flex:1, lineHeight:1.3 }}>{v.title}</h3>
          <span style={{ background:`${LEVEL_CLR[v.level]}15`, color:LEVEL_CLR[v.level], borderRadius:6, padding:"1px 5px", fontSize:8, fontWeight:700, marginLeft:7, textTransform:"capitalize" }}>{v.level}</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:7, marginTop:6 }}>
          <div style={{ width:18, height:18, borderRadius:"50%", background:`${v.color}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:9 }}>{v.creatorAvatar}</div>
          <span style={{ color:C.muted, fontSize:10 }}>{v.creator}</span>
          <span style={{ color:C.muted, fontSize:10, marginLeft:"auto" }}>❤️ {v.likes}</span>
          <Coins n={10}/>
        </div>
      </div>
    </div>
  );
}

// ─── COMMUNITY & LEADERBOARD ──────────────────────────────────────
function Community({ user, xp, streak, completedCount, likedPosts, onLike }) {
  const [inputs, setInputs] = useState({}); const [exp, setExp] = useState({}); const [posts, setPosts] = useState(FEED_POSTS);
  const addCmt = (pid) => { const t=(inputs[pid]||"").trim(); if(!t) return; setPosts(p=>p.map(post=>post.id===pid?{...post,comments:[...post.comments,{user:user.name,avatar:user.avatar,text:t}]}:post)); setInputs(p=>({...p,[pid]:""})); };
  const icons = { milestone:"🏆", lesson:"📖", badge:"🎖️", challenge:"⚡" };
  return (
    <div style={{ padding:"12px 12px 100px" }}>
      <div style={{ background:`linear-gradient(135deg,${user.avatarColor}18,${user.avatarColor}08)`, border:`1px solid ${user.avatarColor}28`, borderRadius:18, padding:"11px 13px", marginBottom:13, display:"flex", alignItems:"center", gap:10 }}>
        <Av e={user.avatar} c={user.avatarColor} size={40} ring/>
        <div style={{ flex:1 }}><div style={{ color:C.text, fontSize:13, fontWeight:700 }}>{user.name}</div><div style={{ color:C.muted, fontSize:10 }}>{completedCount} lessons · {xp} XP</div></div>
        <Flame n={streak}/>
      </div>
      {posts.map(p=>{
        const liked=likedPosts.has(p.id); const isExp=exp[p.id];
        return (
          <div key={p.id} style={{ background:C.card, borderRadius:18, border:`1px solid ${C.border}`, overflow:"hidden", marginBottom:10 }}>
            <div style={{ padding:"10px 12px 8px", display:"flex", gap:8, alignItems:"center" }}>
              <Av e={p.avatar} c={p.ac} size={32}/>
              <div style={{ flex:1 }}><div style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ color:C.text, fontSize:12, fontWeight:700 }}>{p.user}</span><span style={{ fontSize:11 }}>{p.flag}</span></div><div style={{ color:C.muted, fontSize:9 }}>{p.time}</div></div>
              <div style={{ background:C.alt, borderRadius:7, padding:"2px 6px", fontSize:9, color:C.muted }}>{icons[p.type]} {p.type}</div>
            </div>
            <div style={{ padding:"0 12px 10px" }}>
              <p style={{ margin:"0 0 8px", color:C.text, fontSize:12, lineHeight:1.6 }}>{p.content}</p>
              {p.xp>0&&<div style={{ display:"inline-flex", alignItems:"center", gap:2, background:"#22c55e15", border:"1px solid #22c55e35", borderRadius:8, padding:"2px 7px", color:"#22c55e", fontSize:9, fontWeight:700, marginBottom:8 }}>+{p.xp} XP</div>}
              <div style={{ display:"flex", gap:7 }}>
                <button onClick={()=>onLike(p.id)} style={{ display:"flex", alignItems:"center", gap:3, background:liked?"#ff3b5c15":C.alt, border:`1px solid ${liked?"#ff3b5c44":C.border}`, borderRadius:15, padding:"4px 9px", color:liked?"#ff3b5c":C.muted, fontSize:11, fontWeight:600, cursor:"pointer" }}>{liked?"❤️":"🤍"} {p.likes+(liked?1:0)}</button>
                <button onClick={()=>setExp(s=>({...s,[p.id]:!s[p.id]}))} style={{ display:"flex", alignItems:"center", gap:3, background:C.alt, border:`1px solid ${C.border}`, borderRadius:15, padding:"4px 9px", color:C.muted, fontSize:11, fontWeight:600, cursor:"pointer" }}>💬 {p.comments.length}</button>
              </div>
            </div>
            {isExp&&(<div style={{ borderTop:`1px solid ${C.border}`, padding:"9px 11px" }}>
              {p.comments.map((cm,i)=>(
                <div key={i} style={{ display:"flex", gap:6, marginBottom:7, alignItems:"flex-start" }}>
                  <div style={{ width:22, height:22, borderRadius:"50%", background:C.alt, border:`1px solid ${C.border}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, flexShrink:0 }}>{cm.avatar}</div>
                  <div style={{ flex:1, background:C.alt, borderRadius:9, padding:"5px 8px" }}><div style={{ color:C.accent, fontSize:9, fontWeight:700, marginBottom:2 }}>{cm.user}</div><div style={{ color:C.text, fontSize:11 }}>{cm.text}</div></div>
                </div>
              ))}
              <div style={{ display:"flex", gap:6, marginTop:6 }}>
                <input value={inputs[p.id]||""} onChange={e=>setInputs(s=>({...s,[p.id]:e.target.value}))} onKeyDown={e=>e.key==="Enter"&&addCmt(p.id)} placeholder="Comment..." style={{ flex:1, background:C.alt, border:`1px solid ${C.border}`, borderRadius:10, padding:"7px 10px", color:C.text, fontSize:11, outline:"none" }}/>
                <button onClick={()=>addCmt(p.id)} style={{ background:"linear-gradient(135deg,#ff3b5c,#a855f7)", border:"none", borderRadius:10, padding:"7px 11px", color:"#fff", cursor:"pointer", fontSize:13 }}>↑</button>
              </div>
            </div>)}
          </div>
        );
      })}
    </div>
  );
}

function Leaderboard({ user, xp, streak }) {
  const all = [...LB_USERS, { name:user.name, avatar:user.avatar, ac:user.avatarColor, xp, streak, country:user.country, lv:Math.floor(xp/100)+1 }].sort((a,b)=>b.xp-a.xp);
  const myRank = all.findIndex(u=>u.name===user.name)+1;
  return (
    <div style={{ padding:"12px 12px 100px" }}>
      <h2 style={{ margin:"0 0 3px", color:C.text, fontSize:16, fontWeight:900 }}>🏆 Leaderboard</h2>
      <p style={{ margin:"0 0 13px", color:C.muted, fontSize:11 }}>Top learners this week</p>
      <div style={{ background:"linear-gradient(135deg,#a855f715,#ff3b5c15)", border:"1px solid #a855f730", borderRadius:16, padding:"10px 13px", marginBottom:13, display:"flex", alignItems:"center", gap:9 }}>
        <div style={{ width:28, height:28, borderRadius:"50%", background:"linear-gradient(135deg,#ff3b5c,#a855f7)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:11, fontWeight:800 }}>#{myRank}</div>
        <Av e={user.avatar} c={user.avatarColor} size={32} ring/>
        <div style={{ flex:1 }}><div style={{ color:C.text, fontSize:12, fontWeight:700 }}>You · {user.name}</div><div style={{ color:C.muted, fontSize:9 }}>{xp} XP · 🔥{streak}</div></div>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:7 }}>
        {all.map((u,i)=>{ const isMe=u.name===user.name; return (
          <div key={i} style={{ background:isMe?"linear-gradient(135deg,#ff3b5c0e,#a855f70e)":C.card, borderRadius:13, padding:"8px 11px", border:`1px solid ${isMe?"#ff3b5c35":C.border}`, display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:24, textAlign:"center", fontSize:i<3?16:11, fontWeight:i>=3?700:"normal", color:i>=3?C.muted:"inherit" }}>{i<3?["🥇","🥈","🥉"][i]:i+1}</div>
            <Av e={u.avatar} c={u.ac} size={30}/>
            <div style={{ flex:1 }}><div style={{ display:"flex", alignItems:"center", gap:4 }}><span style={{ color:isMe?C.accent:C.text, fontSize:11, fontWeight:700 }}>{isMe?"You":u.name}</span><span style={{ fontSize:11 }}>{u.country}</span></div><div style={{ color:C.muted, fontSize:9 }}>Lv.{u.lv} · 🔥{u.streak}</div></div>
            <div style={{ color:i===0?"#facc15":i===1?"#adb5bd":i===2?"#cd7f32":C.text, fontSize:11, fontWeight:800 }}>{u.xp.toLocaleString()} XP</div>
          </div>
        );})}
      </div>
    </div>
  );
}

// ─── PROFILE SCREEN ───────────────────────────────────────────────
function ProfileScreen({ user, xp, streak, completed, watched, coins, plan, enrolled, likedCount, onLogout, onStore }) {
  const isPro = plan !== "free";
  const lv = Math.floor(xp/100)+1;
  const stats = [{l:"Lessons",v:completed.length,i:"📚",c:"#ff3b5c"},{l:"Videos",v:watched.size,i:"🎬",c:"#a855f7"},{l:"XP",v:xp,i:"⚡",c:"#facc15"},{l:"Courses",v:enrolled.size,i:"🎓",c:"#22c55e"}];
  return (
    <div style={{ padding:"12px 12px 100px" }}>
      <div style={{ background:`linear-gradient(135deg,${user.avatarColor}20,${user.avatarColor}08)`, border:`1px solid ${user.avatarColor}28`, borderRadius:20, padding:"18px 16px", marginBottom:14, textAlign:"center" }}>
        <Av e={user.avatar} c={user.avatarColor} size={68} ring/>
        <h2 style={{ margin:"9px 0 3px", color:C.text, fontSize:18, fontWeight:800 }}>{user.name}</h2>
        <div style={{ display:"flex", justifyContent:"center", alignItems:"center", gap:6, color:C.muted, fontSize:11, marginBottom:8 }}>
          <span>{user.country}</span><span>·</span><span style={{ color:LEVEL_CLR[user.goal]||C.muted, textTransform:"capitalize" }}>{user.goal}</span><span>·</span><span>Lv.{lv}</span>
          {isPro && <ProBadge/>}
        </div>
        <div style={{ marginBottom:8 }}><XPBar xp={xp}/></div>
        <div style={{ display:"flex", justifyContent:"center", gap:10 }}><Flame n={streak}/><Coins n={coins}/></div>
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:7, marginBottom:14 }}>
        {stats.map(s=>(
          <div key={s.l} style={{ background:C.card, borderRadius:12, padding:"10px 6px", border:`1px solid ${C.border}`, textAlign:"center" }}>
            <div style={{ fontSize:15, marginBottom:2 }}>{s.i}</div>
            <div style={{ fontSize:16, fontWeight:800, color:s.c }}>{s.v}</div>
            <div style={{ fontSize:8, color:C.muted, textTransform:"uppercase" }}>{s.l}</div>
          </div>
        ))}
      </div>

      {/* Subscription card */}
      <div style={{ background: isPro?"linear-gradient(135deg,#f59e0b18,#f9731618)":C.card, border:`1px solid ${isPro?"#f59e0b44":C.border}`, borderRadius:16, padding:"13px 14px", marginBottom:12 }}>
        <div style={{ display:"flex", alignItems:"center", gap:10 }}>
          <span style={{ fontSize:22 }}>{isPro?"👑":"🆓"}</span>
          <div style={{ flex:1 }}>
            <div style={{ color: isPro?"#f59e0b":C.text, fontSize:13, fontWeight:700 }}>{isPro?`Pro ${plan==="yearly"?"Yearly":"Monthly"}`:"Free Plan"}</div>
            <div style={{ color:C.muted, fontSize:11 }}>{isPro?"Full access · Ad-free":"Limited access · Ads shown"}</div>
          </div>
          <button onClick={onStore} style={{ background:isPro?C.alt:"linear-gradient(135deg,#f59e0b,#f97316)", border:"none", borderRadius:10, padding:"6px 11px", color:isPro?C.muted:"#fff", fontSize:11, fontWeight:700, cursor:"pointer" }}>
            {isPro?"Manage":"Upgrade"}
          </button>
        </div>
      </div>

      <button onClick={onLogout} style={{ width:"100%", padding:"11px", borderRadius:13, background:C.card, border:`1px solid ${C.border}`, color:C.muted, fontSize:12, fontWeight:600, cursor:"pointer" }}>Sign Out</button>
    </div>
  );
}

// ─── AI COACH ────────────────────────────────────────────────────
function AICoach({ onClose, user }) {
  const [msgs,setMsgs]=useState([{role:"assistant",text:`Hi ${user.name}! 🎓 Ask me anything about English — grammar, vocabulary, pronunciation, or let's practice conversation!`}]);
  const [inp,setInp]=useState(""); const [loading,setLoading]=useState(false); const ref=useRef(null);
  useEffect(()=>{ref.current?.scrollIntoView({behavior:"smooth"});},[msgs]);
  const send=async()=>{
    if(!inp.trim()||loading) return;
    const msg=inp.trim(); setInp("");
    const updated=[...msgs,{role:"user",text:msg}]; setMsgs(updated); setLoading(true);
    try {
      const res=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:`You are an expert English coach in EnglishTok. Learner: ${user.name}, level: ${user.goal}. Be concise (2-4 sentences), warm, educational.`,messages:updated.slice(1).map(m=>({role:m.role==="assistant"?"assistant":"user",content:m.text}))})});
      const data=await res.json();
      setMsgs(p=>[...p,{role:"assistant",text:data.content?.map(c=>c.text||"").join("")||"Try again!"}]);
    } catch { setMsgs(p=>[...p,{role:"assistant",text:"Connection issue 🔄"}]); }
    setLoading(false);
  };
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.88)", zIndex:400, display:"flex", alignItems:"flex-end", justifyContent:"center" }}>
      <div style={{ background:C.card, borderRadius:"22px 22px 0 0", width:"100%", maxWidth:480, height:"80vh", display:"flex", flexDirection:"column", border:`1px solid ${C.border}`, borderBottom:"none", animation:"slideUp 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <div style={{ padding:"13px 15px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div><h3 style={{ margin:0, color:C.text, fontSize:13, fontWeight:800 }}>🤖 AI English Coach</h3><p style={{ margin:0, fontSize:9, color:"#22c55e" }}>● Online</p></div>
          <button onClick={onClose} style={{ background:C.alt, border:"none", borderRadius:9, padding:"4px 11px", color:C.muted, cursor:"pointer", fontSize:12 }}>Close</button>
        </div>
        <div style={{ flex:1, overflowY:"auto", padding:12, display:"flex", flexDirection:"column", gap:8 }}>
          {msgs.map((m,i)=>(<div key={i} style={{ display:"flex", justifyContent:m.role==="user"?"flex-end":"flex-start" }}><div style={{ maxWidth:"82%", padding:"9px 12px", borderRadius:m.role==="user"?"16px 16px 4px 16px":"16px 16px 16px 4px", background:m.role==="user"?"linear-gradient(135deg,#ff3b5c,#a855f7)":C.alt, color:C.text, fontSize:12, lineHeight:1.6, fontFamily:"'Lora',serif" }}>{m.text}</div></div>))}
          {loading&&<div style={{ display:"flex", gap:5, padding:"8px 11px", background:C.alt, borderRadius:"14px 14px 14px 4px", width:"fit-content" }}>{[0,1,2].map(i=><div key={i} style={{ width:6, height:6, borderRadius:"50%", background:C.muted, animation:`bounce 1s ${i*.2}s infinite` }}/>)}</div>}
          <div ref={ref}/>
        </div>
        <div style={{ padding:"11px 13px", borderTop:`1px solid ${C.border}`, display:"flex", gap:7 }}>
          <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything..." style={{ flex:1, background:C.alt, border:`1px solid ${C.border}`, borderRadius:12, padding:"10px 12px", color:C.text, fontSize:12, outline:"none" }}/>
          <button onClick={send} disabled={loading||!inp.trim()} style={{ background:"linear-gradient(135deg,#ff3b5c,#a855f7)", border:"none", borderRadius:12, padding:"10px 14px", color:"#fff", cursor:"pointer", fontSize:15, opacity:(!inp.trim()||loading)?0.5:1 }}>↑</button>
        </div>
      </div>
    </div>
  );
}

// ─── LOGIN ────────────────────────────────────────────────────────
function Login({ onLogin }) {
  const [name,setName]=useState(""); const [avatar,setAvatar]=useState(AVATARS[0]); const [color,setColor]=useState(AV_COLS[0]); const [country,setCountry]=useState("🇸🇦"); const [goal,setGoal]=useState("beginner"); const [step,setStep]=useState(1);
  const countries=["🇸🇦","🇦🇪","🇪🇬","🇯🇴","🇰🇼","🇶🇦","🇧🇭","🇩🇪","🇺🇸","🇬🇧","🇫🇷","🇯🇵","🇰🇷","🇨🇳","🇧🇷","🇲🇽","🇮🇳","🇹🇷","🇵🇰","🇮🇩"];
  return (
    <div style={{ minHeight:"100vh", background:C.bg, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"24px 18px" }}>
      <div style={{ marginBottom:26, textAlign:"center", animation:"floatIn 0.5s ease" }}>
        <div style={{ fontSize:44, marginBottom:6 }}>📱</div>
        <div><span style={{ fontSize:24, fontWeight:900, color:C.text }}>English</span><span style={{ fontSize:24, fontWeight:900, background:"linear-gradient(135deg,#ff3b5c,#a855f7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Tok</span></div>
        <p style={{ margin:"4px 0 0", color:C.muted, fontSize:11 }}>Learn English. Connect globally. 🌍</p>
      </div>
      <div style={{ width:"100%", maxWidth:390, animation:"floatIn 0.5s 0.1s ease both" }}>
        {step===1&&(
          <div style={{ background:C.card, borderRadius:22, padding:20, border:`1px solid ${C.border}` }}>
            <h2 style={{ margin:"0 0 16px", fontSize:16, fontWeight:800, color:C.text }}>Create your profile 👤</h2>
            <label style={{ display:"block", color:C.muted, fontSize:9, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:4 }}>Your Name</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="e.g. Sara Ahmed" style={{ width:"100%", background:C.alt, border:`1px solid ${C.border}`, borderRadius:12, padding:"10px 12px", color:C.text, fontSize:13, outline:"none", marginBottom:14 }}/>
            <label style={{ display:"block", color:C.muted, fontSize:9, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:7 }}>Avatar</label>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:13 }}>
              {AVATARS.map(a=><button key={a} onClick={()=>setAvatar(a)} style={{ width:40, height:40, borderRadius:"50%", background:avatar===a?`${color}28`:C.alt, border:`2px solid ${avatar===a?color:C.border}`, fontSize:18, cursor:"pointer", transform:avatar===a?"scale(1.12)":"scale(1)", transition:"all 0.15s" }}>{a}</button>)}
            </div>
            <label style={{ display:"block", color:C.muted, fontSize:9, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:6 }}>Color</label>
            <div style={{ display:"flex", gap:6, marginBottom:18 }}>
              {AV_COLS.map(c=><button key={c} onClick={()=>setColor(c)} style={{ width:24, height:24, borderRadius:"50%", background:c, border:`3px solid ${color===c?"#fff":"transparent"}`, cursor:"pointer" }}/>)}
            </div>
            <button onClick={()=>name.trim()&&setStep(2)} style={{ width:"100%", padding:"12px", borderRadius:12, background:name.trim()?"linear-gradient(135deg,#ff3b5c,#a855f7)":C.alt, border:"none", color:name.trim()?"#fff":C.muted, fontSize:13, fontWeight:700, cursor:name.trim()?"pointer":"default" }}>Next →</button>
          </div>
        )}
        {step===2&&(
          <div style={{ background:C.card, borderRadius:22, padding:20, border:`1px solid ${C.border}` }}>
            <button onClick={()=>setStep(1)} style={{ background:"none", border:"none", color:C.muted, fontSize:11, cursor:"pointer", marginBottom:12, padding:0 }}>← Back</button>
            <h2 style={{ margin:"0 0 4px", fontSize:16, fontWeight:800, color:C.text }}>Where are you from? 🌍</h2>
            <p style={{ margin:"0 0 12px", color:C.muted, fontSize:11 }}>We'll personalize your experience</p>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginBottom:16 }}>
              {countries.map(c=><button key={c} onClick={()=>setCountry(c)} style={{ width:38, height:38, borderRadius:10, background:country===c?`${C.blue}20`:C.alt, border:`2px solid ${country===c?C.blue:C.border}`, fontSize:19, cursor:"pointer", transform:country===c?"scale(1.12)":"scale(1)", transition:"all 0.15s" }}>{c}</button>)}
            </div>
            <label style={{ display:"block", color:C.muted, fontSize:9, fontWeight:700, letterSpacing:0.5, textTransform:"uppercase", marginBottom:8 }}>English level</label>
            <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:18 }}>
              {[["beginner","🌱 Beginner","Just starting out"],["intermediate","⚡ Intermediate","Know the basics"],["advanced","🚀 Advanced","Fluent but refining"]].map(([v,l,d])=>(
                <button key={v} onClick={()=>setGoal(v)} style={{ background:goal===v?`${LEVEL_CLR[v]}12`:C.alt, border:`2px solid ${goal===v?LEVEL_CLR[v]:C.border}`, borderRadius:12, padding:"10px 13px", cursor:"pointer", textAlign:"left", transition:"all 0.15s" }}>
                  <div style={{ color:C.text, fontSize:12, fontWeight:700 }}>{l}</div><div style={{ color:C.muted, fontSize:10 }}>{d}</div>
                </button>
              ))}
            </div>
            <button onClick={()=>onLogin({name:name.trim(),avatar,avatarColor:color,country,goal})} style={{ width:"100%", padding:"12px", borderRadius:12, background:"linear-gradient(135deg,#ff3b5c,#a855f7)", border:"none", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 16px #ff3b5c44" }}>Start Learning 🚀</button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────
export default function App() {
  const [user,   setUser]    = useState(null);
  const [tab,    setTab]     = useState("videos");
  const [subTab, setSubTab]  = useState(null);
  const [xp,     setXp]      = useState(0);
  const [streak, setStreak]  = useState(0);
  const [coins,  setCoins]   = useState(25); // start with a few coins
  const [plan,   setPlan]    = useState("free"); // free | monthly | yearly
  const [completed, setCompleted] = useState([]);
  const [watched,   setWatched]   = useState(new Set());
  const [enrolled,  setEnrolled]  = useState(new Set());
  const [likedPosts,setLikedPosts]= useState(new Set());
  const [aiCount,   setAiCount]   = useState(0);
  const [playing,   setPlaying]   = useState(null);
  const [showStore, setShowStore] = useState(false);
  const [showCoach, setShowCoach] = useState(false);
  const [showAIGen, setShowAIGen] = useState(false);
  const [paywall,   setPaywall]   = useState(null);
  const [certCourse,setCertCourse]= useState(null);
  const [coinFloat, setCoinFloat] = useState(null);
  const [adIdx,     setAdIdx]     = useState(0);
  const [adDismissed, setAdDismissed] = useState(false);
  const [userVideos,  setUserVideos]  = useState([]);
  const [toast,       setToast]       = useState(null);
  const [notifDot,    setNotifDot]    = useState(true);

  const isPro = plan !== "free";

  const pop = (msg, color="#22c55e") => { setToast({msg,color}); setTimeout(()=>setToast(null),2800); };

  const earnCoins = (n, label) => {
    setCoins(c => c + n);
    setCoinFloat(n);
    if (label) pop(`🪙 +${n} coins — ${label}!`, "#f59e0b");
  };

  const handleLogin = u => { setUser(u); pop(`Welcome, ${u.name}! 🎉`); };

  const handleComplete = l => {
    if (completed.find(c=>c.id===l.id)) return;
    setXp(p=>p+20); setCompleted(p=>[...p,l]); setStreak(s=>s+1);
    pop(`📚 +20 XP — "${l.word}" mastered!`);
  };

  const handleCoinEarn = n => earnCoins(n, "quiz passed");

  const handleWatched = l => {
    if (watched.has(l.id)) return;
    setWatched(p=>new Set([...p,l.id]));
    setXp(p=>p+30);
    earnCoins(10, "video completed");
    if (watched.size===0) pop("🎬 Video Watcher badge unlocked!", "#a855f7");
  };

  const handleLike = id => setLikedPosts(p => { const n=new Set(p); n.has(id)?n.delete(id):n.add(id); if(n.size===5) pop("🐝 Social Bee badge unlocked!","#f97316"); return n; });

  const handleUpgrade = planId => { setPlan(planId); setShowStore(false); earnCoins(50, "welcome bonus"); pop(`👑 Welcome to Pro ${planId==="yearly"?"Yearly":"Monthly"}!`, "#f59e0b"); };

  const handleBuyCoins = pack => { setCoins(c=>c+pack.coins+pack.bonus); setShowStore(false); earnCoins(0,""); pop(`🪙 +${pack.coins+pack.bonus} coins added!`, "#f59e0b"); };

  const handleEnroll = course => {
    setEnrolled(p=>new Set([...p,course.id]));
    if (!isPro) setCoins(c=>c-course.coins);
    pop(`🎓 Enrolled in "${course.title}"!`, "#22c55e");
  };

  const handleGenerated = lesson => { setUserVideos(p=>[lesson,...p]); setAiCount(c=>c+1); earnCoins(5,"AI lesson generated"); pop("✨ AI lesson created!","#a855f7"); };

  const handleLogout = () => { setUser(null); setXp(0); setStreak(0); setCoins(25); setPlan("free"); setCompleted([]); setWatched(new Set()); setEnrolled(new Set()); setLikedPosts(new Set()); setAiCount(0); setUserVideos([]); setTab("videos"); };

  if (!user) return <Login onLogin={handleLogin}/>;

  const allVideos = [...userVideos, ...VIDEO_LESSONS];
  const navItems = [
    { id:"videos",    icon:"▶️",  label:"Videos" },
    { id:"learn",     icon:"📚", label:"Learn" },
    { id:"courses",   icon:"🎓", label:"Courses" },
    { id:"community", icon:"🌍", label:"Community", dot:notifDot },
    { id:"profile",   icon:"👤", label:"Profile" },
  ];

  return (
    <div style={{ background:C.bg, minHeight:"100vh", maxWidth:480, margin:"0 auto", position:"relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800;900&family=Lora:ital,wght@0,400;0,600;1,400&display=swap');
        *{box-sizing:border-box;font-family:'Sora',sans-serif}
        body{margin:0;background:#07070f}
        ::-webkit-scrollbar{width:0}
        @keyframes bounce{0%,80%,100%{transform:scale(0)}40%{transform:scale(1)}}
        @keyframes pop{0%{transform:scale(0.85) translateX(-50%);opacity:0}80%{transform:scale(1.04) translateX(-50%)}100%{transform:scale(1) translateX(-50%);opacity:1}}
        @keyframes popIn{0%{transform:scale(0.85);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes floatIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
        @keyframes coinFloat{0%{opacity:1;transform:translateX(-50%) translateY(0) scale(0.8)}60%{opacity:1;transform:translateX(-50%) translateY(-40px) scale(1.2)}100%{opacity:0;transform:translateX(-50%) translateY(-80px) scale(1)}}
        input::placeholder{color:#54546e}
        select option{background:#0f0f1c;color:#f0f0f8}
      `}</style>

      {/* Header */}
      <div style={{ padding:"10px 14px 9px", background:`${C.bg}f2`, backdropFilter:"blur(18px)", position:"sticky", top:0, zIndex:100, borderBottom:`1px solid ${C.border}` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <Av e={user.avatar} c={user.avatarColor} size={28} ring/>
            <div><span style={{ fontSize:15, fontWeight:900, color:C.text }}>English</span><span style={{ fontSize:15, fontWeight:900, background:"linear-gradient(135deg,#ff3b5c,#a855f7)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Tok</span></div>
            {isPro && <ProBadge/>}
          </div>
          <div style={{ display:"flex", gap:6, alignItems:"center" }}>
            <Flame n={streak}/>
            <button onClick={() => setShowStore(true)} style={{ display:"flex", alignItems:"center", gap:3, background:"#f59e0b18", border:"1px solid #f59e0b40", borderRadius:14, padding:"3px 8px", cursor:"pointer" }}>
              <span style={{ fontSize:11 }}>🪙</span>
              <span style={{ fontSize:11, fontWeight:700, color:"#f59e0b" }}>{coins}</span>
            </button>
            <button onClick={() => setShowCoach(true)} style={{ background:"#ff3b5c18", border:"1px solid #ff3b5c38", borderRadius:14, padding:"3px 8px", color:"#ff3b5c", fontSize:10, fontWeight:700, cursor:"pointer" }}>🤖</button>
          </div>
        </div>
        <XPBar xp={xp}/>
      </div>

      {/* Toast */}
      {toast && <div style={{ position:"fixed", top:74, left:"50%", background:`linear-gradient(135deg,${toast.color},${toast.color}cc)`, color:"#fff", padding:"7px 14px", borderRadius:26, fontWeight:600, fontSize:11, zIndex:999, animation:"pop 0.3s ease forwards", boxShadow:`0 4px 12px ${toast.color}55`, whiteSpace:"nowrap" }}>{toast.msg}</div>}

      {/* Coin float */}
      {coinFloat && <CoinFloat amount={coinFloat} onDone={() => setCoinFloat(null)}/>}

      {/* ── VIDEOS ── */}
      {tab==="videos" && (
        <div style={{ padding:"11px 11px 100px" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <div>
              <h2 style={{ margin:"0 0 2px", color:C.text, fontSize:16, fontWeight:900 }}>📹 Video Lessons</h2>
              <p style={{ margin:0, color:C.muted, fontSize:10 }}>Watch & earn coins 🪙</p>
            </div>
            <button onClick={() => { if(!isPro&&aiCount>=PLANS[plan].aiGen) { setPaywall("ai"); } else setShowAIGen(true); }} style={{ background:"linear-gradient(135deg,#ff3b5c20,#a855f720)", border:"1px solid #ff3b5c40", borderRadius:12, padding:"5px 10px", color:"#ff3b5c", fontSize:10, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:3 }}>✨ AI Make</button>
          </div>
          {!isPro && !adDismissed && <AdBanner adIdx={adIdx} onUpgrade={()=>setShowStore(true)} onDismiss={()=>{ setAdDismissed(true); setAdIdx(i=>(i+1)%ADS.length); }}/>}
          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {allVideos.map((v,i) => {
              const locked = v.pro && !isPro;
              const wt = watched.has(v.id);
              return (
                <div key={v.id} onClick={() => locked ? setPaywall("video") : setPlaying(v)} style={{ background:C.card, borderRadius:16, border:`1px solid ${wt?"#22c55e33":C.border}`, overflow:"hidden", cursor:"pointer", transition:"transform 0.15s" }}
                  onMouseEnter={e=>e.currentTarget.style.transform="scale(1.03)"}
                  onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}
                >
                  <div style={{ position:"relative", background:v.bg, height:110, display:"flex", alignItems:"center", justifyContent:"center" }}>
                    <div style={{ fontSize:40, filter:`drop-shadow(0 0 14px ${v.color}88)` }}>{v.slides[0].emoji}</div>
                    <div style={{ position:"absolute", inset:0, background:locked?"rgba(0,0,0,0.5)":"rgba(0,0,0,0.24)", display:"flex", alignItems:"center", justifyContent:"center" }}>
                      <div style={{ width:38, height:38, borderRadius:"50%", background:locked?"rgba(0,0,0,0.45)":v.color+"cc", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>{locked?"🔒":"▶"}</div>
                    </div>
                    {v.pro && !isPro && <div style={{ position:"absolute", top:5, right:5 }}><ProBadge/></div>}
                    {wt && <div style={{ position:"absolute", top:5, left:5, background:"#22c55ecc", borderRadius:5, padding:"1px 5px", color:"#fff", fontSize:7, fontWeight:700 }}>✓ Done</div>}
                    {v.duration && <div style={{ position:"absolute", bottom:5, right:5, background:"rgba(0,0,0,0.7)", borderRadius:5, padding:"1px 5px", color:"#fff", fontSize:8 }}>{v.duration}</div>}
                  </div>
                  <div style={{ padding:"8px 9px" }}>
                    <div style={{ color:C.text, fontSize:11, fontWeight:700, marginBottom:2, lineHeight:1.3 }}>{v.title}</div>
                    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                      <span style={{ background:`${LEVEL_CLR[v.level]}15`, color:LEVEL_CLR[v.level], borderRadius:5, padding:"1px 5px", fontSize:8, fontWeight:700, textTransform:"capitalize" }}>{v.level}</span>
                      <span style={{ color:"#f59e0b", fontSize:9, fontWeight:700 }}>+10 🪙</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── LEARN ── */}
      {tab==="learn" && (
        <div style={{ padding:"11px 11px 100px" }}>
          {!isPro && !adDismissed && <AdBanner adIdx={(adIdx+1)%ADS.length} onUpgrade={()=>setShowStore(true)} onDismiss={()=>{ setAdDismissed(true); setAdIdx(i=>(i+1)%ADS.length); }}/>}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
            <h2 style={{ margin:0, color:C.text, fontSize:15, fontWeight:800 }}>Today's Lessons</h2>
            <div style={{ display:"flex", gap:5, alignItems:"center" }}><span style={{ color:C.muted, fontSize:10 }}>{completed.length}/{LESSONS_DATA.length} done</span></div>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {LESSONS_DATA.map(l=><LessonCard key={l.id} lesson={l} onComplete={handleComplete} done={!!completed.find(c=>c.id===l.id)} onCoinEarn={handleCoinEarn}/>)}
          </div>
        </div>
      )}

      {/* ── COURSES ── */}
      {tab==="courses" && (
        <CoursesScreen plan={plan} coins={coins} enrolled={enrolled} onEnroll={handleEnroll} onCert={setCertCourse} onPaywall={setPaywall} onStore={()=>setShowStore(true)}/>
      )}

      {/* ── COMMUNITY ── */}
      {tab==="community" && !subTab && (
        <>
          <Community user={user} xp={xp} streak={streak} completedCount={completed.length} likedPosts={likedPosts} onLike={handleLike}/>
          <div style={{ position:"fixed", bottom:74, right:13, zIndex:200 }}>
            <button onClick={()=>setSubTab("lb")} style={{ background:"linear-gradient(135deg,#facc15,#f97316)", border:"none", borderRadius:15, padding:"6px 11px", color:"#fff", fontSize:10, fontWeight:700, cursor:"pointer", boxShadow:"0 4px 12px #facc1555" }}>🏆 Leaderboard</button>
          </div>
        </>
      )}
      {tab==="community" && subTab==="lb" && (
        <><div style={{ padding:"9px 13px 0", borderBottom:`1px solid ${C.border}` }}><button onClick={()=>setSubTab(null)} style={{ background:"none", border:"none", color:C.muted, fontSize:11, cursor:"pointer", padding:"0 0 8px" }}>← Back</button></div><Leaderboard user={user} xp={xp} streak={streak}/></>
      )}

      {/* ── PROFILE ── */}
      {tab==="profile" && (
        <ProfileScreen user={user} xp={xp} streak={streak} completed={completed} watched={watched} coins={coins} plan={plan} enrolled={enrolled} likedCount={likedPosts.size} onLogout={handleLogout} onStore={()=>setShowStore(true)}/>
      )}

      {/* Bottom Nav */}
      <div style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480, background:`${C.card}f8`, backdropFilter:"blur(18px)", borderTop:`1px solid ${C.border}`, display:"flex", justifyContent:"space-around", alignItems:"flex-end", padding:"6px 0 13px", zIndex:100 }}>
        {navItems.map(item=>(
          <button key={item.id} onClick={()=>{ setTab(item.id); setSubTab(null); if(item.id==="community") setNotifDot(false); }} style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:2, padding:"2px 8px", position:"relative" }}>
            <span style={{ fontSize:17, filter:tab===item.id?"none":"grayscale(1) opacity(0.32)", transition:"filter 0.2s" }}>{item.icon}</span>
            {item.dot&&<div style={{ position:"absolute", top:0, right:5, width:5, height:5, borderRadius:"50%", background:"#ff3b5c", border:`1.5px solid ${C.bg}` }}/>}
            <span style={{ fontSize:8, color:tab===item.id?C.accent:C.muted, fontWeight:700 }}>{item.label}</span>
            {tab===item.id&&<div style={{ width:3, height:3, borderRadius:"50%", background:C.accent }}/>}
          </button>
        ))}
      </div>

      {/* ── STORE FULLSCREEN ── */}
      {showStore && (
        <div style={{ position:"fixed", inset:0, background:C.bg, zIndex:300, overflowY:"auto" }}>
          <div style={{ padding:"12px 14px 10px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center", position:"sticky", top:0, background:C.bg, zIndex:1 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}><h2 style={{ margin:0, color:C.text, fontSize:15, fontWeight:800 }}>🏪 Store</h2>{isPro&&<ProBadge/>}</div>
            <button onClick={()=>setShowStore(false)} style={{ background:C.alt, border:"none", borderRadius:10, padding:"5px 12px", color:C.muted, cursor:"pointer", fontSize:12 }}>✕ Close</button>
          </div>
          <StoreScreen plan={plan} coins={coins} onUpgrade={handleUpgrade} onBuyCoins={handleBuyCoins}/>
        </div>
      )}

      {/* Modals */}
      {playing && <VideoPlayer lesson={playing} onClose={()=>setPlaying(null)} onComplete={l=>{ handleWatched(l); setPlaying(null); }}/>}
      {paywall && <PaywallModal type={paywall} onClose={()=>setPaywall(null)} onStore={()=>{ setPaywall(null); setShowStore(true); }}/>}
      {certCourse && <CertModal course={certCourse} name={user.name} onClose={()=>setCertCourse(null)}/>}
      {showAIGen && <AIVideoGen onGenerated={handleGenerated} onClose={()=>setShowAIGen(false)} aiCount={aiCount} plan={plan}/>}
      {showCoach && <AICoach onClose={()=>setShowCoach(false)} user={user}/>}
    </div>
  );
}
