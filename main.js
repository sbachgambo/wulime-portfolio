/* ============================================================
   GCW — Portfolio motion
   Everything degrades gracefully; nothing here is required for
   the page to be readable.
   ============================================================ */
(function () {
    'use strict';

    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- Nav: background on scroll ---------- */
    var nav = document.querySelector('.site-nav');

    function onScroll() {
        if (nav) nav.classList.toggle('scrolled', window.scrollY > 24);

        var bar = document.querySelector('.progress-bar');
        if (bar) {
            var max = document.documentElement.scrollHeight - window.innerHeight;
            bar.style.transform = 'scaleX(' + (max > 0 ? window.scrollY / max : 0) + ')';
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ---------- Nav: mobile menu ---------- */
    var toggle = document.querySelector('.nav-toggle');
    var links = document.querySelector('.nav-links');

    if (toggle && links) {
        // Stagger the links as the menu opens
        Array.prototype.forEach.call(links.children, function (li, i) {
            var a = li.querySelector('a');
            if (a) a.style.setProperty('--d', 120 + i * 70 + 'ms');
        });

        toggle.addEventListener('click', function () {
            var open = links.classList.toggle('open');
            toggle.classList.toggle('open', open);
            toggle.setAttribute('aria-expanded', String(open));
            document.body.style.overflow = open ? 'hidden' : '';
        });

        links.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                links.classList.remove('open');
                toggle.classList.remove('open');
                document.body.style.overflow = '';
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && links.classList.contains('open')) {
                links.classList.remove('open');
                toggle.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                toggle.focus();
            }
        });
    }

    /* ---------- Nav: mark the current page ---------- */
    var here = location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-links a').forEach(function (a) {
        var href = a.getAttribute('href') || '';
        if (href === here && !a.classList.contains('btn')) a.classList.add('active');
    });

    /* ---------- Headline: wrap words so they can lift in ---------- */
    document.querySelectorAll('[data-split]').forEach(function (el) {
        var html = el.innerHTML;
        // Split on spaces but keep inline markup (e.g. <span class="grad">) intact
        // by only splitting text nodes.
        var walk = function (node, counter) {
            Array.prototype.slice.call(node.childNodes).forEach(function (child) {
                if (child.nodeType === 3) {
                    var frag = document.createDocumentFragment();
                    child.textContent.split(/(\s+)/).forEach(function (part) {
                        if (!part.trim()) {
                            frag.appendChild(document.createTextNode(part));
                            return;
                        }
                        var outer = document.createElement('span');
                        outer.className = 'split-line';
                        var inner = document.createElement('span');
                        inner.className = 'split-word';
                        inner.textContent = part;
                        inner.style.setProperty('--word-delay', counter.n * 70 + 'ms');
                        counter.n++;
                        outer.appendChild(inner);
                        frag.appendChild(outer);
                    });
                    node.replaceChild(frag, child);
                } else if (child.nodeType === 1) {
                    walk(child, counter);
                }
            });
        };

        if (reduced) return;
        try {
            walk(el, { n: 0 });
        } catch (err) {
            el.innerHTML = html; // never leave a headline broken
        }
    });

    /* ---------- Scroll reveal ---------- */
    var revealables = document.querySelectorAll('[data-reveal], [data-split]');

    if (!('IntersectionObserver' in window) || reduced) {
        revealables.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

        revealables.forEach(function (el) { io.observe(el); });
    }

    /* ---------- Stagger children of [data-stagger] ---------- */
    document.querySelectorAll('[data-stagger]').forEach(function (parent) {
        var step = parseInt(parent.getAttribute('data-stagger'), 10) || 90;
        parent.querySelectorAll('[data-reveal]').forEach(function (el, i) {
            el.style.setProperty('--reveal-delay', i * step + 'ms');
        });
    });

    /* ---------- Counters ---------- */
    function countUp(el) {
        var target = parseFloat(el.getAttribute('data-count'));
        var suffix = el.getAttribute('data-suffix') || '';
        var dur = 1600;
        var start = null;

        var fmt = function (n) {
            return (target % 1 ? n.toFixed(1) : Math.round(n)).toLocaleString('en-US');
        };

        if (reduced) { el.textContent = fmt(target) + suffix; return; }

        function frame(t) {
            if (start === null) start = t;
            var p = Math.min((t - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = fmt(target * eased) + suffix;
            if (p < 1) requestAnimationFrame(frame);
        }
        requestAnimationFrame(frame);
    }

    var counters = document.querySelectorAll('[data-count]');
    if (counters.length) {
        if (!('IntersectionObserver' in window)) {
            counters.forEach(countUp);
        } else {
            var cio = new IntersectionObserver(function (entries) {
                entries.forEach(function (e) {
                    if (!e.isIntersecting) return;
                    countUp(e.target);
                    cio.unobserve(e.target);
                });
            }, { threshold: 0.6 });
            counters.forEach(function (el) { cio.observe(el); });
        }
    }

    /* ---------- Rotating role text ---------- */
    var roleEl = document.querySelector('[data-roles]');
    if (roleEl) {
        var roles = roleEl.getAttribute('data-roles').split('|').map(function (s) {
            return s.trim();
        });
        var out = roleEl.querySelector('.role') || roleEl;

        if (reduced) {
            out.textContent = roles[0];
        } else {
            var ri = 0, ci = 0, deleting = false;

            (function tick() {
                var word = roles[ri];
                ci += deleting ? -1 : 1;
                out.textContent = word.slice(0, ci);

                var wait = deleting ? 45 : 85;
                if (!deleting && ci === word.length) {
                    wait = 1800;
                    deleting = true;
                } else if (deleting && ci === 0) {
                    deleting = false;
                    ri = (ri + 1) % roles.length;
                    wait = 350;
                }
                setTimeout(tick, wait);
            })();
        }
    }

    /* ---------- Card spotlight follows the cursor ---------- */
    if (!reduced && window.matchMedia('(hover: hover)').matches) {
        document.querySelectorAll('.card').forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var r = card.getBoundingClientRect();
                card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
                card.style.setProperty('--my', (e.clientY - r.top) + 'px');
            });
        });
    }

    /* ---------- Portrait tilts toward the cursor ---------- */
    var portrait = document.querySelector('.hero-portrait img');
    if (portrait && !reduced && window.matchMedia('(hover: hover)').matches) {
        window.addEventListener('mousemove', function (e) {
            var x = (e.clientX / window.innerWidth - 0.5) * 14;
            var y = (e.clientY / window.innerHeight - 0.5) * -14;
            portrait.style.transform = 'perspective(900px) rotateY(' + x + 'deg) rotateX(' + y + 'deg)';
        }, { passive: true });
    }

    /* ---------- Timeline spine draws itself in ---------- */
    document.querySelectorAll('.timeline').forEach(function (tl) {
        if (reduced || !('IntersectionObserver' in window)) {
            tl.style.setProperty('--line-progress', 1);
            return;
        }
        var tio = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (!e.isIntersecting) return;
                tl.style.setProperty('--line-progress', 1);
                tio.unobserve(tl);
            });
        }, { threshold: 0.1 });
        tio.observe(tl);
    });

    /* ---------- Project filters ---------- */
    var filters = document.querySelectorAll('.filter');
    if (filters.length) {
        var projects = document.querySelectorAll('#project-grid .project');

        filters.forEach(function (btn) {
            btn.addEventListener('click', function () {
                filters.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                var want = btn.getAttribute('data-filter');
                var delay = 0;

                projects.forEach(function (p) {
                    var match = want === 'all' || p.getAttribute('data-cat') === want;
                    p.classList.remove('pop');
                    p.classList.toggle('hidden', !match);

                    if (match && !reduced) {
                        // Restart the animation, staggered
                        void p.offsetWidth;
                        p.style.animationDelay = delay + 'ms';
                        p.classList.add('pop');
                        delay += 60;
                    }
                });
            });
        });
    }

    /* ---------- Marquee: duplicate the track for a seamless loop ---------- */
    document.querySelectorAll('.marquee').forEach(function (m) {
        var track = m.querySelector('.marquee-track');
        if (track) m.appendChild(track.cloneNode(true));
    });
}());
