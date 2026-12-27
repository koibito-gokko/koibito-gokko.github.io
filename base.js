// 画面が入ってきたら、ふわっと出す（全部の画面に共通。0.9秒・動きは小さく）
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const st = document.createElement('style');
  st.textContent = '.scr{opacity:0;transform:translateY(24px);transition:opacity .9s ease,transform .9s ease}.scr.is-in{opacity:1;transform:none}';
  document.head.appendChild(st);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll('.scr').forEach(s => io.observe(s));
})();
