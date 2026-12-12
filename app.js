const crt = document.getElementById('crt');
crt.addEventListener('click', () => { const on = document.body.classList.toggle('crt-on'); crt.setAttribute('aria-pressed', String(on)); crt.textContent = `CRT: ${on ? 'ON' : 'OFF'}`; });
document.getElementById('year').textContent = new Date().getFullYear();
const navLinks = [...document.querySelectorAll('nav a')];
const observer = new IntersectionObserver(entries => { for (const entry of entries) { if(entry.isIntersecting) { navLinks.forEach(link=>{ if(link.hash === '#' + entry.target.id) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); }); } } }, { rootMargin:'-15% 0px -55% 0px' });
navLinks.forEach(link=>observer.observe(document.querySelector(link.hash)));
