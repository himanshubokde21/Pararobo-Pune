(() => {
    const m = document.querySelector('#services .wrap'), a = [...m.querySelectorAll('article')]; let len = 0, at = [];
    function draw() {
        const pt = a.map(e => [e.offsetLeft + e.offsetWidth / 2, e.offsetTop + 145]); let d = 'M' + pt[0]; at = [0];
        for (let i = 1; i < 6; i++) { d += ' L' + pt[i]; line.setAttribute('d', d); at.push(line.getTotalLength()) } len = at[5]; line.style.strokeDasharray = len; scroll_()
    }
    function scroll_() {
        const r = m.getBoundingClientRect(); let p = Math.max(0, Math.min(1, (innerHeight * .8 - r.top) / (r.height * .9)));
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) p = 1;
        line.style.strokeDashoffset = len * (1 - p); a.forEach((e, i) => e.classList.toggle('open', p > 0 && len * p >= at[i] - 5))
    }
    addEventListener('scroll', scroll_, { passive: true }); new ResizeObserver(draw).observe(m);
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