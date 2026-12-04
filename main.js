/* ============================================================
   Gambo Cosmos Wulime — Portfolio behaviour
   Deliberately small. Nothing here is required to read the page:
   with scripts off, every element renders in its final state.
   ============================================================ */
(function () {
    'use strict';

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Nav: hairline appears once the page scrolls ---------- */
    var nav = document.querySelector('.nav');
    function onScroll() {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Nav: mobile menu ---------- */
    var toggle = document.querySelector('.nav-toggle');
    var menu = document.getElementById('nav-menu');

    function setMenu(open) {
        menu.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.style.overflow = open ? 'hidden' : '';
    }

    if (toggle && menu) {
        toggle.addEventListener('click', function () {
            setMenu(toggle.getAttribute('aria-expanded') !== 'true');
        });
        menu.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && menu.classList.contains('open')) {
                setMenu(false);
                toggle.focus();
            }
        });
        // Rotating a tablet past the breakpoint shouldn't leave the page locked
        window.matchMedia('(min-width: 961px)').addEventListener('change', function (e) {
            if (e.matches) setMenu(false);
        });
    }

    /* ---------- Stagger children of [data-stagger] ---------- */
    document.querySelectorAll('[data-stagger]').forEach(function (parent) {
        var step = parseInt(parent.getAttribute('data-stagger'), 10) || 80;
        parent.querySelectorAll('[data-reveal]').forEach(function (el, i) {
            el.style.setProperty('--d', Math.min(i, 6) * step + 'ms');
        });
    });

    /* ---------- Scroll reveal ---------- */
    var revealables = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) {
        revealables.forEach(function (el) { el.classList.add('in'); });
    } else {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('in');
                io.unobserve(entry.target);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
        revealables.forEach(function (el) { io.observe(el); });
    }

    /* ---------- Project filters ---------- */
    var filters = document.querySelectorAll('.filter');
    var projects = document.querySelectorAll('.proj');
    var status = document.getElementById('filter-status');

    filters.forEach(function (btn) {
        btn.addEventListener('click', function () {
            var want = btn.getAttribute('data-filter');
            var shown = 0;

            filters.forEach(function (b) {
                b.setAttribute('aria-pressed', String(b === btn));
            });

            projects.forEach(function (p) {
                var match = want === 'all' || p.getAttribute('data-cat') === want;
                p.hidden = !match;
                if (match) {
                    shown++;
                    p.classList.add('in'); // never leave a filtered-in card invisible
                }
            });

            if (status) status.textContent = shown + (shown === 1 ? ' project' : ' projects') + ' shown';
        });
    });

    /* ---------- CV: print to PDF ---------- */
    document.querySelectorAll('[data-print]').forEach(function (btn) {
        btn.addEventListener('click', function () { window.print(); });
    });

    /* ---------- Contact: copy-email button (enhancement only) ---------- */
    if (navigator.clipboard) {
        document.querySelectorAll('.contact-email').forEach(function (link) {
            var address = link.getAttribute('href').replace(/^mailto:/, '');
            var row = document.createElement('div');
            row.className = 'email-row';
            link.parentNode.insertBefore(row, link);
            row.appendChild(link);

            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'copy';
            btn.textContent = 'Copy email';
            row.appendChild(btn);

            var timer;
            btn.addEventListener('click', function () {
                navigator.clipboard.writeText(address).then(function () {
                    btn.textContent = 'Copied ✓';
                    btn.classList.add('done');
                    clearTimeout(timer);
                    timer = setTimeout(function () {
                        btn.textContent = 'Copy email';
                        btn.classList.remove('done');
                    }, 2000);
                });
            });
        });
    }

    /* ---------- Footer year ---------- */
    document.querySelectorAll('[data-year]').forEach(function (el) {
        el.textContent = new Date().getFullYear();
    });
}());
