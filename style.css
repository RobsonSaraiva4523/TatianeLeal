:root{
  --menu:#29245C; --card:#B49AF5; --detail:#F7F5FC;
  --g1:#468C00; --g2:#255502; --g3:#031E03;
  --coral:#F05E3B; --mustard:#F6BE3B; --sand:#F9E5C8;
  --bg:#F7F5FC; --ink:#14112E; --muted:#5d5880; --line:rgba(41,36,92,.16);
  --card-ink:#1a1440; --btn:#29245C; --btn-ink:#F7F5FC; --mb:0px;
  --radius:24px;
  box-sizing:border-box; padding-top:env(safe-area-inset-top,0px); padding-bottom:env(safe-area-inset-bottom,0px);
  color-scheme:light;
}
@media (prefers-color-scheme:dark){
  :root:not([data-theme="light"]){--bg:#0E0C22;--ink:#F7F5FC;--muted:#a9a3cc;--line:rgba(247,245,252,.14);--btn:#B49AF5;--btn-ink:#1a1440;--sand:#17132f;color-scheme:dark}
}
:root[data-theme="dark"]{--bg:#0E0C22;--ink:#F7F5FC;--muted:#a9a3cc;--line:rgba(247,245,252,.14);--btn:#B49AF5;--btn-ink:#1a1440;--sand:#17132f;color-scheme:dark}

html{scroll-behavior:smooth;scroll-padding-top:96px}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--ink);font-family:"Inter Tight",system-ui,sans-serif;font-size:18px;line-height:1.55;transition:background .4s,color .4s;overflow-x:hidden;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{max-width:100%}
.wrap{max-width:1320px;margin:0 auto;padding:0 clamp(20px,4vw,56px)}
.mono{font-family:"JetBrains Mono",monospace;font-size:12px;letter-spacing:.04em}

/* tipografia */
h1,h2,h3{margin:0;font-weight:600;letter-spacing:-.045em;line-height:.96;text-wrap:balance}
h2{font-size:clamp(42px,7vw,112px)}
h3{letter-spacing:-.03em;line-height:1.1}
p{text-wrap:pretty}
.w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em}
.w>span{display:inline-block;will-change:transform,opacity,filter;transition:opacity .25s linear,transform .25s linear,filter .25s linear}
.mb{filter:blur(var(--mb))}

/* botões (estilo shadcn) */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 20px;border-radius:10px;border:1px solid transparent;font:500 15px/1 "Inter Tight",sans-serif;white-space:nowrap;cursor:pointer;background:var(--btn);color:var(--btn-ink);box-shadow:0 1px 2px rgba(20,17,46,.12);transition:opacity .2s,background-color .2s,border-color .2s,color .2s}
.btn:hover{opacity:.9}
.btn:focus-visible,.tg:focus-visible,.ctrl button:focus-visible{outline:2px solid var(--card);outline-offset:3px}
.btn.out{background:transparent;color:var(--ink);border-color:var(--line);box-shadow:none}
.btn.out:hover{background:rgba(180,154,245,.16);opacity:1}
.btn.ghost{background:transparent;color:var(--muted);box-shadow:none;padding:0 12px}
.btn.ghost:hover{color:var(--ink);opacity:1}

/* menu */
nav{position:fixed;left:0;right:0;top:env(safe-area-inset-top,0px);z-index:50;padding:14px clamp(14px,3vw,40px)}
.bar{max-width:1320px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px;background:rgba(41,36,92,.94);backdrop-filter:blur(14px);color:#F7F5FC;border-radius:16px;padding:9px 10px 9px 22px;box-shadow:0 10px 40px rgba(14,12,34,.22)}
.logo{font-weight:700;font-size:22px;letter-spacing:-.04em}
.links{display:flex;gap:30px;font-weight:500;font-size:15.5px}
.links a{opacity:.75;transition:opacity .2s}.links a:hover{opacity:1}
.right{display:flex;gap:8px;align-items:center}
.tg{width:44px;height:44px;border-radius:10px;border:1px solid rgba(247,245,252,.22);background:transparent;color:#F7F5FC;cursor:pointer;display:grid;place-items:center;transition:background-color .2s}
.tg:hover{background:rgba(247,245,252,.1)}
.tg svg{width:20px;height:20px}
.tg .sun{display:none}
:root[data-theme="dark"] .tg .sun{display:block}:root[data-theme="dark"] .tg .moon{display:none}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) .tg .sun{display:block}:root:not([data-theme="light"]) .tg .moon{display:none}}
.bar .btn{background:var(--coral);color:#fff;height:44px;box-shadow:none}
@media(max-width:820px){.links{display:none}}

/* hero */
.hero{position:relative;min-height:100svh;color:#F7F5FC;display:flex;align-items:flex-end;overflow:hidden;background:var(--menu)}
.slides{position:absolute;inset:0}
.slide{position:absolute;inset:0;opacity:0;transition:opacity 1.4s ease,transform 8s ease;transform:scale(1.08)}
.slide.on{opacity:1;transform:scale(1)}
.slide::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(29,18,56,.3) 0,rgba(29,18,56,.55) 45%,rgba(24,14,48,.92) 100%)}
.hero .wrap{position:relative;z-index:2;width:100%;padding-top:150px;padding-bottom:clamp(100px,13vh,150px)}
.hero h1{font-size:clamp(54px,11.5vw,184px);max-width:10ch;line-height:.92;letter-spacing:-.055em}
.hero .row{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;flex-wrap:wrap;margin-top:44px}
.hero p{max-width:460px;margin:0;font-size:20px;line-height:1.45;opacity:.92}
.hero .btn{background:var(--coral);color:#fff;height:48px;padding:0 24px;font-size:16px}
.hero .btn.out{background:rgba(247,245,252,.1);color:#F7F5FC;border-color:rgba(247,245,252,.4);backdrop-filter:blur(8px)}
.hero .btn.out:hover{background:rgba(247,245,252,.2)}
.ctrl{position:absolute;z-index:3;left:50%;bottom:28px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;background:rgba(247,245,252,.14);backdrop-filter:blur(10px);padding:8px 12px;border-radius:99px}
.ctrl button{border:0;cursor:pointer;background:#F7F5FC;color:#29245C;width:32px;height:32px;border-radius:50%;display:grid;place-items:center}
.dots{display:flex;gap:6px}.dots i{width:8px;height:8px;border-radius:50%;background:rgba(247,245,252,.45);cursor:pointer;transition:.3s}.dots i.on{background:#F7F5FC;width:24px;border-radius:8px}

/* letreiro */
.mq{border-bottom:1px solid var(--line);overflow:hidden;padding:30px 0;color:var(--muted)}
.track{display:flex;gap:72px;width:max-content;animation:mq 38s linear infinite;font-size:clamp(24px,3vw,38px);font-weight:500;letter-spacing:-.03em}
.track span:nth-child(even){color:var(--coral)}
@keyframes mq{to{transform:translateX(-50%)}}

section{padding:clamp(88px,11vw,160px) 0}

/* sobre */
.about p.big{font-size:clamp(24px,3.4vw,46px);line-height:1.18;letter-spacing:-.025em;font-weight:500;max-width:22em;margin:0}
.ab{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(28px,5vw,80px);align-items:start}
.portrait{position:sticky;top:110px}
.portrait .ph{position:relative;aspect-ratio:377/412;border-radius:28px}

/* cards */
.card{background:var(--card);color:var(--card-ink);border-radius:var(--radius);padding:34px}
.card.m{background:var(--mustard);color:#241238}
.card.c{background:var(--coral);color:#fff}
.card h3{font-size:clamp(24px,2.2vw,30px);letter-spacing:-.03em;line-height:1.1}
.card p{margin:14px 0 0;font-size:16.5px;line-height:1.5;opacity:.9}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:64px}

/* galeria */
.sand{background:var(--sand)}
.gal{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:240px;gap:14px;margin-top:64px}
.t{position:relative;margin:0;border-radius:22px;overflow:hidden;background:var(--menu)}
.t .ph{position:absolute;inset:0;transition:transform .9s cubic-bezier(.2,.7,.2,1)}.t:hover .ph{transform:scale(1.05)}
.t figcaption{position:absolute;left:0;right:0;bottom:0;padding:44px 16px 14px;background:linear-gradient(transparent,rgba(20,10,30,.82));color:#fff;font-size:13px;line-height:1.35;text-transform:none;letter-spacing:0}
.t-a{grid-column:span 2}.t-b,.t-c{grid-row:span 2}.t-d{grid-column:span 2}.t-f{grid-column:span 3}

/* saúde ambiental */
.env{position:relative;color:#F2F8EA;background:linear-gradient(180deg,var(--g3) 0,var(--g2) 55%,var(--g3) 100%);border-radius:36px;margin:0 clamp(10px,2vw,28px);overflow:hidden}
.env h2{max-width:11ch}
.env .grid{display:grid;grid-template-columns:1fr 1.1fr;gap:clamp(32px,5vw,72px);margin-top:64px;align-items:stretch}
.env p{opacity:.88;max-width:34em}
.env .btn{background:var(--g1);color:#fff;margin-top:34px;box-shadow:none}
.role{margin:22px 0 0;opacity:.85}
.bio{position:relative;border-radius:24px;overflow:hidden;min-height:460px;background:var(--g3)}
.bs{position:absolute;inset:0;opacity:0;transition:opacity 1.1s ease;display:flex;align-items:flex-end;padding:28px}
.bs.on{opacity:1}
.bs.a{background:radial-gradient(70% 80% at 80% 20%,#468C00,transparent 65%),#255502}
.bs.b{background:radial-gradient(70% 80% at 20% 30%,#468C00,transparent 60%),#031E03}
.bs.c{background:radial-gradient(70% 80% at 60% 80%,#6fb81f,transparent 60%),#255502}
.bs svg{position:absolute;right:8%;top:10%;width:46%;opacity:.28}
.bs div{position:relative;background:rgba(3,30,3,.55);backdrop-filter:blur(8px);padding:16px 18px;border-radius:14px;max-width:340px}
.bs b{display:block;font-size:20px;letter-spacing:-.02em}.bs small{opacity:.8}
.bio .ctrl{bottom:16px;left:auto;right:16px;transform:none}
.bio .ctrl button{background:#468C00;color:#fff}
.bio .dots i{background:rgba(255,255,255,.4)}.bio .dots i.on{background:#fff}
.env .card{background:rgba(70,140,0,.2);color:#F2F8EA;border:1px solid rgba(159,212,90,.32)}
.env .card h3{color:#b9e87a;font-size:clamp(21px,2vw,26px)}

/* palestras */
#palestras{background:#241238;color:#F7F5FC;position:relative;overflow:hidden}
#palestras>.bgimg{opacity:.16}
#palestras>.wrap{position:relative}
.talks{display:grid;grid-template-columns:1.5fr 1fr;gap:clamp(28px,5vw,72px);align-items:start;margin-top:64px}
.list{border-top:1px solid rgba(247,245,252,.24)}
.item{display:block;padding:38px 0;border-bottom:1px solid rgba(247,245,252,.24)}
.item h3{font-size:clamp(26px,3.2vw,46px);letter-spacing:-.04em;line-height:1.05;font-weight:500;max-width:19em;transition:color .3s}
.item p{margin:16px 0 0;color:rgba(247,245,252,.78);max-width:40em;font-size:17.5px}
.item:hover h3{color:var(--mustard)}
.side{position:sticky;top:110px;margin:0}
.side .ph{position:relative;aspect-ratio:3/4;border-radius:28px}
.side figcaption{margin-top:18px;color:rgba(247,245,252,.8);font-size:13px;line-height:1.4;text-transform:none;letter-spacing:0}

/* atendimento */
.two{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:64px}
.two .card{display:flex;flex-direction:column;gap:4px;min-height:320px;padding:clamp(28px,3vw,44px)}
.two .card h3{font-size:clamp(28px,3vw,42px)}
.two .card p{margin-bottom:28px;font-size:17.5px;max-width:30em}
.two .btn{margin-top:auto;align-self:flex-start;background:var(--menu);color:#F7F5FC}
.two .card.c .btn{background:#241238}

/* livro */
.book{position:relative;background:var(--menu);color:#F7F5FC;border-radius:36px;margin:0 clamp(10px,2vw,28px);overflow:hidden}
.bgimg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.14;pointer-events:none}
.book .grid{display:grid;grid-template-columns:1.05fr 1fr;gap:clamp(32px,5vw,72px);align-items:center}
.stage{perspective:1200px;display:grid;place-items:center;padding:30px 0}
.bk{position:relative;width:min(320px,70vw);aspect-ratio:1637/2576;transform-style:preserve-3d;transform:rotateY(-28deg) rotateX(6deg);transition:transform .8s cubic-bezier(.2,.7,.2,1)}
.stage:hover .bk{transform:rotateY(-10deg) rotateX(2deg) scale(1.03)}
.bk .face{position:absolute;inset:0;padding:0;border-radius:3px 8px 8px 3px;background:linear-gradient(150deg,#B49AF5,#5b46c9 60%,#29245C);box-shadow:30px 40px 60px rgba(0,0,0,.45)}
.bk::before{content:"";position:absolute;left:0;top:2px;bottom:2px;width:30px;background:#e9e4fb;transform-origin:left;transform:rotateY(90deg) translateX(-15px) translateZ(15px);border-radius:2px}
.book h2{font-size:clamp(38px,5.6vw,88px)}
.book p{opacity:.85;max-width:30em;font-size:19px}
.book .row{display:flex;gap:12px;margin-top:32px;flex-wrap:wrap}
.book .btn{background:var(--coral);color:#fff;box-shadow:none}

/* livros recomendados */
.recs{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:64px}
.rec{min-height:240px;display:flex;flex-direction:column;justify-content:flex-start;transition:transform .4s}
.rec:hover{transform:translateY(-6px)}
.rec h3{font-size:clamp(24px,2.4vw,32px)}

/* contato */
.contact{padding-top:0;text-align:left}
.ctbox{position:relative;border-radius:36px;overflow:hidden;color:#F7F5FC}
.ctbox>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:center 35%;display:block;z-index:0}
.ctbox::before{content:"";position:absolute;inset:0;z-index:1;background:linear-gradient(110deg,rgba(36,18,56,.95) 30%,rgba(36,18,56,.55))}
.ctbox .in{position:relative;z-index:2;padding:clamp(44px,8vw,120px)}
.contact h2{font-size:clamp(42px,8.5vw,136px);max-width:12ch}
.contact .row{display:flex;gap:12px;margin-top:48px;flex-wrap:wrap}
.ctbox .btn{background:var(--coral);color:#fff;box-shadow:none}
.ctbox .btn.out{background:transparent;border-color:rgba(247,245,252,.4)}
.ctbox .btn.ghost{background:transparent;color:#F7F5FC;opacity:.8}

footer{border-top:1px solid var(--line);padding:30px 0 44px;color:var(--muted);font-size:15px}
footer .wrap{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap}

/* imagens */
.ph{overflow:hidden;background-size:cover;background-position:center;background-repeat:no-repeat}
.ph>img,.slide>img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.slide{background-position:center 30%}

@media(prefers-reduced-motion:reduce){.track{animation:none}.w>span{transition:none}.slide{transition:opacity .4s}}

/* ===== TABLET E MOBILE ===== */
@media (max-width:960px){
  .stats{grid-template-columns:1fr}
}
@media (max-width:860px){
  body{font-size:16.5px}
  section{padding:68px 0}
  h2{font-size:clamp(36px,10.5vw,58px)}

  nav{padding:10px}
  .bar{padding:8px 8px 8px 16px;border-radius:14px}
  .logo{font-size:19px}
  .bar .btn{padding:0 14px;height:42px}
  .bar .btn span{display:inline}
  .tg{width:42px;height:42px}

  .hero .wrap{padding-top:110px;padding-bottom:96px}
  .hero h1{font-size:clamp(42px,13vw,72px);max-width:none}
  .hero p{font-size:17px}
  .hero .row{flex-direction:column;align-items:stretch;gap:22px;margin-top:26px}
  .hero .row>div{flex-direction:column}
  .hero .btn{width:100%}

  .track{font-size:21px;gap:44px}
  .mq{padding:20px 0}

  .ab,.talks,.two,.env .grid,.book .grid,.recs{grid-template-columns:1fr}
  .portrait{position:relative;top:0;max-width:380px}
  .side{position:relative;top:0;margin-top:8px}
  .card{padding:26px;border-radius:20px}

  .gal{grid-template-columns:repeat(2,1fr);grid-auto-rows:170px;margin-top:36px;gap:10px}
  .t{border-radius:16px}
  .t-a,.t-d,.t-e,.t-f{grid-column:span 2}.t-b,.t-c{grid-row:span 2}

  .env,.book{border-radius:26px}
  .env .grid{margin-top:36px;gap:28px}
  .env h2{max-width:none}
  .env .btn{width:100%}
  .bio{min-height:340px}
  .bs svg{width:55%}
  .stats{margin-top:36px}

  .talks{margin-top:36px}
  .item{padding:26px 0}
  .item h3{font-size:clamp(22px,6.4vw,30px)}
  .item p{font-size:16px}

  .two{margin-top:36px}
  .two .card{min-height:0}
  .two .btn{width:100%;margin-top:8px}

  .book .grid{gap:24px}
  .bk{transform:rotateY(-14deg) rotateX(3deg)}
  .book .btn{width:100%}

  .recs{margin-top:36px}
  .rec{min-height:0}

  .ctbox{border-radius:26px}
  .ctbox .in{padding:44px 22px}
  .contact h2{font-size:clamp(36px,11vw,56px);max-width:none}
  .contact .row{flex-direction:column;align-items:stretch;margin-top:30px}
  .btn{height:auto;min-height:46px;padding-top:12px;padding-bottom:12px;white-space:normal;overflow-wrap:anywhere;text-align:center}
  .ctbox .btn,.contact .btn{width:100%}

  footer .wrap{flex-direction:column;gap:6px}
}
@media (max-width:380px){
  .gal{grid-template-columns:1fr;grid-auto-rows:210px}
  .t-a,.t-d,.t-e,.t-f{grid-column:auto}
  .t-b,.t-c{grid-row:auto}
  .bar .btn{display:none}
}
