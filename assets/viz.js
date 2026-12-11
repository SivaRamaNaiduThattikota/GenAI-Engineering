// Interactive figures: each .viz figure holds an SVG and a list of frames (precomputed from the
// lesson's real runs). A slider, step buttons or option buttons pick the frame; CSS animates the change.
(function () {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const GEO = { x: 'x', y: 'y', w: 'width', h: 'height', cx: 'cx', cy: 'cy', r: 'r' };

  document.querySelectorAll('.viz').forEach(fig => {
    const data = JSON.parse(fig.querySelector('script[type="application/json"]').textContent);
    const els = {};
    fig.querySelectorAll('svg [data-k]').forEach(e => { els[e.dataset.k] = e; });
    const ctl = fig.querySelector('.viz-ctl');
    const note = fig.querySelector('.viz-note');
    const n = data.frames.length;
    let cur = -1, timer = null;

    function apply(i, animate = true) {
      i = Math.max(0, Math.min(n - 1, i));
      fig.classList.toggle('noanim', !animate || still.matches);
      const f = data.frames[i];
      for (const k in els) {
        const e = els[k], a = f[k];
        if (!a) { e.style.opacity = 0; continue; }
        for (const g in GEO) if (g in a) e.style[GEO[g]] = a[g] + 'px';
        e.style.opacity = 'o' in a ? a.o : 1;
        if ('f' in a) e.style.fill = a.f;
        if ('tx' in a) e.style.transform = `translate(${a.tx}px, ${a.ty}px)`;
        if ('t' in a && e.textContent !== a.t) e.textContent = a.t;
        if ('c' in a) e.setAttribute('class', a.c);
      }
      if (note) note.innerHTML = data.notes ? data.notes[i] : '';
      cur = i;
      sync();
      if (!animate) requestAnimationFrame(() => requestAnimationFrame(() => fig.classList.remove('noanim')));
    }

    let sync = () => {};
    const label = i => data.labels ? data.labels[i] : String(i + 1);
    if (data.mode === 'slider') {
      ctl.innerHTML = `<span class="viz-name">${data.name || ''}</span><input type="range" min="0" max="${n - 1}" step="1" value="${data.start || 0}" aria-label="${data.name || 'value'}"><output></output>`;
      const range = ctl.querySelector('input'), out = ctl.querySelector('output');
      range.addEventListener('input', () => apply(+range.value));
      sync = () => { range.value = cur; out.textContent = label(cur); };
    } else if (data.mode === 'choice') {
      ctl.innerHTML = data.labels.map((l, i) => `<button type="button" data-i="${i}">${l}</button>`).join('');
      ctl.querySelectorAll('button').forEach(b => b.addEventListener('click', () => apply(+b.dataset.i)));
      sync = () => ctl.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.i === cur));
    } else {
      ctl.innerHTML = '<button type="button" data-a="prev" aria-label="Previous step">‹</button><button type="button" data-a="play">Play</button>'
        + '<button type="button" data-a="next" aria-label="Next step">›</button><span class="viz-step"></span>';
      const step = ctl.querySelector('.viz-step'), play = ctl.querySelector('[data-a=play]');
      const stop = () => { clearInterval(timer); timer = null; play.textContent = 'Play'; };
      ctl.querySelector('[data-a=prev]').addEventListener('click', () => { stop(); apply(cur - 1); });
      ctl.querySelector('[data-a=next]').addEventListener('click', () => { stop(); apply(cur + 1); });
      play.addEventListener('click', () => {
        if (timer) return stop();
        if (cur === n - 1) apply(0);
        play.textContent = 'Pause';
        timer = setInterval(() => { if (cur >= n - 1) return stop(); apply(cur + 1); }, data.interval || 1300);
      });
      sync = () => {
        step.textContent = `Step ${cur + 1} of ${n}` + (data.labels ? ' · ' + label(cur) : '');
        ctl.querySelector('[data-a=prev]').disabled = cur === 0;
        ctl.querySelector('[data-a=next]').disabled = cur === n - 1;
      };
    }
    apply(data.start || 0, false);
  });
})();
