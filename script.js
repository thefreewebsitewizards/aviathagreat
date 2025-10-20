// Intersection Observer for reveal-on-scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in-view'); io.unobserve(e.target);} });
},{threshold:0.18});
revealEls.forEach(el=>io.observe(el));

// Parallax hero background
const heroBg = document.querySelector('.hero-bg');
function parallax(){
  const y = window.scrollY * 0.15; // subtle parallax
  heroBg.style.transform = `translateY(${y}px)`;
}
window.addEventListener('scroll', parallax);

// Brands logos marquee
(function initLogos(){
  const logosEl = document.getElementById('logos');
  if(!logosEl) return;
  const sources = [
    'assets/logo (1).png','assets/logo (2).png','assets/logo (3).png','assets/logo (4).png',
    'assets/logo (5).png','assets/logo (6).png','assets/logo (7).png','assets/logo (8).png',
    'assets/logo (9).jpg','assets/logo (10).jpg'
  ];
  const makeImg = (src)=>{ const img = new Image(); img.src = src; img.alt = 'Brand logo'; return img; };
  // populate twice for seamless loop
  [...sources, ...sources].forEach(src=> logosEl.appendChild(makeImg(src)));
})();

// Portfolio grid with View More / Less
(function initPortfolio(){
  const grid = document.getElementById('portfolioGrid');
  const toggle = document.getElementById('portfolioToggle');
  if(!grid || !toggle) return;
  const items = [
    {t:'B&B Theatres', s:'assets/portfolio (1).mp4'},
    {t:'Kansas City Fashion Week Media Team', s:'assets/portfolio (13).mp4'},
    {t:'Birdies KC', s:'assets/portfolio (12).mp4'},
    {t:'Beauty Icon', s:'assets/portfolio (10).mp4'},
    {t:'Paint Nail Bar', s:'assets/portfolio (11).mp4'},
    {t:'The Comedy Club', s:'assets/portfolio (9).mp4'},
    {t:'Luna Beauty Supply', s:'assets/portfolio (8).mp4'},
    {t:'Greenlight Dispensary', s:'assets/portfolio (14).mp4'},
    {t:'M1 AI Phone Assistant', s:'assets/portfolio (7).mp4'},
    {t:'Woodstock', s:'assets/portfolio (6).mp4'},
    {t:'Hen House', s:'assets/portfolio (5).mp4'},
    {t:'Welling AI App', s:'assets/portfolio (4).mp4'},
    {t:'Fareway Meat Market', s:'assets/portfolio (3).mp4'},
    {t:'Jonny Pops', s:'assets/portfolio (4).mp4'}
  ];
  let visible = 4;
  function render(){
    grid.innerHTML = '';
    items.slice(0, visible).forEach(({t,s})=>{
      const card = document.createElement('div');
      card.className = 'video-card';
      const vid = document.createElement('video');
      vid.src = s; vid.muted = true; vid.loop = true; vid.preload = 'metadata'; vid.setAttribute('playsinline','');
      // Prime first frame so the video itself appears as thumbnail
      vid.addEventListener('loadedmetadata', ()=> { try { vid.currentTime = 0.1; } catch(e){} });
      vid.addEventListener('loadeddata', ()=> { try { vid.pause(); } catch(e){} });
      const overlay = document.createElement('div'); overlay.className = 'overlay';
      const play = document.createElement('div'); play.className = 'play'; play.textContent = '▶';
      overlay.appendChild(play);
      const title = document.createElement('div'); title.className='title'; title.textContent = t;
      card.append(vid, overlay, title);
      // Use video preview instead of poster; play on hover
      card.addEventListener('mouseenter', ()=> { vid.play().catch(()=>{}); });
      card.addEventListener('mouseleave', ()=> { vid.pause(); vid.currentTime = 0; });
      // Open modal with sound and controls on click
      card.addEventListener('click', ()=> openVideoModal(s, t));
      grid.appendChild(card);
    });
    toggle.textContent = (visible >= items.length) ? 'View Less' : 'View More';
  }
  render();
  toggle.addEventListener('click',()=>{
    if(visible >= items.length){ visible = 4; }
    else{ visible = Math.min(visible+4, items.length); }
    render();
  });
})();

// Reviews slider
(function initReviews(){
  const track = document.getElementById('reviewsTrack');
  const prev = document.querySelector('.reviews .prev');
  const next = document.querySelector('.reviews .next');
  if(!track) return;
  const data = [
    {n:'Fresenius Supes', d:'Feb 23, 2023'},
    {n:'Sweet Tea', d:'Nov 19, 2021'},
    {n:'Punchie Nella', d:'Nov 11, 2021'},
    {n:'Crysteal Jenkins', d:'Oct 23, 2021'},
    {n:'Karly Margarete McNeil', d:'Oct 15, 2021'},
    {n:'Anna W', d:'Sept 25, 2021'},
    {n:'D', d:'Sept 25, 2021'}
  ];
  const tags = ['Empowering','Professional','Creative'];
  data.forEach(r=>{
    const card = document.createElement('article'); card.className='review-card';
    const head = document.createElement('div'); head.className='review-head';
    const name = document.createElement('strong'); name.textContent = r.n;
    const right = document.createElement('div'); right.innerHTML = `<span class="stars">★★★★★</span> <small>${r.d}</small>`;
    head.append(name,right);
    const text = document.createElement('p'); text.textContent = 'Absolutely wonderful to collaborate with — on-time, creative, and confident on set.';
    const badgeWrap = document.createElement('div'); badgeWrap.className='badges';
    tags.forEach(t=>{ const b=document.createElement('span'); b.className='badge'; b.textContent=t; badgeWrap.appendChild(b); });
    card.append(head,text,badgeWrap);
    track.appendChild(card);
  });
  const slider = document.querySelector('.reviews .slider');
  const cardsPerView = 3;
  const totalCards = data.length;
  const totalPages = Math.ceil(totalCards / cardsPerView);
  let page = 0;
  function update(){
    const firstIndex = page * cardsPerView;
    const firstCard = track.children[firstIndex];
    const offset = firstCard ? firstCard.offsetLeft : 0;
    track.style.transform = `translateX(-${offset}px)`;
  }

  update();
  window.addEventListener('resize', update);
  prev?.addEventListener('click',()=>{ if(page>0){ page--; update(); resetTimer(); } });
  next?.addEventListener('click',()=>{ if(page<totalPages-1){ page++; update(); resetTimer(); } });
  let timer = setInterval(()=>{ page=(page+1)%totalPages; update(); }, 5000);
  function resetTimer(){ clearInterval(timer); timer = setInterval(()=>{ page=(page+1)%totalPages; update(); }, 5000); }
})();

function applyWavyText(selector, text) {
  let delay = 200;
  const el = document.querySelector(selector);
  if (!el) return;

  // Split text into spans
  el.innerHTML = text
    .split("")
    .map(letter => `<span>${letter}</span>`)
    .join("");

  // Apply staggered animation
  Array.from(el.children).forEach((span, index) => {
    setTimeout(() => {
      span.classList.add("wavy");
    }, index * 60 + delay);
  });
}

// Apply to .lux
document.addEventListener("DOMContentLoaded", () => {
  const luxEl = document.querySelector(".lux");
  if (luxEl) {
    const text = luxEl.textContent;
    applyWavyText(".lux", text);
  }
  if (window.feather && typeof window.feather.replace === "function") {
    window.feather.replace();
  }
});

// Video modal: zoom to original size, play with sound, and close
function openVideoModal(src, title){
  const modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML = `
    <div class="modal-content">
      <button class="close-btn" aria-label="Close">×</button>
      <video src="${src}" controls autoplay playsinline></video>
      ${title ? `<div class="modal-title">${title}</div>` : ''}
    </div>`;
  document.body.appendChild(modal);
  const videoEl = modal.querySelector('video');
  videoEl.muted = false; // ensure sound
  videoEl.volume = 1;
  videoEl.addEventListener('loadedmetadata', ()=> { videoEl.play().catch(()=>{}); });
  const onKey = (e)=>{ if(e.key === 'Escape'){ close(); } };
  const close = ()=>{ try{ videoEl.pause(); }catch(_){} document.removeEventListener('keydown', onKey); modal.remove(); };
  modal.addEventListener('click',(e)=>{ if(e.target === modal) close(); });
  modal.querySelector('.close-btn').addEventListener('click', (e)=>{ e.stopPropagation(); close(); });
  document.addEventListener('keydown', onKey);
}

document.addEventListener('DOMContentLoaded', () => {
  const to = 'AviaThaGreat@gmail.com';
  const subject = 'Collaboration Inquiry';
  const body = "Hello Avia, I'd like to discuss a collaboration.";

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const mailtoUrl = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  ['gmailLink', 'footerGmailLink', 'footerGmailIcon'].forEach(id => {
    const a = document.getElementById(id);
    if (!a) return;
    a.href = gmailUrl;
    a.target = '_blank';
    a.rel = 'noopener';
    a.addEventListener('error', () => { a.href = mailtoUrl; });
  });

  // Mobile nav toggle
  const openBtn = document.getElementById('openMenu');
  const closeBtn = document.getElementById('closeMenu');
  const overlay = document.getElementById('mobileNav');
  const panel = overlay ? overlay.querySelector('.panel') : null;
  const openMenu = () => { if (overlay){ overlay.classList.add('open'); document.body.style.overflow = 'hidden'; } };
  const closeMenu = () => { if (overlay){ overlay.classList.remove('open'); document.body.style.overflow = ''; } };
  openBtn?.addEventListener('click', openMenu);
  closeBtn?.addEventListener('click', closeMenu);
  overlay?.addEventListener('click', (e) => { if (e.target === overlay) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay?.classList.contains('open')) closeMenu(); });
  overlay?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

  if (window.feather && typeof window.feather.replace === 'function') {
    window.feather.replace();
  }
});
