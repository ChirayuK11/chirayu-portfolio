// Monthly Google Ads spend in ₹ lakh for Aug, Sep, Oct, Nov, e.g. [1.2, 1.4, 2.1, 3.0]
const spend = [2.27, 2.19, 4.03, 4.43];

document.querySelectorAll('img[data-optional]').forEach(img => {
  const box = img.closest('figure') || img;
  const show = () => { const p = img.closest('.proof'); if (p) p.hidden = false; };
  const hide = () => { box.hidden = true; };
  if (img.complete) img.naturalWidth ? show() : hide();
  else { img.onload = show; img.onerror = hide; }
});

if (spend.length === 4) {
  const max = Math.max(...spend);
  document.querySelectorAll('.chart-row').forEach((row, i) => {
    row.insertAdjacentHTML('beforeend', `<div class="spend-row"><i style="width:${spend[i] / max * 100}%"></i>Spend ₹${spend[i]}L</div>`);
  });
}

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll('.section').forEach(s => io.observe(s));
}
