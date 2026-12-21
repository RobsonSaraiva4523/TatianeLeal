(function(){
  var root=document.documentElement, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* modo escuro */
  var tg=document.getElementById('tg');
  try{var s=localStorage.getItem('theme');if(s)root.setAttribute('data-theme',s)}catch(e){}
  tg.addEventListener('click',function(){
    var cur=root.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
    var nx=cur==='dark'?'light':'dark';root.setAttribute('data-theme',nx);
    try{localStorage.setItem('theme',nx)}catch(e){}
  });

  /* marquee duplicado */
  var mq=document.getElementById('mq');mq.innerHTML+=mq.innerHTML;

  /* scroll-trigger nos títulos: palavra por palavra, ligado ao scroll */
  var titles=[].slice.call(document.querySelectorAll('.split'));
  titles.forEach(function(t){
    var words=t.textContent.trim().split(/\s+/);
    t.setAttribute('aria-label',t.textContent.trim());
    t.innerHTML=words.map(function(w){return '<span class="w" aria-hidden="true"><span>'+w+'</span></span>'}).join(' ');
  });
  function clamp(v){return Math.max(0,Math.min(1,v))}
  function updateTitles(){
    var vh=innerHeight;
    titles.forEach(function(t){
      var r=t.getBoundingClientRect(), p=reduce?1:clamp((vh*0.95-r.top)/(vh*0.5));
      var ws=t.querySelectorAll('.w>span'), n=ws.length;
      for(var i=0;i<n;i++){
        var wp=clamp(p*1.7-(i/n)*0.7);
        ws[i].style.opacity=wp;
        ws[i].style.transform='translateY('+((1-wp)*105)+'%)';
        ws[i].style.filter='blur('+((1-wp)*10)+'px)';
      }
    });
  }

  /* reveal ao rolar */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);var b=e.target.querySelector('[data-n]');if(b)count(b)}})},{threshold:.15});
  [].forEach.call(document.querySelectorAll('.rv'),function(el){io.observe(el)});
  function count(b){
    var to=+b.getAttribute('data-n'),t0=null,suf=to>=15?'+':'';
    if(reduce){b.textContent=to+suf;return}
    (function f(t){if(!t0)t0=t;var p=clamp((t-t0)/1400);b.textContent=Math.round(to*(1-Math.pow(1-p,3)))+(p===1?suf:'');if(p<1)requestAnimationFrame(f)})(performance.now());
  }

  /* motion blur pela velocidade do scroll */
  var last=scrollY,cur=0;
  function loop(){
    var y=scrollY,v=Math.abs(y-last);last=y;
    var target=reduce?0:Math.min(v/9,4);
    cur+=(target-cur)*.18; if(cur<.05)cur=0;
    root.style.setProperty('--mb',cur.toFixed(2)+'px');
    updateTitles();
    requestAnimationFrame(loop);
  }
  loop();

  /* carrosséis */
  function carousel(sel,dotsId,btnId,cls,ms){
    var els=[].slice.call(document.querySelectorAll(sel)),d=document.getElementById(dotsId),btn=document.getElementById(btnId),i=0,play=!reduce,tm;
    els.forEach(function(_,k){var x=document.createElement('i');x.onclick=function(){go(k);restart()};d.appendChild(x)});
    function go(k){i=(k+els.length)%els.length;els.forEach(function(e,j){e.classList.toggle('on',j===i)});[].forEach.call(d.children,function(x,j){x.classList.toggle('on',j===i)})}
    function restart(){clearInterval(tm);if(play)tm=setInterval(function(){go(i+1)},ms)}
    btn.onclick=function(){play=!play;btn.innerHTML=play?'<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><rect x="1" y="1" width="3.5" height="10"/><rect x="7.5" y="1" width="3.5" height="10"/></svg>':'<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor"><path d="M2 1l9 5-9 5z"/></svg>';restart()};
    go(0);restart();
  }
  carousel('#hs .slide','hd','hp','on',6000);
  carousel('#bc .bs','bd','bp','on',5000);
})();
