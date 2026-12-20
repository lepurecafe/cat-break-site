const menu = document.querySelector('.languages');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
document.addEventListener('focusin', event => {
  if (!menu.contains(event.target)) menu.open = false;
});
menu.addEventListener('keydown', event => {
  if (['ArrowUp','ArrowDown'].includes(event.key)) {
    event.preventDefault();
    menu.open = true;
    const options = [...menu.querySelectorAll('a')];
    const index = options.indexOf(document.activeElement);
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const start = index < 0 && direction < 0 ? 0 : index;
    options[(start + direction + options.length) % options.length].focus();
  }
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', () => {
    try { localStorage.setItem('little-visit.language', link.hreflang); } catch {}
    if (location.hash && document.getElementById(location.hash.slice(1))?.matches('section')) link.hash = location.hash;
  });
}
const contents = [...document.querySelectorAll('.contents a')];
function markSection() {
  const nearEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  const current = contents.filter(link => nearEnd || document.getElementById(link.hash.slice(1)).getBoundingClientRect().top < innerHeight * .28).pop();
  contents.forEach(link => {
    if (current === link) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
document.addEventListener('scroll', markSection, {passive:true});
window.addEventListener('resize', markSection);
markSection();
