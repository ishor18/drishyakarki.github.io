// The experience section is a mountain trail that plays once when it comes into view. The sun climbs
// from the first job to the current one, and each job appears when it gets there.
// It adapts to the number of jobs in content.js.
document.addEventListener('DOMContentLoaded', () => {
    const journey = document.querySelector('.journey');
    if (!journey) return;
    // Without this script the jobs are simply listed.
    journey.classList.add('playing');

    const list = journey.querySelector('ol');
    const stops = [...list.children];
    const svg = journey.querySelector('svg');
    const hill = svg.querySelector('.journey-hill');
    const track = svg.querySelector('.journey-track');
    const line = svg.querySelector('.journey-line');
    const sun = svg.querySelector('.journey-sun');

    // Milliseconds per job. Six jobs take about five seconds.
    const TRAVEL = 600;
    const REST = 230;
    const DURATION = stops.length * (TRAVEL + REST);

    let distances = [];
    let elapsed = 0;
    let previous = 0;

    const toPath = (points) => `M${points.map(p => p.map(Math.round).join(' ')).join('L')}`;

    // Wide screens get a ridge that climbs to the right, phones a line that runs down.
    const draw = () => {
        const wide = matchMedia('(min-width: 62.5em)').matches;
        // Sizes below are for normal text and grow with it.
        const unit = parseFloat(getComputedStyle(document.documentElement).fontSize) / 16;
        const edge = wide ? 64 * unit : 0;
        const width = list.clientWidth;
        const trail = [];
        const stopIndexes = [];

        if (wide) {
            const step = width / stops.length;
            const climb = 170 * unit / Math.max(1, stops.length - 1);
            const dips = [[0.2, 16], [0.36, 7], [0.55, 24], [0.68, 14], [0.84, 20]];
            trail.push([-edge, 262 * unit], [-edge / 2, 238 * unit]);
            stops.forEach((stop, i) => {
                const x = i * step + 10 * unit;
                const y = 216 * unit - i * climb;
                stop.style.setProperty('--y', `${y}px`);
                stopIndexes.push(trail.length);
                trail.push([x, y]);
                if (i === stops.length - 1) return;
                dips.forEach(([part, dip], n) => {
                    trail.push([x + part * step, y - part * climb + (dip + ((i * 5 + n * 3) % 7) - 3) * unit]);
                });
            });
        } else {
            stops.forEach((stop, i) => {
                stop.style.removeProperty('--y');
                stopIndexes.push(i);
                trail.push([11 * unit, stop.offsetTop + 13 * unit]);
            });
        }

        const height = list.offsetHeight;
        svg.setAttribute('viewBox', `${-edge} 0 ${width + 2 * edge} ${height}`);
        sun.setAttribute('r', 11 * unit);
        track.setAttribute('d', toPath(trail));
        line.setAttribute('d', toPath(trail));

        const [x, y] = trail.at(-1);
        const rest = width + edge - x;
        hill.setAttribute('d', !wide ? '' : `${toPath([
            ...trail, [x + rest * 0.2, y + 20 * unit], [x + rest * 0.45, y + 13 * unit], [x + rest * 0.7, y + 40 * unit],
            [x + rest, y + 52 * unit], [width + edge, height], [-edge, height]
        ])}Z`);

        let total = 0;
        const lengths = trail.map((p, i) => {
            if (i > 0) total += Math.hypot(p[0] - trail[i - 1][0], p[1] - trail[i - 1][1]);
            return total;
        });
        const scale = total > 0 ? line.getTotalLength() / total : 1;
        distances = stopIndexes.map(i => lengths[i] * scale);
    };

    const show = () => {
        const current = Math.min(stops.length - 1, Math.floor(elapsed / (TRAVEL + REST)));
        const part = Math.min(1, (elapsed - current * (TRAVEL + REST)) / TRAVEL);
        const eased = part < 0.5 ? 2 * part * part : 1 - 2 * (1 - part) * (1 - part);
        const from = current > 0 ? distances[current - 1] : 0;
        const distance = from + (distances[current] - from) * eased;
        const point = line.getPointAtLength(distance);

        sun.setAttribute('cx', point.x);
        sun.setAttribute('cy', point.y);
        line.setAttribute('stroke-dasharray', `${distance} 99999`);
        stops.forEach((stop, i) => {
            stop.classList.toggle('reached', i < current || (i === current && part === 1));
            stop.classList.toggle('current', i === current && part === 1);
        });
    };

    const tick = (now) => {
        // The first frame can carry a time from just before play was called.
        const passed = Math.max(0, Math.min(60, now - previous));
        elapsed = Math.min(DURATION, elapsed + passed);
        previous = now;
        show();
        if (elapsed < DURATION) requestAnimationFrame(tick);
    };

    const play = () => {
        previous = performance.now();
        requestAnimationFrame(tick);
    };

    const redraw = () => {
        draw();
        show();
    };

    // People who asked their device for less motion see the finished trail.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        elapsed = DURATION;
    } else {
        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            observer.disconnect();
            play();
        }, { rootMargin: '0px 0px -35% 0px' });
        observer.observe(journey);
    }

    redraw();
    addEventListener('resize', redraw);
    document.fonts.ready.then(redraw);
});
