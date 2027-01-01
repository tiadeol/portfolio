// Shared behaviour for all pages: image viewer, short clips, CV button.

// 1. Image viewer: any <img class="zoom"> opens larger when selected.
(function(){
  var imgs=[].slice.call(document.querySelectorAll('img.zoom'));
  if(!imgs.length || !window.HTMLDialogElement) return;
  var d=document.createElement('dialog'); d.className='viewer';
  d.innerHTML='<form method="dialog"><button>Close</button></form><img alt=""><p></p>';
  document.body.appendChild(d);
  var big=d.querySelector('img'), cap=d.querySelector('p');
  function open(img){
    big.src=img.currentSrc||img.src; big.alt=img.alt;
    big.className=(img.classList.contains('ink')?'ink ':'')+(img.hasAttribute('data-plate')?'plate':'');
    cap.textContent=img.getAttribute('data-caption')||'';
    d.showModal();
  }
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
  imgs.forEach(function(img){
    img.tabIndex=0; img.setAttribute('role','button');
    img.addEventListener('click',function(){ open(img); });
    img.addEventListener('keydown',function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); open(img); } });
  });
})();

// 2. Play clips only while they are on screen; not at all for people who ask for less motion.
(function(){
  var vids=[].slice.call(document.querySelectorAll('video[loop]'));
  if(!vids.length) return;
  var calm=window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(calm){ vids.forEach(function(v){ v.controls=true; }); return; }
  if(!('IntersectionObserver' in window)){ vids.forEach(function(v){ v.play().catch(function(){}); }); return; }
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.play().catch(function(){}); } else { e.target.pause(); } });
  },{threshold:.35});
  vids.forEach(function(v){ io.observe(v); });
})();

// 3. CV buttons stay hidden until assets/Sanika_Deolikar_CV.pdf exists on the site.
(function(){
  var els=[].slice.call(document.querySelectorAll('[data-cv]'));
  if(!els.length || !window.fetch || location.protocol==='file:') return;
  fetch('assets/Sanika_Deolikar_CV.pdf',{method:'HEAD'}).then(function(r){
    if(r.ok) els.forEach(function(el){ el.hidden=false; });
  }).catch(function(){});
})();
