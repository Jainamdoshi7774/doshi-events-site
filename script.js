
const btn = document.querySelector('.hamburger');
const nav = document.getElementById('siteNav');
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
if (btn && nav) {
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.style.display = expanded ? 'none' : 'flex';
  });
}
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const id = a.getAttribute('href');
    const el = document.querySelector(id);
    if(el){
      e.preventDefault();
      el.scrollIntoView({behavior:'smooth', block:'start'});
      if (window.innerWidth < 640 && nav) nav.style.display = 'none';
    }
  });
});
