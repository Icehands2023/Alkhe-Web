/* ══════════════════════════════════════════════════════════
   ALKHE ARKITEKTURA — main.js
   ══════════════════════════════════════════════════════════ */

(function(){
'use strict';

// ── SCROLL REVEAL ────────────────────────────────────────────────────────────
var observer = new IntersectionObserver(function(entries){
  entries.forEach(function(e){
    if(e.isIntersecting){ e.target.classList.add('visible'); observer.unobserve(e.target); }
  });
},{threshold:.1});
document.querySelectorAll('.reveal,.reveal-left').forEach(function(el){ observer.observe(el); });

// ── NAV SCROLL ───────────────────────────────────────────────────────────────
var nav = document.getElementById('mainNav');
if(nav){
  window.addEventListener('scroll', function(){
    nav.classList.toggle('scrolled', window.scrollY > 80);
    var btt = document.getElementById('back-to-top');
    if(btt) btt.classList.toggle('visible', window.scrollY > 600);
  },{passive:true});
}

// ── BACK TO TOP ──────────────────────────────────────────────────────────────
window.scrollToTop = function(){ window.scrollTo({top:0,behavior:'smooth'}); };

// ── SMOOTH ANCHORS ────────────────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(function(a){
  a.addEventListener('click', function(e){
    var t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});

// ── HERO ANIMATION ────────────────────────────────────────────────────────────
window.addEventListener('load', function(){
  var ht1 = document.getElementById('ht1');
  var ht2 = document.getElementById('ht2');
  var hi  = document.getElementById('heroImg');
  if(ht1) setTimeout(function(){ ht1.classList.add('slide-up'); }, 220);
  if(ht2) setTimeout(function(){ ht2.classList.add('slide-up'); }, 500);
  if(hi)  hi.classList.add('loaded');
});

// ── EXPLORAR / SCROLL TO NEXT ─────────────────────────────────────────────────
window.scrollToNext = function(){
  var t = document.getElementById('manifesto') || document.querySelector('.page-hero') || document.querySelector('main section');
  if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
};

// ── MODAL ─────────────────────────────────────────────────────────────────────
window.openModal = function(imgSrc, tag, title, body, extra){
  var m = document.getElementById('mainModal');
  if(!m) return;
  document.getElementById('modalImg').src = imgSrc;
  document.getElementById('modalTag').textContent = tag;
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = body;
  var ex = document.getElementById('modalExtra');
  if(ex) ex.innerHTML = extra || '';
  m.classList.add('open');
  document.body.style.overflow = 'hidden';
};

window.closeModal = function(e){
  var m = document.getElementById('mainModal');
  if(!m) return;
  if(e && e.target !== m && !e.target.classList.contains('modal-close')) return;
  m.classList.remove('open');
  document.body.style.overflow = '';
};

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape') window.closeModal({target: document.getElementById('mainModal')});
});

// ── CURSOR ────────────────────────────────────────────────────────────────────
var dot  = document.getElementById('cursorDot');
var ring = document.getElementById('cursorRing');
if(dot && ring){
  var mx=0,my=0,rx=0,ry=0;
  window.addEventListener('mousemove',function(e){ mx=e.clientX; my=e.clientY; },{passive:true});
  (function anim(){
    dot.style.left=mx+'px'; dot.style.top=my+'px';
    rx+=(mx-rx)*.12; ry+=(my-ry)*.12;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
    requestAnimationFrame(anim);
  })();
  document.querySelectorAll('a,button,.servicio-card,.p-card,.blog-card,.proceso-step').forEach(function(el){
    el.addEventListener('mouseenter',function(){ document.body.classList.add('cursor-hover'); });
    el.addEventListener('mouseleave',function(){ document.body.classList.remove('cursor-hover'); });
  });
}

// ── FORM ──────────────────────────────────────────────────────────────────────
window.handleForm = function(e){
  e.preventDefault();
  var sm = document.getElementById('successModal');
  if(sm) sm.style.display = 'flex';
};

// ── TICKER PAUSE ON HOVER ─────────────────────────────────────────────────────
var tt = document.querySelector('.ticker-track');
if(tt){
  tt.parentElement.addEventListener('mouseenter',function(){ tt.style.animationPlayState='paused'; });
  tt.parentElement.addEventListener('mouseleave',function(){ tt.style.animationPlayState='running'; });
}

})();

// ── HAMBURGER MENU ────────────────────────────────────────────────────────────
(function(){
  var btn     = document.querySelector('.nav-hamburger');
  var panel   = document.querySelector('.nav-mobile-panel');
  var overlay = document.querySelector('.nav-mobile-overlay');
  if(!btn || !panel) return;

  function openMenu(){
    btn.classList.add('open');
    panel.classList.add('open');
    if(overlay) overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    btn.setAttribute('aria-expanded','true');
  }
  function closeMenu(){
    btn.classList.remove('open');
    panel.classList.remove('open');
    if(overlay) overlay.classList.remove('open');
    document.body.style.overflow = '';
    btn.setAttribute('aria-expanded','false');
  }

  btn.addEventListener('click', function(){
    btn.classList.contains('open') ? closeMenu() : openMenu();
  });
  if(overlay) overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') closeMenu();
  });
  // Close on link click
  panel.querySelectorAll('a').forEach(function(a){
    a.addEventListener('click', closeMenu);
  });
})();
