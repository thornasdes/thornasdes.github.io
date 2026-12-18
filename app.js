const nav = document.querySelector('#navlinks');
const menu = document.querySelector('.menu');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation'); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); menu.setAttribute('aria-label','Open navigation'); }));
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
 document.querySelectorAll('.filter').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-pressed', String(b === btn)); });
 document.querySelectorAll('.project').forEach(p => p.hidden = btn.dataset.filter !== 'all' && !p.dataset.category.split(' ').includes(btn.dataset.filter));
}));
document.querySelectorAll('[data-print]').forEach(b => b.addEventListener('click', () => window.print()));
document.querySelector('#share').addEventListener('click', async () => {
 const status = document.querySelector('#share-status');
 const url = location.origin + location.pathname;
 try {
  if (navigator.share) { await navigator.share({title: document.title, url}); status.textContent = 'Portfolio shared.'; }
  else if (navigator.clipboard) { await navigator.clipboard.writeText(url); status.textContent = 'Portfolio link copied.'; }
  else { status.textContent = url; }
 } catch (err) { if (err.name !== 'AbortError') status.textContent = 'Share this link: ' + url; }
});
