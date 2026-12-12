(function(){
 var y=document.getElementById('year'); if(y) y.textContent=new Date().getFullYear();

 // header shadow on scroll
 var top=document.getElementById('top');
 var onScroll=function(){ if(top) top.classList.toggle('scrolled', window.scrollY>8); };
 window.addEventListener('scroll',onScroll,{passive:true}); onScroll();

 // mobile menu
 var m=document.querySelector('.menu'), n=document.getElementById('navlinks');
 if(m&&n){
  m.addEventListener('click',function(){
   var open=n.classList.toggle('open');
   m.setAttribute('aria-expanded',String(open));
   m.setAttribute('aria-label',open?'Menü schließen':'Menü öffnen');
  });
  n.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){
   n.classList.remove('open'); m.setAttribute('aria-expanded','false'); m.setAttribute('aria-label','Menü öffnen');
  });});
 }

 // map only after consent
 var btn=document.getElementById('load-map');
 if(btn){btn.addEventListener('click',function(){
  var map=document.getElementById('map'), f=document.createElement('iframe');
  f.title='Karte: Binzengrün 5, 79114 Freiburg im Breisgau';
  f.loading='lazy'; f.referrerPolicy='no-referrer';
  f.src='https://www.openstreetmap.org/export/embed.html?bbox=7.7958%2C47.9935%2C7.8258%2C48.0065&layer=mapnik&marker=48.0000818%2C7.810807';
  map.replaceChildren(f);
 });}

 // squeegee travel distance = photo width
 var shot=document.querySelector('.shot');
 var setW=function(){ if(shot) shot.style.setProperty('--w', shot.clientWidth+'px'); };
 setW(); window.addEventListener('resize',setW);

 // request builder -> WhatsApp / e-mail message
 var form=document.getElementById('req');
 if(form){
  var msgEl=document.getElementById('msg'), wa=document.getElementById('send-wa'), mail=document.getElementById('send-mail');
  var val=function(n){var x=form.querySelector('input[name="'+n+'"]:checked');return x?x.value:'';};
  var build=function(){
   var l=val('leistung'), h=val('haeufigkeit');
   var qm=(document.getElementById('qm').value||'').replace(/[^0-9]/g,'').slice(0,5);
   var ort=document.getElementById('ort').value;
   var t=(document.getElementById('termin').value||'').trim().slice(0,80);
   var lines=['Hallo SILVEX, ich möchte ein Angebot für:','• '+l+' ('+h+')'];
   if(qm) lines.push('• Größe: ca. '+qm+' m²');
   lines.push('• Ort: '+(ort||'(bitte angeben)'));
   if(t) lines.push('• Wunschtermin: '+t);
   lines.push('Vielen Dank!');
   var text=lines.join('\n');
   msgEl.textContent=text;
   wa.href='https://wa.me/491776250489?text='+encodeURIComponent(text);
   mail.href='mailto:kontakt.silvex@gmail.com?subject='+encodeURIComponent('Anfrage: '+l)+'&body='+encodeURIComponent(text);
  };
  form.addEventListener('input',build); form.addEventListener('change',build);
  form.addEventListener('submit',function(e){e.preventDefault();});
  build();
 }

 // reveal on scroll (content stays visible without JS)
 if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  var els=document.querySelectorAll('.head,.card,.why-media,.reasons li,.steps li,.area-grid>div,.contact-grid>div,.b2b-list li,.req,.faq details');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(el,i){el.classList.add('reveal'); el.style.transitionDelay=(i%3)*70+'ms'; io.observe(el);});
 }
})();
