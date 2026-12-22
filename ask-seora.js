/* Ask Seora: chat about my projects. Loaded by the portfolio page; draws itself outside the page's own content. */
(function () {
if (window.__askSeora) return; window.__askSeora = true;
const P = [
 {id:"ism", client:"Ticketmaster Travel", sub:"Bringing an interactive seat map into package booking",
  qa:[
   ["Why bring the seat map into packages?", "Fans couldn't tell where they'd sit. The Tickets step showed a static venue map next to a list, so people guessed where a listing was and couldn't pick exact seats.\n\nI led the design of the Interactive Seat Map, which lets fans zoom in, choose their exact seats, and book them together with a hotel. We'd wanted it for a long time and even built a proof of concept the year before.", ["Play prototype", "Read case study"]],
   ["What made it harder than a tickets-only map?", "We sell packages, not tickets. The map is Ticketmaster's plugin and shows raw ticket prices, so we changed it to show how each seat changes the package price, like \"+$10 USD /pkg\".\n\nWe followed Ticketmaster's patterns while keeping our own design language, and kept the map and the list loosely linked so fans could pick seats from either one."],
   ["How did you design it in a month?", "Once it was prioritized we had about a month, so I narrowed the scope and priorities with the PM first. When the PRD was ready, I used Claude to quickly build a desktop and mobile foundation so everyone was aligned early.\n\nThen I laid out the flow, walked the team through it to catch technical limits and edge cases, refined it from their feedback and handed it off to dev."],
   ["How did you handle seat-selection rules?", "Seat rules were the hardest part. Seats have to be next to each other, you can't leave a single seat on its own, all tickets need the same type, and you can't go over your ticket count.\n\nWith the PO and devs, I decided when each check runs and what fans see: the seat isn't added, a short message names the rule, and Next stays disabled. For the ticket limit, we also highlight the quantity dropdown so fans know where to change it.", ["See edge cases"]],
   ["How does it work on mobile?", "A map preview sits at the top of the ticket list, and Switch to Map opens it full screen. Tapping a seat opens a card with an Add button, and your tickets collect in a tray at the bottom.", ["Play prototype"]],
   ["What's next for the seat map?", "Phase 1 covers reserved seats and standing-only sections on desktop and mobile, in English, French and Spanish. We kept it to the essential rules on purpose.\n\nPhase 2 adds a map legend and more seat rules, like aisle and accessible seats, and brings the map to the Pre-Packaged flow."]
  ]},
 {id:"season-schedule", client:"Ticketmaster Travel", sub:"Expanding event discovery across dates for more flexible travel",
  qa:[
   ["Why let fans switch dates on the page?", "Fans were leaving when the date didn't work. A package page showed one event, so a different date or city meant going back to search. Users told us it was frustrating, and in Hotjar recordings some people just left.\n\nI led the design of More Dates, which lets fans browse the same team's or artist's upcoming events, in any city, without leaving the page.", ["Play prototype", "Read case study"]],
   ["How do team and artist events differ?", "I compared lots of Ticketmaster events and found two types. Fans recognize a matchup, like an NBA or NFL game, by its teams, so we show both team logos. Lineup events, like concerts or theatre, get a simple list of date, location and time.\n\nOn desktop it's a panel with a list and a calendar view. On mobile it's a list."],
   ["How did you handle home and away games?", "I proposed tabs to split home and away games, but technical limits meant we had to drop them. Instead we added a Home Team badge and made each team's logo and name a link.\n\nTapping the other team opens its page with all its home and away games. Since we're a travel platform, that helps fans who want to follow their team on the road."],
   ["Was there a decision you had to push for?", "In review, the team wanted to drop the team logos because of image size limits. I brought a text-only version and a logo version side by side, and showed that long names like \"Toronto Blue Jays vs. New York Yankees\" were hard to scan without logos. I also found an image size in the Ticketmaster API that fit our limits, and we kept the logos.\n\nWhat I learned: explain your reasoning and show the options side by side, so the team can decide together."],
   ["What shipped, and where?", "Matchup events went live in the November release across six leagues (MLB, NBA, WNBA, NFL, NHL and MLS), and lineup events followed in December. Both are on desktop and mobile, in English, French and Spanish.\n\nAfter launch, we set More Dates to open by default on desktop so fans see other dates right away."]
  ]},
 {id:"booking-revamp", client:"Ticketmaster Travel", sub:"Revamping Ticketmaster Travel's booking flow for higher conversions",
  qa:[
   ["Why revamp the core booking flow?", "Hotels were a big part of the business. Standalone hotel bookings made up 75% of our revenue. But over time the booking flow had become complicated, with lots of hotels, room types and price combinations, and very little help choosing between them.\n\nMy job was to look at the flow end to end and make that choice easier, without taking away the flexibility fans liked. That became two clear paths, Recommended Bundles and Build Your Own, and completed orders went from 10.2 to 22.6 a day.", ["Read case study"]],
   ["What did the research show?", "Surveys, Hotjar and business data showed people lost in a dense mix of hotels, rooms and prices. The problem wasn't too many choices. It was not knowing which one was right for them."],
   ["Why keep Build Your Own?", "Flexibility mattered to fans and to the business. So instead of removing options, the new flow leads with a recommendation and keeps customizing one step away."]
  ]},
 {id:"post-booking", client:"Ticketmaster Travel", sub:"Creating a self-service post-booking experience",
  qa:[
   ["Why make post-booking self-service?", "The project started with a problem from our Fan Support team. Customers had to call support to cancel or make changes to their hotel bookings because there was no self-service option. The team was handling around 4,500 inquiries, with 87% related to refunds or cancellations, taking over 40 hours of support time every week.\n\nAs lead designer, I worked on Booking Management to bring key post-booking actions into one place, including booking details, required actions, room upgrades, and cancellations. The goal was to make it easier for fans to manage their bookings on their own without having to contact support.", ["Read case study"]],
   ["What happens when a payment fails?", "Instead of only showing a failed status, we show fans what happened, what they need to do, and a clear way back into the flow to try again."],
   ["What was the impact on Support?", "It handled 4,454 cancellations in 2026, 74% of all cancellations. That can cut up to 80% of manual Support effort, about 32 hours a week.\n\nNext, fans will be able to add nights or upgrade their room straight from their booking."]
  ]},
 {id:"loyalty-redemption", client:"White Label Solutions", sub:"Scaling a loyalty rewards redemption experience across tenants",
  qa:[
   ["How do you design for three tenants at once?", "I built one flexible foundation that each tenant configures: Fanatics, AAdvantage Hotels and AAdvantage Events. Depending on each tenant's rules, members redeem in full, mix miles and cash with Split Pay, or pay by card.", ["Read case study"]],
   ["What was confusing in the old flow?", "Client reviews kept raising the same issues: people didn't know how many miles they could use, got little feedback while redeeming, couldn't tell when they were short, and some inputs didn't look tappable.\n\nSo I simplified the slider, added an editable miles field with a 1,000-mile minimum, added clear states throughout, and showed Split Pay only where the event supports it."],
   ["How did it launch?", "It launched with AAdvantage alongside an email to 10M+ members, and drew 200K+ visitors in launch week. It was later adapted for other tenants, like Flying Blue, with only minor configuration."]
  ]},
 {id:"insured-connect", client:"Insured Connect", sub:"Redesigning an insurance policy management dashboard",
  qa:[
   ["Can you share the insurance project?", "This one's under NDA, so the details aren't public. I designed end-to-end experiences for a platform where policyholders manage their plans and talk to their agents.\n\nI'm happy to walk you through it in a conversation.", ["Contact me"]]
  ]}
];
const GENERAL = {
  hello:"Hi, I'm Seora. Ask me about any project and I'll tell you the problem, the decisions I made and what shipped.",
  qa:[
   ["Which project should I start with?", "I'd start with the Interactive Seat Map since it's my latest project. You can also try selecting actual seats in the prototype. After that, Season Schedule is another good one to check out, especially how we worked around the limitations and found a way to keep the team logos.", ["Show ISM"]],
   ["What's your design process?", "Make it. Share it. Rethink it.\n\nI start by turning ideas into something tangible early on. Then I share it with the team, gather feedback, and use those insights to guide the next steps. I believe good design comes from making, collaborating, and continuously refining ideas along the way."],
   ["How can I contact you?", "Email me at xxseoralee@gmail.com or connect with me on LinkedIn. My r\u00e9sum\u00e9 is in the Experience section of my portfolio.", ["LinkedIn"]]
  ]};
const LINKS = {LinkedIn:'https://www.linkedin.com/in/seora-lee-ab39551ba/'};
/* When nothing matches: a short or unclear message gets a friendly nudge, a real question gets an honest "not yet",
   and a second miss in a row gets a different line so the visitor never sees the same reply twice */
/* When the visitor just says hi */
const GREETING = "Hello! So glad you stopped by. Ask me about any of my projects, or tap a question below to get started.";
const isGreeting = t => /^(hi+|hello+|hey+|hiya|heya|yo|howdy|hola|good (morning|afternoon|evening|day))( there| seora| you| all)?[\s!.,:)]*$/i.test(t.trim());
const FALLBACK = {
  unclear: "Hey! What's on your mind? Ask me about a project, my process or what shipped, or tap a question below.",
  unknown: "Ooh, that's one I'd love to answer in person! Drop me a line at xxseoralee@gmail.com and I'll get back to you. Or pick a question below.",
  again: "Okay, you've stumped me! I'm much better at this over coffee, so send me a note at xxseoralee@gmail.com. Or try one of the questions below."
};
const fallbackFor = (text, misses) => misses > 1 && misses % 2 === 0 ? FALLBACK.again
  : (!/\?/.test(text) && text.trim().split(/\s+/).length < 3) ? FALLBACK.unclear : FALLBACK.unknown;
const KEYS = {ism:['seat','map','ism','byo','edge','sphere'], 'season-schedule':['date','schedule','season','calendar','game','league'], 'booking-revamp':['booking','conversion','order','bundle','hotel'], 'post-booking':['cancel','refund','post','payment','support','upgrade'], 'loyalty-redemption':['loyal','redeem','redemption','mile','tenant','fanatics','aadvantage'], 'insured-connect':['insur','policy','nda']};
/* Which case-study section (#case-N on the page) belongs to which project */
const CASE = {ism:5, 'season-schedule':0, 'booking-revamp':1, 'post-booking':2, 'loyalty-redemption':3, 'insured-connect':4};
const MK = s => `<span class="as-mk" style="--s:${s}px" aria-hidden="true">S</span>`;
const ICON = 'aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

function init(){
  if (document.getElementById('asChat')) return;
  const st = document.createElement('style'); st.textContent = `
#asPill,#asChat{--accent:#34465E;--accent-ink:#fff;--ink:#2E2E2E;--muted:#686868;--line:#D0D0D0;--panel:#FFFFFF;--bubble:#34465E;--bubble-ink:#FFFFFF;--chip:#F5F5F5;--chip-line:#34465E;--radius:16px;--fs:15px;--shadow:0 10px 40px rgba(0,0,0,.12);font-family:var(--font-brand,'Instrument Sans'),system-ui,sans-serif;color:var(--ink);box-sizing:border-box}
#asPill *,#asChat *{box-sizing:border-box;min-width:0}
#asPill button,#asChat button,#asChat input{font:inherit;color:inherit}
#asPill:focus-visible,#asChat :focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.as-sr{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
.as-mk{position:relative;display:inline-grid;place-items:center;flex:none;width:var(--s);height:var(--s);border:1px solid var(--accent);border-radius:50%;background:var(--panel);color:var(--accent);font:700 calc(var(--s) * .62)/1 var(--font-brand,'Instrument Sans'),sans-serif;padding-top:calc(var(--s) * .02)}
#asPill{position:fixed;top:24px;right:24px;z-index:45;display:flex;align-items:center;gap:10px;height:48px;padding:5px 18px 5px 7px;border-radius:999px;border:1px solid var(--line);background:color-mix(in srgb,var(--panel) 85%,transparent);backdrop-filter:blur(14px);box-shadow:0 4px 18px rgba(0,0,0,.08);cursor:pointer;max-width:min(360px,calc(100vw - 36px));transition:opacity .25s,transform .25s}
#asPill .as-pt{font-size:14px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:300px;opacity:1;transition:max-width .35s cubic-bezier(.2,0,.2,1),opacity .25s}
#asPill{transition:opacity .25s,transform .25s,padding .35s cubic-bezier(.2,0,.2,1),gap .35s}
#asPill.as-mini{padding-right:7px;gap:0}
#asPill.as-mini .as-pt{max-width:0;opacity:0}
html.as-open #asPill{opacity:0;pointer-events:none;transform:translateY(-6px);visibility:hidden;transition:opacity .25s,transform .25s,visibility 0s .25s}
#asChat{position:fixed;top:12px;right:12px;bottom:12px;width:300px;max-width:calc(100vw - 24px);z-index:60;background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);display:flex;flex-direction:column;font-size:var(--fs);line-height:1.5;text-align:left;transform:translateX(calc(100% + 24px));visibility:hidden;transition:transform .35s cubic-bezier(.2,0,.2,1),visibility 0s .35s}
html.as-open #asChat{transform:none;visibility:visible;transition:transform .35s cubic-bezier(.2,0,.2,1)}
#asChat header{display:flex;align-items:center;gap:10px;padding:14px 14px 10px 16px;border-bottom:1px solid var(--line)}
#asChat header b{font-weight:600;font-size:15px;display:block;line-height:1.2}
#asChat header small{color:var(--muted);font-size:12px;line-height:1.3;display:block}
#asChat .as-x{width:36px;height:36px;border:0;background:none;border-radius:10px;cursor:pointer;color:var(--muted);display:grid;place-items:center;padding:0}
#asChat .as-x:hover{background:var(--chip)}
#asChat .as-x:first-of-type{margin-left:auto}
#asLog{flex:1;overflow-y:auto;padding:18px 16px;display:flex;flex-direction:column;gap:20px;scrollbar-width:thin}
#asChat .as-me{align-self:flex-end;max-width:85%;background:var(--bubble);color:var(--bubble-ink);padding:9px 14px;border-radius:14px 14px 4px 14px;line-height:1.4}
#asChat .as-ai{display:grid;grid-template-columns:26px minmax(0,1fr);gap:10px;align-items:start}
#asChat .as-ai .as-mk{margin-top:2px}
#asChat .as-txt{line-height:1.6;white-space:pre-line}
#asChat .as-acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#asChat .as-acts button,#asChat .as-acts a{border:1px solid var(--accent);color:var(--accent);background:none;border-radius:999px;padding:6px 12px;font-size:13px;cursor:pointer;text-decoration:none;line-height:1.4}
#asChat .as-acts button:hover,#asChat .as-acts a:hover{background:var(--accent);color:var(--accent-ink)}
#asChat .as-dots{display:inline-flex;gap:4px;padding:8px 0}
#asChat .as-dots i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:asB 1s infinite}
#asChat .as-dots i:nth-child(2){animation-delay:.15s}#asChat .as-dots i:nth-child(3){animation-delay:.3s}
.as-flash{animation:asFlash 2.4s cubic-bezier(.2,0,.2,1)}
@keyframes asFlash{0%{box-shadow:0 0 0 0 rgba(52,70,94,0)}15%,55%{box-shadow:0 0 0 3px #34465E,0 12px 36px rgba(52,70,94,.18)}100%{box-shadow:0 0 0 0 rgba(52,70,94,0)}}
@media (prefers-reduced-motion:reduce){.as-flash{animation:none;outline:3px solid #34465E}}
@keyframes asB{0%,80%,100%{opacity:.3}40%{opacity:1}}
#asChat .as-in{animation:asIn .35s cubic-bezier(.2,0,.2,1) both}
@keyframes asIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.as-wd{animation:asWd .32s ease-out both}
@keyframes asWd{from{opacity:0}to{opacity:1}}
#asSugs{padding:0 16px 10px;display:flex;flex-direction:column;align-items:flex-start;gap:8px}
#asSugs button{border:1px solid var(--chip-line);background:var(--chip);border-radius:12px;padding:8px 12px;font-size:calc(var(--fs) - 1px);text-align:left;cursor:pointer;line-height:1.35}
#asSugs button:hover{background:var(--chip-line);color:#fff}
#asChat form{display:flex;flex-direction:column;gap:10px;margin:8px 12px 12px;padding:12px 10px 10px 14px;border:1px solid var(--line);border-radius:12px;background:#fff;transition:border-color .15s}
#asChat form:focus-within{border-color:var(--accent)}
#asChat form input{width:100%;height:24px;border:0;background:transparent;padding:0;font-size:16px;outline:none}
#asChat form input:focus-visible{outline:none}
#asChat form button{align-self:flex-end;width:32px;height:32px;border-radius:8px;border:0;background:var(--accent);color:var(--accent-ink);cursor:pointer;display:grid;place-items:center;flex:none;padding:0}
#asChat form button svg{width:16px;height:16px}
@media (max-width:1023px){
  #asPill{top:auto;bottom:16px;left:16px;right:auto}
  #asChat{top:auto;left:8px;right:8px;bottom:8px;width:auto;height:min(78vh,640px);transform:translateY(calc(100% + 24px))}
}
@media (prefers-reduced-motion:reduce){#asPill,#asChat,#asChat *{transition:none!important;animation:none!important}}
`; document.head.append(st);
  const wrap = document.createElement('div');
  wrap.innerHTML = `<button id="asPill" type="button">${MK(34)}<span class="as-pt"></span></button>
<aside id="asChat" aria-label="Ask about Seora's work">
  <header>${MK(28)}<div><b>Ask Seora</b><small id="asCtx">About my work</small></div>
    <button class="as-x" type="button" id="asNew" title="New chat" aria-label="New chat"><svg ${ICON}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button>
    <button class="as-x" type="button" id="asClose" aria-label="Close chat"><svg ${ICON}><path d="M13 6l6 6-6 6M5 12h14"/></svg></button>
  </header>
  <div id="asLog" role="log" aria-live="off" aria-label="Conversation" tabindex="0"></div>
  <div id="asSugs" role="group" aria-label="Suggested questions"></div>
  <form id="asForm"><input id="asQ" placeholder="Ask me anything…" autocomplete="off" aria-label="Your question"><button type="submit" aria-label="Send"><svg ${ICON}><path d="M5 12h14M13 6l6 6-6 6"/></svg></button></form>
</aside>
<div id="asSr" class="as-sr" role="status"></div>`;
  document.body.append(...wrap.children);

  const $ = s => document.getElementById(s);
  const html = document.documentElement, log = $('asLog'), sugs = $('asSugs');
  let cur = null, asked = new Set(), busy = false, opener = null, gen = 0, misses = 0, quiet = false;
  const proj = id => P.find(p => p.id === id);
  const say = t => { const r = $('asSr'); r.textContent = ''; setTimeout(() => r.textContent = t, 60); };
  const caseEl = id => document.getElementById('case-' + CASE[id]);
  const cardEl = id => { const c = caseEl(id); return c && (c.closest('article') || c); };

  /* Pill: reads "Ask me" at first, then folds down to just the logo if the visitor doesn't use it.
     Clicking a project card opens it again with that project's question; hovering it shows the text. */
  let foldT = null;
  const pill = () => $('asPill');
  function fold(ms){ clearTimeout(foldT); foldT = setTimeout(() => { if (!pill().matches(':hover,:focus-visible')) pill().classList.add('as-mini'); }, ms); }
  function setPill(text){ const p = pill(); p.querySelector('.as-pt').textContent = text; p.setAttribute('aria-label', text); p.classList.remove('as-mini'); fold(5000); }
  function watchCards(){ Object.keys(CASE).forEach(id => { const c = cardEl(id); if (c && !c.dataset.asId) c.dataset.asId = id; }); }
  document.addEventListener('click', e => {
    if (quiet || e.target.closest('#asChat,#asPill')) return;
    const a = e.target.closest('[data-as-id]'); if (!a) return;
    const id = a.dataset.asId; if (!proj(id)) return;
    /* Chat already open on another project: start a fresh conversation about the clicked one */
    if (html.classList.contains('as-open') && id !== chatId) { switchTo(id); return; }
    cur = id; setPill(proj(id).qa[0][0]);
  }, true);
  let chatId = null;
  function switchTo(id){ gen++; busy = false; log.innerHTML = ''; sugs.innerHTML = ''; asked.clear(); cur = id; setPill(proj(id).qa[0][0]); setCur(id); ask(proj(id).qa[0][0]); }
  watchCards(); setTimeout(watchCards, 1500); setTimeout(watchCards, 4000);

  /* soft UI sounds for opening and closing, made with Web Audio (no files to load) */
  let actx = null;
  function chime(up){
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === 'suspended') actx.resume();
      /* wood tap: two short, warm triangle-wave knocks */
      const notes = up ? [[520, 0, .07, .11, 480], [780, .06, .06, .07, 720]] : [[780, 0, .06, .07, 720], [440, .05, .08, .1, 400]];
      notes.forEach(([f, d, dur, vol, f2]) => {
        const o = actx.createOscillator(), g = actx.createGain(), st = actx.currentTime + d;
        o.type = 'triangle'; o.frequency.setValueAtTime(f, st); o.frequency.exponentialRampToValueAtTime(f2, st + dur);
        g.gain.setValueAtTime(0.0001, st); g.gain.exponentialRampToValueAtTime(vol, st + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, st + dur);
        o.connect(g); g.connect(actx.destination); o.start(st); o.stop(st + dur + 0.02);
      });
    } catch (e) {}
  }
  function open(){ const a = document.activeElement; opener = a && a !== document.body && !$('asChat').contains(a) ? a : $('asPill');
    if (!html.classList.contains('as-open')) chime(true); html.classList.add('as-open'); tellPage(true); setTimeout(() => $('asQ').focus({preventScroll:true}), 350); }
  /* lets the portfolio page make room for the panel (desktop only) */
  function tellPage(isOpen){ const w = $('asChat').getBoundingClientRect().width || 300;
    /* keep what the visitor is looking at in place while the page resizes */
    const probe = document.elementFromPoint(Math.min(innerWidth * .4, 700), innerHeight * .35);
    const anchor = probe && !probe.closest('#asChat,#asPill') ? (probe.closest('article,section,h2,figure') || probe) : null;
    const before = anchor ? anchor.getBoundingClientRect().top : 0;
    window.dispatchEvent(new CustomEvent('askseora', {detail:{open:isOpen, inset: Math.round(w + 36)}}));
    if (anchor) [60, 200].forEach(t => setTimeout(() => { const d = anchor.getBoundingClientRect().top - before; if (Math.abs(d) > 2) window.scrollBy(0, d); }, t)); }
  function close(){ const back = $('asChat').contains(document.activeElement); if (html.classList.contains('as-open')) chime(false); html.classList.remove('as-open'); tellPage(false);
    if (back && opener && opener.isConnected) opener.focus({preventScroll:true}); }

  function bubble(text){ const d = document.createElement('div'); d.className = 'as-me'; const l = document.createElement('span'); l.className = 'as-sr'; l.textContent = 'You said: '; d.append(l, text); log.append(d); log.scrollTop = log.scrollHeight; }
  function answer(text, acts, instant){
    return new Promise(res => {
      const w = document.createElement('div'); w.className = 'as-ai';
      w.innerHTML = `${MK(22)}<div><span class="as-sr">Seora said: </span><div class="as-txt"><span class="as-dots"><i></i><i></i><i></i></span></div></div>`;
      log.append(w); log.scrollTop = log.scrollHeight;
      const t = w.querySelector('.as-txt'), g = gen;
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      /* typing dots first, then the answer types out word by word */
      const wait = instant ? 0 : reduce ? 300 : 1100;
      const finish = () => {
        if (acts && acts.length) { const a = document.createElement('div'); a.className = 'as-acts as-in';
          a.innerHTML = acts.map(x => LINKS[x] ? `<a href="${LINKS[x]}" target="_blank" rel="noopener">${x} ↗<span class="as-sr"> (opens in new tab)</span></a>` : `<button type="button">${x}</button>`).join('');
          w.lastElementChild.append(a); a.querySelectorAll('button').forEach(b => b.onclick = () => act(b.textContent)); }
        log.scrollTop = log.scrollHeight; res(); };
      setTimeout(() => {
        if (g !== gen) return res();
        if (instant || reduce) { t.textContent = text; return finish(); }
        /* word by word, each word fading in, with short pauses after commas and longer ones after sentences */
        const words = text.split(/(\s+)/); let i = 0; t.textContent = '';
        const pause = wd => /\n/.test(wd) ? 420 : /[.!?:]["”’)]*$/.test(wd) ? 300 : /[,;–—]$/.test(wd) ? 170 : 62 + Math.random() * 34;
        const tick = () => { if (g !== gen) return res();
          let wd = words[i++] || '', ws = '';
          if (/^\s+$/.test(wd)) { ws = wd; wd = words[i++] || ''; }
          if (ws) t.append(document.createTextNode(ws));
          if (wd) { const sp = document.createElement('span'); sp.className = 'as-wd'; sp.textContent = wd; t.append(sp); }
          log.scrollTop = log.scrollHeight;
          i < words.length ? setTimeout(tick, /\n/.test(words[i] || '') ? 420 : pause(wd)) : finish(); };
        tick();
      }, wait);
    });
  }
  /* "Which project should I start with?" is only for newcomers: hide it once the visitor is on a project */
  let onProjects = false;
  const fresh = q => !asked.has(q[0]) && !(onProjects && q === GENERAL.qa[0]);
  function showSugs(){
    const pool = cur ? proj(cur).qa : GENERAL.qa;
    const list = pool.filter(fresh).slice(0, 3);
    const extra = cur && list.length < 2 ? GENERAL.qa.filter(fresh).slice(0, 2 - list.length) : [];
    sugs.innerHTML = ''; [...list, ...extra].forEach(q => { const b = document.createElement('button'); b.type = 'button'; b.textContent = q[0]; b.onclick = () => ask(q[0]); sugs.append(b); });
    requestAnimationFrame(() => log.scrollTop = log.scrollHeight);
  }
  function setCur(id){ cur = id; chatId = id; onProjects = true; $('asCtx').textContent = proj(id).sub; }
  function findQA(text){
    const all = [...(cur ? proj(cur).qa : []), ...P.flatMap(p => p.qa.map(q => [...q, p.id])), ...GENERAL.qa];
    const exact = all.find(q => q[0] === text); if (exact) { if (exact[3] && exact[3] !== cur) setCur(exact[3]); return exact; }
    if (isGreeting(text)) return [text, GREETING];
    const t = text.toLowerCase();
    for (const [id, ks] of Object.entries(KEYS)) if (ks.some(k => t.includes(k))) { setCur(id); return proj(id).qa.find(q => !asked.has(q[0])) || proj(id).qa[0]; }
    if (/process|approach|how do you work/.test(t)) return GENERAL.qa[1];
    if (/contact|email|hire|linkedin|resume/.test(t)) return GENERAL.qa[2];
    if (/start|best|proud|favou?rite/.test(t)) return GENERAL.qa[0];
    return null;
  }
  async function ask(text){
    if (busy || !text.trim()) return; busy = true;
    if (sugs.contains(document.activeElement)) $('asQ').focus({preventScroll:true});
    sugs.innerHTML = ''; bubble(text); asked.add(text);
    const qa = findQA(text), g = gen;
    misses = qa ? 0 : misses + 1;
    const reply = qa ? qa[1] : fallbackFor(text, misses);
    await answer(reply, qa ? qa[2] : null); if (g !== gen) return; say('Seora said: ' + reply);
    busy = false; showSugs();
  }
  /* Action buttons work on the real page: open the case study, or show the prototype */
  /* Action buttons: close the chat, then take the visitor to the project and highlight it */
  function flash(el){ if (!el) return; el.classList.remove('as-flash'); void el.offsetWidth; el.classList.add('as-flash');
    setTimeout(() => el.classList.remove('as-flash'), 2600); }
  function act(name){
    if (name === 'Contact me') return ask('How can I contact you?');
    const id = name === 'Show ISM' ? 'ism' : cur; if (!id) return;
    const card = cardEl(id);
    close(); clearTimeout(foldT); pill().classList.add('as-mini');
    if (name === 'Play prototype' || name === 'Show ISM') {
      if (!card) return;
      /* go to the project's prototype, centre it on screen and start it */
      const frame = card.querySelector('[data-proto-frame]') || card;
      /* wait for the page to finish resizing after the chat closes, then scroll */
      return setTimeout(() => {
        frame.scrollIntoView({behavior:'smooth', block:'center'});
        setTimeout(() => { quiet = true; try { frame.click(); } finally { quiet = false; } flash(card); }, 650);
      }, 280);
    }
    const t = document.querySelector(`[aria-controls="case-${CASE[id]}"]`);
    if (t && t.getAttribute('aria-expanded') !== 'true') t.click();
    setTimeout(() => { const c = caseEl(id); if (c) c.scrollIntoView({behavior:'smooth', block:'start'}); flash(card); }, 300);
  }
  /* Opening the panel never sends a message: it only shows the greeting and suggestions. Nothing is asked until the visitor clicks a suggestion or types. */
  /* Opening from a project question (pill text) asks that question: bubble, typing dots, then the answer.
     Opening from the plain "Ask me" pill only shows the greeting and suggestions. */
  function startProject(id, q){
    /* a different project from the last conversation: start over with a clean chat */
    const fresh = id !== chatId;
    if (fresh) { gen++; busy = false; log.innerHTML = ''; sugs.innerHTML = ''; asked.clear(); }
    setCur(id); open();
    if (busy) return;
    if (fresh) { setTimeout(() => ask(q || proj(id).qa[0][0]), 380); return; }
    if (q && !asked.has(q)) setTimeout(() => ask(q), 380); else showSugs(); }
  function reset(){ gen++; misses = 0; onProjects = false; chatId = null; log.innerHTML = ''; asked.clear(); busy = false; $('asCtx').textContent = 'About my work'; answer(GENERAL.hello, null, true).then(showSugs); }

  $('asPill').onclick = () => { const q = pill().querySelector('.as-pt').textContent; cur && q !== 'Ask me' ? startProject(cur, q) : (open(), log.children.length || reset()); };
  $('asClose').onclick = close;
  $('asNew').onclick = () => { cur = null; reset(); };
  $('asForm').addEventListener('submit', e => { e.preventDefault(); if (busy) return; const v = $('asQ').value; $('asQ').value = ''; ask(v); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && html.classList.contains('as-open')) close(); });
  window.askSeora = id => (proj(id) ? startProject(id, proj(id).qa[0][0]) : $('asPill').click());
  setPill('Ask me'); reset();
  pill().addEventListener('mouseenter', () => { clearTimeout(foldT); pill().classList.remove('as-mini'); });
  pill().addEventListener('mouseleave', () => fold(1500));
  pill().addEventListener('focus', () => { clearTimeout(foldT); pill().classList.remove('as-mini'); });
  pill().addEventListener('blur', () => fold(1500));
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
