// Sticky contents menu: mobile dropdown, active section highlight, hide on scroll down.
(() => {
    const header = document.getElementById('site-header');
    const toc = document.getElementById('toc');
    const button = document.getElementById('toc-btn');
    const links = [...toc.querySelectorAll('.toc-menu a')];
    const targets = links.map(link => document.querySelector(link.getAttribute('href')));

    const setOpen = open => {
        toc.classList.toggle('open', open);
        button.setAttribute('aria-expanded', String(open));
    };

    button.addEventListener('click', event => {
        event.stopPropagation();
        setOpen(!toc.classList.contains('open'));
    });
    document.addEventListener('click', event => {
        if (!toc.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && toc.classList.contains('open')) {
            setOpen(false);
            button.focus();
        }
    });
    links.forEach(link => link.addEventListener('click', () => setOpen(false)));

    let lastY = window.scrollY;
    const update = () => {
        const y = window.scrollY;
        header.classList.toggle('is-scrolled', y > 4);
        const hide = y > lastY && y > header.offsetHeight * 3 && !toc.classList.contains('open');
        header.classList.toggle('is-hidden', hide);
        lastY = y;

        // The active section is the last one whose top has passed below the header.
        const line = header.offsetHeight + 24;
        let active = 0;
        targets.forEach((target, i) => {
            if (target && target.getBoundingClientRect().top <= line) active = i;
        });
        if (window.innerHeight + y >= document.documentElement.scrollHeight - 2) {
            active = targets.length - 1;
        }
        links.forEach((link, i) => {
            link.classList.toggle('active', i === active);
            if (i === active) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    };

    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
})();
