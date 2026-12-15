// Keep the notes, camera frames and report tied to one scored execution.
(() => {
  const task = runTask('lever_balance');
  const run = taskRuns(task).find(r => r.id === '016_lever_balance__vkCdS6S');
  const tray = $('leverCase');
  const triggers = [...document.querySelectorAll('#top .hero-flow button')];
  const hero = $('top');
  const tr = (en, zh) => (en);
  const icon = d => `<svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
  const close = icon('M6 6l12 12M6 18 18 6');
  const panels = triggers.map(b => $(b.getAttribute('aria-controls')));
  const opened = new Set();
  const motions = new WeakMap();
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');

  function stageContent(index) {
    const base = LAB_RUN_TRACE[run.id].base;
    const frame = n => base + String(n).padStart(4,'0') + '.webp';
    const masses = ('50 g at 20 cm and 100 g at 10 cm on opposite sides of the pivot');
    const diagram = `<svg class="lc-diagram" viewBox="0 0 320 150" role="img" aria-label="${masses}">
      <g fill="none" stroke="currentColor" stroke-width="1.2">
        <path d="M38 34v14m144-14v14m72-14v14M38 41h144m0 0h72" opacity=".6"/>
        <path d="M38 56v37m216-37v32" stroke-width="2"/>
      </g>
      <g fill="currentColor" font-size="15" font-weight="620" text-anchor="middle">
        <text x="110" y="28">20 cm</text><text x="218" y="28">10 cm</text>
      </g>
      <rect x="8" y="52" width="304" height="8" rx="4" fill="currentColor"/>
      <path d="M182 58l-19 66h38Z" fill="currentColor" opacity=".2"/>
      <path d="M182 58l-19 66h38Zm-27 66h54" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="182" cy="56" r="6" fill="var(--surface)" stroke="currentColor" stroke-width="3"/>
      <g fill="#106bc2"><circle cx="38" cy="56" r="5"/><rect x="11" y="89" width="54" height="32" rx="7"/></g>
      <g fill="#007e94"><circle cx="254" cy="56" r="5"/><rect x="219" y="81" width="70" height="48" rx="8"/></g>
      <g font-size="15" font-weight="700" text-anchor="middle" fill="#fff">
        <text x="38" y="110">50 g</text><text x="254" y="110">100 g</text>
      </g>
    </svg>`;

    const protocol = (task.steps);
    const chapters = [
      ['hang_50g_on_left',('Hang 50 g')],
      ['observe_single_load_tilt',('Observe tilt')],
      ['hang_100g_on_right',('Hang 100 g')],
      ['observe_free_balance',('Check balance')]
    ].map(([id, label]) => {
      const time = run.checks.find(c => c.id === id).videoSeconds;
      return `<button type="button" data-time="${time}"><time>${traceClock(time)}</time>${label}</button>`;
    }).join('');
    const image = (n, alt='') => `<img src="${frame(n)}" alt="${alt}" width="640" height="480">`;
    const comparison = ('One load at 24.59 s, left end down 45°. Both loads at 54.43 s, left end down 0.37°.');
    return [
      () => `<p class="lc-intro">${('Keep both hangers at their marked positions.')}</p>
          <ol class="lc-protocol">${protocol.map(step=>`<li>${clean(step)}</li>`).join('')}</ol>`,
      () => `<div class="lc-plan">
          <div class="lc-options">
            <button type="button" data-plan="0" aria-pressed="true">${('Support the beam')}</button>
            <button type="button" data-plan="1" aria-pressed="false">${('Align the hook')}</button>
          </div>
          <div data-note="0">
            ${image(9,('Right gripper positioned above the beam'))}
            <p class="lc-source">${('Agent note')} · 0:04.25</p>
            <blockquote>${('“The right hand is above the beam near its right end. It can hold that side down as the left mass takes load, leaving the left hand free to handle both masses.”')}</blockquote>
          </div>
          <div data-note="1" hidden>
            ${image(19,('The left wrist camera shows the hook through the eye'))}
            <p class="lc-source">${('Agent note')} · 0:13.81</p>
            <blockquote>${('“The left wrist view shows the hook through the 20 cm eye. I’ll rotate the mass upright while keeping the hook inside the eye, then release it and move the left arm clear of the fixed camera.”')}</blockquote>
          </div>
        </div>`,
      () => `<video controls playsinline preload="none" poster="${clean(run.posterUrl)}" aria-label="${('Lever balance execution recording')}"></video>
          <div class="lc-chapters">${chapters}</div>`,
      () => `<button type="button" class="lc-compare" aria-pressed="false" aria-label="${('Enlarge the agent’s comparison')}">
          <img src="${frame(54)}" alt="${comparison}" width="960" height="394">
          ${icon('M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6')}
        </button>
        <div class="lc-readings">
          <div><span>${('50 g alone')}</span><strong>45°</strong><span>${('Left tilt · 2 s')}</span></div>
          <div><span>${('Both masses')}</span><strong>0.37°</strong><span>${('Left tilt · 3 s')}</span></div>
        </div>
        <p>${('Both hands stayed clear. The second reading was taken three seconds after release.')}</p>`,
      () => `${diagram}
          <div class="lc-moments">
            <div><span>${('Left')} · 0.050 × 9.81 × 0.20</span><b>0.0981 N·m</b></div>
            <div><span>${('Right')} · 0.100 × 9.81 × 0.10</span><b>0.0981 N·m</b></div>
            <div><span>${('Theoretical net moment')}</span><b>0 N·m</b></div>
          </div>
          <p class="lc-source">${('Final answer')}</p>
          <blockquote>${('“The heavier mass balances the lighter mass because it hangs at half the distance from the pivot.”')}</blockquote>`
    ][index]();
  }

  function position() {
    if (!opened.size) return;
    const cover = hero.getBoundingClientRect();
    const header = $('siteHeader').getBoundingClientRect().bottom;
    const shown = panels.filter(panel => !panel.hidden);
    const anchors = shown.map(panel => triggers[panels.indexOf(panel)].getBoundingClientRect());
    const top = Math.min(...anchors.map(rect => rect.top));
    const height = Math.max(...anchors.map(rect => rect.height));
    const available = Math.min(top - cover.top, innerHeight - height - 8) - header - 34;
    const room = Math.max(150, Math.min(available, Math.max(255, top - header - 34)));
    const count = shown.length;
    const gap = cover.width >= 1200 ? 14 : 10;
    const space = tray.clientWidth;
    // Reserve the same column width at this viewport, even with just one case open.
    const slots = Math.min(panels.length, Math.max(1, Math.floor((space + gap) / (190 + gap))));
    const width = Math.min(330, slots === 1 ? space * .89 : (space - (slots - 1) * gap) / slots);
    const scroll = count > slots;
    tray.classList.toggle('lc-scroll', scroll);
    tray.classList.toggle('lc-multi', count > 1);
    tray.style.bottom = (cover.bottom - top + 20) + 'px';
    tray.style.setProperty('--room', room + 'px');
    tray.style.setProperty('--gap', gap + 'px');

    const offset = tray.getBoundingClientRect().left;
    const centers = anchors.map(a => a.left + a.width / 2 - offset);
    // Keep all visible cards together above their buttons, including the two ends.
    const rowWidth = count * width + (count - 1) * gap;
    const center = centers.reduce((sum, x) => sum + x, 0) / count;
    const start = Math.max(0, Math.min(center - rowWidth / 2, space - rowWidth));
    shown.forEach((panel, i) => {
      const left = start + i * (width + gap);
      const pin = centers[i] - left;
      panel.style.width = width + 'px';
      panel.style.left = scroll ? 'auto' : left + 'px';
      panel.style.setProperty('--pin', Math.max(18, Math.min(pin, width - 18)) + 'px');
      panel.classList.toggle('lc-pin', !scroll && pin > 16 && pin < width - 16);
    });
  }

  // If the user changes direction mid-animation, start at the frame on screen.
  function animatePanel(panel, opening, complete) {
    const previous = motions.get(panel);
    const style = getComputedStyle(panel);
    const start = previous
      ? {opacity:style.opacity, transform:style.transform}
      : opening ? {opacity:0, transform:'translateY(14px) scale(.965)'}
                : {opacity:1, transform:'none'};
    previous?.cancel();
    motions.delete(panel);
    if (reduced.matches || (!opening && Number(start.opacity) === 0)) return complete?.();

    const end = opening ? {opacity:1, transform:'none'}
                        : {opacity:0, transform:'translateY(18px) scale(.90)'};
    // Let the existing cards slide apart above the new one, so their text stays clear.
    const makingRoom = opening && !previous && opened.size > 1 && !tray.classList.contains('lc-scroll');
    if (makingRoom) start.zIndex = end.zIndex = '-1';
    const motion = panel.animate([start, end], {
      delay:makingRoom ? 100 : 0,
      duration:opening ? 500 : 400,
      easing:opening ? 'cubic-bezier(.24,.46,.28,1)' : 'cubic-bezier(.36,.08,.3,1)',
      fill:'both'
    });
    motions.set(panel, motion);
    motion.onfinish = () => {
      if (motions.get(panel) !== motion) return;
      motions.delete(panel);
      complete?.();
      motion.cancel();
    };
  }

  function hide(panel, restoreFocus = false) {
    if (!opened.delete(panel)) return;
    const trigger = triggers[panels.indexOf(panel)];
    panel.querySelector('video')?.pause();
    trigger.setAttribute('aria-expanded', 'false');
    if (restoreFocus) trigger.focus({preventScroll:true});
    panel.inert = true;
    // Keep the slot occupied until the card has finished retracting.
    animatePanel(panel, false, () => {
      panel.hidden = true;
      panel.classList.remove('lc-wide', 'lc-placed');
      panel.replaceChildren();
      tray.hidden = panels.every(item => item.hidden);
      position();
    });
  }

  function hideAll() {
    for (const panel of opened) hide(panel);
  }

  function renderPanel(panel, button, index) {
    const name = clean(button.textContent.trim());
    panel.innerHTML = `
      <div class="lc-head">
        <div>
          <span><b aria-hidden="true">0${index+1}</b>${clean(taskName(task))}</span>
          <h2 class="lc-title" id="leverTitle${index+1}">${name}</h2>
        </div>
        <button type="button" class="lc-close" aria-label="${('Close')} ${name}">${close}</button>
      </div>
      <div class="lc-content" tabindex="0">${stageContent(index)}</div>
      <div class="lc-foot">
        <span title="${clean(run.agentName)}">${clean(run.agentName)}</span>
        <a class="lc-run" href="${clean(runHref({task:task.id,run:run.id}))}">${('View full run')}${icon('M5 19 19 5M7 5h12v12')}</a>
      </div>`;
    const video = panel.querySelector('video');
    if (video) video.src = run.videoUrl;
  }

  function toggle(button, index, keyboard) {
    const panel = panels[index];
    if (opened.has(panel)) return hide(panel, true);
    if (panel.hidden) renderPanel(panel, button, index);
    panel.inert = false;
    button.setAttribute('aria-expanded','true');
    opened.add(panel);
    tray.hidden = panel.hidden = false;
    position();
    if (tray.classList.contains('lc-scroll')) {
      tray.scrollTo({left:panel.offsetLeft - (tray.clientWidth - panel.offsetWidth) / 2,
        behavior:reduced.matches ? 'instant' : 'smooth'});
    }
    const occluded = $('siteHeader').getBoundingClientRect().bottom + 10 - panel.getBoundingClientRect().top;
    // Only animate subsequent moves, never the first measurement from zero width.
    panel.classList.add('lc-placed');
    if (occluded > 0) window.scrollBy({top:-occluded, behavior:'instant'});
    if (keyboard) panel.querySelector('.lc-close').focus({preventScroll:true});
    animatePanel(panel, true);
  }

  tray.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const panel = button.closest('.lc-window');
    if (button.matches('.lc-close')) return hide(panel, true);
    if (button.matches('[data-plan]')) {
      panel.querySelectorAll('[data-plan]').forEach(tab => tab.setAttribute('aria-pressed', tab === button));
      panel.querySelectorAll('[data-note]').forEach(note => note.hidden = note.dataset.note !== button.dataset.plan);
    } else if (button.matches('[data-time]')) {
      const video = panel.querySelector('video');
      video.currentTime = +button.dataset.time;
      video.play().catch(()=>{});
    } else if (button.matches('.lc-compare')) {
      const wide = panel.classList.toggle('lc-wide');
      button.setAttribute('aria-pressed', wide);
    }
  });

  triggers.forEach((button, i) => button.addEventListener('click', e => toggle(button, i, e.detail === 0)));
  document.addEventListener('click', e => {
    if (opened.size && !tray.contains(e.target) && !e.target.closest('#top .hero-flow button')) hideAll();
  }, true);
  document.addEventListener('keydown', e => {
    if (!opened.size || e.key !== 'Escape' || document.fullscreenElement) return;
    const focused = e.target.closest('.lc-window') || panels[triggers.indexOf(e.target)];
    hide(opened.has(focused) ? focused : [...opened].pop(), true);
  });
  window.addEventListener('hashchange', hideAll);
  const layout = new ResizeObserver(position);
  layout.observe(hero);
  layout.observe(hero.querySelector('.hero-flow'));
  layout.observe($('siteHeader'));
  window.addEventListener('resize', position);
})();
