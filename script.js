(() => {
    // Services: scroll timeline
    const m = document.querySelector('#services .wrap'), a = [...m.querySelectorAll('article')];
    const run = () => {
        const r = m.getBoundingClientRect(), y = innerHeight * .75 - r.top;
        m.style.setProperty('--fill', Math.max(0, Math.min(1, y / r.height)));
        a.forEach(e => e.classList.toggle('open', y >= e.offsetTop + 40))
    };
    addEventListener('scroll', run, { passive: true }); new ResizeObserver(run).observe(m);
})();
(() => { document.querySelectorAll('.card').forEach(c => c.onclick = () => c.setAttribute('aria-pressed', c.getAttribute('aria-pressed') != 'true')) })();
(() => {
    document.querySelector('form').onsubmit = ev => {
        ev.preventDefault(); const t = encodeURIComponent(`Name: ${n.value}\nEmail: ${e.value}\nPhone: ${p.value}\nArea: ${a.value}\nRequirement: ${r.value}`);
        out.innerHTML = `Message ready: <a href="https://wa.me/919028603666?text=${t}" target="_blank" rel="noopener">Send on WhatsApp</a><a href="mailto:info@pararobo.in?subject=Consultation%20request&body=${t}">Send by email</a>`
    }
})();
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => document.getElementById(b.dataset.go).scrollIntoView({ behavior: 'smooth' }));
const spy = () => {
    let cur = 'home'; document.querySelectorAll('body>section').forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = 'contacts';
    document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.hash === '#' + cur))
}; addEventListener('scroll', spy, { passive: true }); spy();
// About Pune: blurred photo on card backs, tilt and shine
document.querySelectorAll('#about-pune .card').forEach(c => {
    const img = c.querySelector('.f img');
    if (img) { const copy = img.cloneNode(); copy.alt = ''; c.querySelector('.bk').prepend(copy) }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    c.addEventListener('pointermove', ev => {
        if (ev.pointerType !== 'mouse') return;
        const b = c.getBoundingClientRect(), x = (ev.clientX - b.left) / b.width, y = (ev.clientY - b.top) / b.height;
        c.style.setProperty('--rx', (.5 - y) * 12 + 'deg'); c.style.setProperty('--ry', (x - .5) * 12 + 'deg');
        c.style.setProperty('--mx', x * 100 + '%'); c.style.setProperty('--my', y * 100 + '%')
    });
    c.addEventListener('pointerleave', () => ['--rx', '--ry'].forEach(v => c.style.removeProperty(v)))
});

// About: count the stats up when visible
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver(list => list.forEach(x => {
        if (!x.isIntersecting) return; io.unobserve(x.target);
        const el = x.target, end = +el.dataset.n; let start;
        requestAnimationFrame(function step(t) { start ??= t; const k = Math.min(1, (t - start) / 1400); el.textContent = Math.round(end * k); if (k < 1) requestAnimationFrame(step) })
    }), { threshold: 1 });
    document.querySelectorAll('#about [data-n]').forEach(el => io.observe(el));
}

// Mobile menu button
(() => {
    const btn = document.querySelector('.burger'), nav = document.querySelector('body>header nav');
    const set = open => { nav.classList.toggle('show', open); btn.setAttribute('aria-expanded', open) };
    btn.onclick = () => set(!nav.classList.contains('show'));
    nav.addEventListener('click', ev => { if (ev.target.closest('a')) set(false) });
    addEventListener('keydown', ev => { if (ev.key === 'Escape') set(false) });
})();
