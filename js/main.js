// ============================================================
// IRONCLAD ATHLETICS — shared site logic
// Loads content.json once and renders any element with a
// data-bind hook. Keeps every page in sync with one file.
// ============================================================

async function loadContent(){
  const res = await fetch('content.json', {cache:'no-store'});
  if(!res.ok) throw new Error('content.json failed to load');
  return res.json();
}

function setActiveNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.main-nav a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href === path || (path==='' && href==='index.html')){
      a.classList.add('active');
    }
  });
}

function wireMobileNav(){
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.main-nav');
  if(!toggle || !nav) return;
  toggle.addEventListener('click', ()=>{
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? '✕' : '☰';
  });
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click', ()=>{
    nav.classList.remove('open');
    toggle.textContent = '☰';
  }));
}

function fillSiteInfo(site){
  document.querySelectorAll('[data-bind="gymName"]').forEach(el=>el.textContent = site.gymName);
  document.querySelectorAll('[data-bind="tagline"]').forEach(el=>el.textContent = site.tagline);
  document.querySelectorAll('[data-bind="phone"]').forEach(el=>{el.textContent = site.phone; if(el.tagName==='A') el.href = 'tel:'+site.phone.replace(/[^+\d]/g,'');});
  document.querySelectorAll('[data-bind="email"]').forEach(el=>{el.textContent = site.email; if(el.tagName==='A') el.href = 'mailto:'+site.email;});
  document.querySelectorAll('[data-bind="address"]').forEach(el=>el.textContent = site.address);
  document.querySelectorAll('[data-bind="hours"]').forEach(el=>el.textContent = site.hours);
  document.title = document.title.replace('IRONCLAD ATHLETICS', site.gymName);

  const map = document.querySelector('.map-frame');
  if(map){
    map.src = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
  }
}

function renderPlans(plans, mount){
  if(!mount) return;
  mount.innerHTML = plans.map(p => `
    <div class="plan ${p.highlight ? 'featured' : ''}">
      ${p.highlight ? '<span class="tag">Most popular</span>' : ''}
      <h3>${p.name}</h3>
      <div class="price"><span class="cur">৳</span>${p.price}<span class="per">/ ${p.period}</span></div>
      <ul>${p.features.map(f=>`<li>${f}</li>`).join('')}</ul>
      <a href="contact.html" class="btn ${p.highlight ? 'btn-primary' : 'btn-ghost'}">Get started</a>
    </div>
  `).join('');
}

function initials(name){
  return name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase();
}

function renderTrainers(trainers, mount, limit){
  if(!mount) return;
  const list = limit ? trainers.slice(0, limit) : trainers;
  mount.innerHTML = list.map(t => `
    <div class="trainer">
      <div class="trainer-avatar">${initials(t.name)}</div>
      <div class="trainer-body">
        <div class="role">${t.role}</div>
        <h3>${t.name}</h3>
        <p class="bio">${t.bio}</p>
        <div class="chips">${t.specialties.map(s=>`<span class="chip">${s}</span>`).join('')}</div>
      </div>
    </div>
  `).join('');
}

async function initSite(){
  setActiveNav();
  wireMobileNav();
  document.querySelectorAll('[data-bind="year"]').forEach(el=>el.textContent = new Date().getFullYear());
  try{
    const data = await loadContent();
    fillSiteInfo(data.site);
    renderPlans(data.plans, document.querySelector('[data-mount="plans"]'));
    renderTrainers(data.trainers, document.querySelector('[data-mount="trainers-full"]'));
    renderTrainers(data.trainers, document.querySelector('[data-mount="trainers-preview"]'), 3);
  }catch(err){
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', initSite);
