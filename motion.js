// NWBW 모션·동작 (index.html · en/index.html 공용)
// - 코스 여정: 스크롤 진행률에 따라 러너가 고도 프로필을 달리고, 지점마다 기능 카드 전환
// - 더 많은 기능: 아코디언을 열면 오른쪽 기기 화면이 그 기능의 스크린샷으로 바뀜
// - 등장 효과: 카드가 화면에 들어올 때 페이드업
(function () {
    'use strict';

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var NS = 'http://www.w3.org/2000/svg';

    /* ---------- Journey ---------- */
    function initJourney() {
        var section = document.querySelector('[data-journey]');
        if (!section) return;
        var svg = section.querySelector('.journey-svg');
        var line = section.querySelector('.jp-line');
        var done = section.querySelector('.jp-done');
        var runner = section.querySelector('.jp-runner');
        var stopsG = section.querySelector('.jp-stops');
        var cards = Array.prototype.slice.call(section.querySelectorAll('.jcard'));
        var distEl = section.querySelector('[data-jp-dist]');
        var eleEl = section.querySelector('[data-jp-ele]');
        var gainEl = section.querySelector('[data-jp-gain]');

        var TOTAL_KM = parseFloat(section.getAttribute('data-total-km')) || 32;
        var len = line.getTotalLength();
        done.style.strokeDasharray = len + ' ' + len;

        // x(0~1000) → 경로 길이 (x가 단조 증가하는 경로라 이분 탐색)
        function lengthAtX(x) {
            var lo = 0, hi = len;
            for (var i = 0; i < 24; i++) {
                var mid = (lo + hi) / 2;
                if (line.getPointAtLength(mid).x < x) lo = mid; else hi = mid;
            }
            return (lo + hi) / 2;
        }
        function elevationAt(y) { return Math.round(180 + (230 - y) * 6.2); }

        // 누적 상승 테이블
        var SAMPLES = 200, gainTable = [0], prev = line.getPointAtLength(0).y, acc = 0;
        for (var s = 1; s <= SAMPLES; s++) {
            var py = line.getPointAtLength(lengthAtX(1000 * s / SAMPLES)).y;
            if (py < prev) acc += (prev - py) * 6.2;
            prev = py;
            gainTable.push(acc);
        }

        // 지점 마커
        var stops = cards.map(function (card) {
            var at = parseFloat(card.getAttribute('data-at'));
            var l = lengthAtX(at * 1000);
            var pt = line.getPointAtLength(l);
            var g = document.createElementNS(NS, 'g');
            g.setAttribute('class', 'jp-stop');
            var c = document.createElementNS(NS, 'circle');
            c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', 6);
            var t = document.createElementNS(NS, 'text');
            t.setAttribute('x', Math.min(965, Math.max(35, pt.x)));
            t.setAttribute('y', pt.y - 18);
            t.textContent = card.getAttribute('data-label');
            g.appendChild(c); g.appendChild(t);
            stopsG.appendChild(g);
            return { at: at, g: g, card: card };
        });

        var current = -1;
        function render(p) {
            p = Math.max(0, Math.min(1, p));
            var l = lengthAtX(p * 1000);
            var pt = line.getPointAtLength(l);
            runner.setAttribute('transform', 'translate(' + pt.x.toFixed(1) + ' ' + pt.y.toFixed(1) + ')');
            done.style.strokeDashoffset = (len - l).toFixed(1);

            var idx = 0;
            stops.forEach(function (st, i) { if (p + 0.001 >= st.at) idx = i; });
            stops.forEach(function (st, i) {
                st.g.classList.toggle('passed', i < idx);
                st.g.classList.toggle('current', i === idx);
            });
            if (idx !== current) {
                current = idx;
                cards.forEach(function (c, i) { c.classList.toggle('active', i === idx); });
            }
            if (distEl) distEl.textContent = (TOTAL_KM * p).toFixed(1) + ' km';
            if (eleEl) eleEl.textContent = elevationAt(pt.y).toLocaleString('en-US') + ' m';
            if (gainEl) gainEl.textContent = '↑ ' + Math.round(gainTable[Math.round(p * SAMPLES)]).toLocaleString('en-US') + ' m';
        }

        if (reduceMotion) {
            render(1);
            cards.forEach(function (c) { c.classList.add('active'); });
            return;
        }

        var ticking = false;
        function onScroll() {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                var r = section.getBoundingClientRect();
                var range = section.offsetHeight - window.innerHeight;
                render(range > 0 ? -r.top / range : 0);
                ticking = false;
            });
        }
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll);
        render(0);
        onScroll();
    }

    /* ---------- More features (accordion) ---------- */
    function initMore() {
        var root = document.querySelector('[data-more]');
        if (!root) return;
        var items = Array.prototype.slice.call(root.querySelectorAll('.more-item'));
        var stage = {
            p: root.querySelector('[data-stage-phone]'),
            w: root.querySelector('[data-stage-watch]'),
            i: root.querySelector('[data-stage-icon]')
        };
        var current = stage.p;

        // 스크린샷(p=iPhone, w=Watch)이 있으면 기기 화면으로, 없으면(i) 그 기능 아이콘 카드로 바꾼다
        function show(item) {
            var kind = item.getAttribute('data-kind');
            var on = stage[kind];
            if (!on) return;
            var apply = function () {
                if (kind === 'i') {
                    var tpl = root.querySelector('[data-icon-tpl="' + item.getAttribute('data-icon') + '"]');
                    on.querySelector('.ic').innerHTML = tpl ? tpl.innerHTML : '';
                    on.querySelector('b').textContent = item.querySelector('button').textContent;
                } else {
                    var img = on.querySelector('img');
                    img.src = item.getAttribute('data-src');
                    img.alt = item.getAttribute('data-alt') || '';
                }
                Object.keys(stage).forEach(function (k) { stage[k].hidden = stage[k] !== on; });
                current = on;
                requestAnimationFrame(function () { on.classList.remove('swap'); });
            };
            if (reduceMotion) { apply(); return; }
            current.classList.add('swap');
            on.classList.add('swap');
            setTimeout(apply, 180);
        }

        items.forEach(function (item) {
            var btn = item.querySelector('button');
            btn.addEventListener('click', function () {
                var opening = !item.classList.contains('open');
                items.forEach(function (o) {
                    o.classList.remove('open');
                    o.querySelector('button').setAttribute('aria-expanded', 'false');
                });
                if (opening) {
                    item.classList.add('open');
                    btn.setAttribute('aria-expanded', 'true');
                    show(item);
                }
            });
        });
    }

    /* ---------- Reveal ---------- */
    function initReveal() {
        var targets = document.querySelectorAll('.reveal-up, .rcard, .panel, .step');
        if (reduceMotion || !('IntersectionObserver' in window)) return;
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (e) {
                if (e.isIntersecting) {
                    e.target.classList.add('in');
                    io.unobserve(e.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        Array.prototype.forEach.call(targets, function (el, i) {
            el.classList.add('reveal');
            el.style.transitionDelay = (i % 3) * 90 + 'ms';
            io.observe(el);
        });
    }

    function init() {
        initJourney();
        initMore();
        initReveal();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
