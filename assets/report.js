(() => {
  const page = document.getElementById('reportPage');
  if (!page) return;

  const tocLinks = Array.from(page.querySelectorAll('[data-report-target]'));
  const sections = Array.from(page.querySelectorAll('[data-report-section]'));
  const progressBar = document.getElementById('reportProgressBar');
  const mobileToc = page.querySelector('.report-toc-mobile');

  let activeId = sections[0]?.id || '';
  let ticking = false;

  function setActive(id) {
    if (!id) return;
    activeId = id;
    for (const link of tocLinks) {
      const match = link.dataset.reportTarget === id;
      link.classList.toggle('is-active', match);
      if (match) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  function updateScrollState() {
    ticking = false;
    if (page.hidden) return;

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar) {
      const pct = docHeight > 0 ? Math.max(0, Math.min(100, (window.scrollY / docHeight) * 100)) : 0;
      progressBar.style.width = `${pct.toFixed(1)}%`;
    }

    const offset = 152;
    let current = sections[0]?.id || '';
    for (const sec of sections) {
      if (sec.getBoundingClientRect().top <= offset) {
        current = sec.id;
      } else {
        break;
      }
    }
    if (current && current !== activeId) setActive(current);
  }

  function scrollToSection(id, behavior = 'smooth') {
    const target = document.getElementById(id);
    if (!target || !page.contains(target)) return;
    target.scrollIntoView({ behavior, block: 'start' });
    setActive(id);
    if (mobileToc && mobileToc.open) mobileToc.open = false;
    const nextHash = `#/report?section=${encodeURIComponent(id)}`;
    if (location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  }

  for (const link of tocLinks) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const id = link.dataset.reportTarget;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      scrollToSection(id, reduce ? 'instant' : 'smooth');
    });
  }

  window.addEventListener('scroll', () => {
    if (page.hidden || ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollState);
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!page.hidden) updateScrollState();
  }, { passive: true });

  // Copy buttons
  page.querySelectorAll('[data-copy-target]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const target = document.getElementById(btn.dataset.copyTarget);
      if (!target) return;
      const text = target.textContent.trim();
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        btn.classList.add('is-copied');
        setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('is-copied');
        }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(target);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(range);
      }
    });
  });

  // ---- Figure 1: 3x3 Live Expert Showcase Grid (from window.LAB_TASKS) ----
  const showcaseMount = document.getElementById('reportShowcaseGrid');
  const showcaseIds = ['003', '012', '017', '018', '021', '026', '029', '027', '040'];
  const showcaseVideos = [];

  function initShowcase() {
    if (!showcaseMount || !Array.isArray(window.LAB_TASKS)) return;
    const byAtlas = new Map(window.LAB_TASKS.map((t) => [String(t.atlasId || ''), t]));
    const cards = showcaseIds.map((aid) => {
      const t = byAtlas.get(aid);
      if (!t) return '';
      const poster = t.demoPoster || '';
      const video = t.demoVideo || '';
      return `
        <a class="report-vid-card" href="#/tasks?task=${encodeURIComponent(t.id)}">
          <div class="report-vid-media">
            <video muted loop playsinline preload="none" data-src="${video}" poster="${poster}"></video>
          </div>
          <div class="report-vid-caption">
            <strong>${t.title}</strong>
            <span>${t.discipline} · ${t.robotModel || ''}</span>
          </div>
        </a>`;
    }).join('');
    showcaseMount.innerHTML = cards;
    showcaseVideos.length = 0;
    showcaseVideos.push(...showcaseMount.querySelectorAll('video'));
    observeShowcaseVideos();
  }

  let vidObserver = null;
  function pauseAllShowcase() {
    for (const v of showcaseVideos) {
      v.pause();
    }
  }

  function observeShowcaseVideos() {
    if (vidObserver) vidObserver.disconnect();
    if (!('IntersectionObserver' in window)) return;
    vidObserver = new IntersectionObserver((entries) => {
      if (page.hidden) {
        pauseAllShowcase();
        return;
      }
      for (const entry of entries) {
        const v = entry.target;
        if (entry.isIntersecting) {
          if (!v.getAttribute('src') && v.dataset.src) {
            v.setAttribute('src', v.dataset.src);
          }
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      }
    }, { threshold: 0.25 });
    for (const v of showcaseVideos) vidObserver.observe(v);
  }

  new MutationObserver(() => {
    if (page.hidden) pauseAllShowcase();
  }).observe(page, { attributes: true, attributeFilter: ['hidden'] });

  // ---- Figure 4: Modality & Objective Heatmap (exact paper Table 2) ----
  const heatmapMount = document.getElementById('vizHeatmap');
  const heatmapGroups = [
    {
      label: 'Experimental modality',
      rows: [
        { name: 'Physical apparatus',     n: 18, vals: [12, 10, 4, 6, 5, 4, 0, 1], none: 4 },
        { name: 'Wet laboratory',         n: 21, vals: [8, 3, 2, 0, 1, 2, 0, 0],   none: 12 },
        { name: 'Instrumental analysis',  n: 6,  vals: [6, 2, 1, 1, 0, 1, 0, 0],   none: 0 },
      ],
    },
    {
      label: 'Scientific objective',
      rows: [
        { name: 'Controlled comparison',  n: 20, vals: [15, 7, 4, 4, 3, 3, 0, 0], none: 4 },
        { name: 'Law verification',       n: 6,  vals: [4, 5, 2, 2, 2, 2, 0, 0],  none: 1 },
        { name: 'Phenomenon observation', n: 6,  vals: [4, 1, 1, 1, 0, 2, 0, 1],  none: 2 },
        { name: 'Quantitative meas.',     n: 6,  vals: [2, 2, 0, 0, 1, 0, 0, 0],  none: 3 },
        { name: 'Sample preparation',     n: 7,  vals: [1, 0, 0, 0, 0, 0, 0, 0],  none: 6 },
      ],
    },
  ];
  const hmCols = ['GPT-6.3<br>Astra', 'GPT-6.2<br>Astra', 'GPT-6.2<br>Sol', 'Opus<br>5.5', 'Gemini 4<br>Carbon', 'Gemini 4<br>Neon', 'Kimi<br>3.1 Pro', 'DeepSeek<br>V4.1'];

  function renderHeatmap() {
    if (!heatmapMount) return;
    const header = `<thead><tr><th class="row-label">Category</th><th>n</th>${hmCols.map((c) => `<th>${c}</th>`).join('')}<th>No<br>agent</th></tr></thead>`;
    const body = heatmapGroups.map((g) => {
      const gRow = `<tr class="group-row"><td colspan="11">${g.label}</td></tr>`;
      const rows = g.rows.map((r) => {
        const cells = r.vals.map((v) => {
          const frac = v / r.n;
          const alpha = v === 0 ? 0.04 : (0.12 + frac * 0.78).toFixed(2);
          const color = frac >= 0.58 ? '#ffffff' : 'var(--deep)';
          return `<td class="hm-cell" style="background:rgba(13,148,136,${alpha});color:${color}" title="${r.name}: ${v}/${r.n} (${(frac * 100).toFixed(1)}%)">${v}</td>`;
        }).join('');
        return `<tr><td class="name-cell">${r.name}</td><td class="n-cell">${r.n}</td>${cells}<td class="hm-none">${r.none}</td></tr>`;
      }).join('');
      return gRow + rows;
    }).join('');
    heatmapMount.innerHTML = `<table class="viz-heatmap-table">${header}<tbody>${body}</tbody></table>`;
  }

  // ---- Finding 5a: Interactive Resource Accounting Chart (exact paper Table D.7) ----
  const resData = [
    { name: 'GPT-6.3 Astra',       time: 22.3,  tokens: 19.0,  frames: 300, cls: 'good' },
    { name: 'GPT-6.2 Astra',       time: 49.2,  tokens: 43.9,  frames: 323, cls: '' },
    { name: 'GPT-6.2 Sol',         time: 53.6,  tokens: 93.0,  frames: 458, cls: 'good' },
    { name: 'Opus 5.5',            time: 55.5,  tokens: 138.6, frames: 214, cls: '' },
    { name: 'DeepSeek V4.1 Flash', time: 72.7,  tokens: 247.0, frames: 221, cls: '' },
    { name: 'Kimi 3.1 Pro',        time: 88.7,  tokens: 53.0,  frames: 154, cls: '' },
    { name: 'Gemini 4 Neon',       time: 114.7, tokens: 205.1, frames: 151, cls: 'warn' },
    { name: 'Gemini 4 Carbon',     time: 120.0, tokens: 248.8, frames: 158, cls: 'warn' },
  ];
  const resMeta = {
    time:   { max: 125, unit: ' min', note: 'Median charged time per trial (2-hour limit = 120 min; excludes rendering outside active model requests).' },
    tokens: { max: 265, unit: 'k',    note: 'Median output tokens per trial (thousands). Gemini 4 Neon covers completed model responses only.' },
    frames: { max: 480, unit: '',     note: 'Median visual image frames requested per trial across fixed and free-camera views.' },
  };
  const resMount = document.getElementById('vizResourcesChart');
  const resNote = document.getElementById('vizResourcesFoot');
  const resBtns = Array.from(page.querySelectorAll('[data-res-metric]'));

  function renderResources(metric = 'time') {
    if (!resMount) return;
    const cfg = resMeta[metric];
    const sorted = [...resData].sort((a, b) => metric === 'frames' ? b[metric] - a[metric] : a[metric] - b[metric]);
    resMount.innerHTML = sorted.map((d) => {
      const val = d[metric];
      const pct = Math.min(100, (val / cfg.max) * 100);
      const isGeminiWarn = (d.name.startsWith('Gemini') && (metric === 'time' || metric === 'tokens' || metric === 'frames'));
      const cls = metric === 'frames'
        ? (val >= 300 ? 'good' : isGeminiWarn ? 'warn' : '')
        : (metric === 'time' && d.name.startsWith('Gemini') ? 'warn' : metric === 'tokens' && val >= 200 ? 'warn' : d.name === 'GPT-6.3 Astra' ? 'good' : '');
      const label = metric === 'frames' ? `${val}` : `${val.toFixed(1)}${cfg.unit}`;
      return `
        <div class="viz-res-row">
          <span class="model-name">${d.name}</span>
          <div class="viz-res-track"><div class="viz-res-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>
          <span class="viz-res-val">${label}</span>
        </div>`;
    }).join('');
    if (resNote) resNote.textContent = cfg.note;
    for (const btn of resBtns) {
      const active = btn.dataset.resMetric === metric;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }
  for (const btn of resBtns) {
    btn.addEventListener('click', () => renderResources(btn.dataset.resMetric));
  }

  // ---- Finding 5b: Interactive Robot Configuration Chart (exact paper Table 4) ----
  const robotData = [
    { name: 'GPT-6.3 Astra',       dex1: { mcr: 89.1, csr: 75.0 }, dex2: { mcr: 78.4, csr: 61.5 }, grip1: { mcr: 79.9, csr: 66.7 }, grip2: { mcr: 71.7, csr: 47.4 } },
    { name: 'GPT-6.2 Astra',       dex1: { mcr: 75.0, csr: 75.0 }, dex2: { mcr: 49.3, csr: 30.8 }, grip1: { mcr: 42.1, csr: 11.1 }, grip2: { mcr: 58.1, csr: 36.8 } },
    { name: 'GPT-6.2 Sol',         dex1: { mcr: 58.3, csr: 25.0 }, dex2: { mcr: 35.0, csr: 0.0  }, grip1: { mcr: 48.0, csr: 11.1 }, grip2: { mcr: 57.8, csr: 26.3 } },
    { name: 'Opus 5.5',            dex1: { mcr: 54.2, csr: 50.0 }, dex2: { mcr: 35.9, csr: 7.7  }, grip1: { mcr: 42.6, csr: 11.1 }, grip2: { mcr: 26.7, csr: 15.8 } },
    { name: 'Gemini 4 Neon',       dex1: { mcr: 54.2, csr: 25.0 }, dex2: { mcr: 32.7, csr: 15.4 }, grip1: { mcr: 35.2, csr: 11.1 }, grip2: { mcr: 27.8, csr: 15.8 } },
    { name: 'Gemini 4 Carbon',     dex1: { mcr: 41.7, csr: 25.0 }, dex2: { mcr: 22.4, csr: 15.4 }, grip1: { mcr: 21.7, csr: 0.0  }, grip2: { mcr: 29.0, csr: 15.8 } },
    { name: 'DeepSeek V4.1 Flash', dex1: { mcr: 50.0, csr: 25.0 }, dex2: { mcr: 11.4, csr: 0.0  }, grip1: { mcr: 5.3,  csr: 0.0  }, grip2: { mcr: 13.0, csr: 0.0  } },
    { name: 'Kimi 3.1 Pro',        dex1: { mcr: 12.5, csr: 0.0  }, dex2: { mcr: 10.8, csr: 0.0  }, grip1: { mcr: 5.0,  csr: 0.0  }, grip2: { mcr: 6.1,  csr: 0.0  } },
  ];

  const robotMount = document.getElementById('vizRobotsGrid');
  const metricBtns = Array.from(page.querySelectorAll('[data-robot-metric]'));

  function renderPanel(title, meta, keySingle, keyDual, metric) {
    const rows = robotData.map((d) => {
      const a = d[keySingle][metric];
      const b = d[keyDual][metric];
      const diff = +(b - a).toFixed(1);
      const cls = diff < -0.05 ? 'down' : diff > 0.05 ? 'up' : 'flat';
      const sign = diff > 0 ? '+' : '';
      return `
        <div class="viz-robot-row">
          <div class="viz-robot-name">
            <span>${d.name}</span>
            <b class="${cls}">${sign}${diff.toFixed(1)} pp</b>
          </div>
          <div class="viz-pair-bar" title="Single-arm: ${a.toFixed(1)}%">
            <span>1</span>
            <div class="viz-pair-track"><div class="viz-pair-fill single" style="width:${a}%"></div></div>
            <span class="viz-pair-val">${a.toFixed(1)}</span>
          </div>
          <div class="viz-pair-bar" title="Dual-arm: ${b.toFixed(1)}%">
            <span>2</span>
            <div class="viz-pair-track"><div class="viz-pair-fill dual" style="width:${b}%"></div></div>
            <span class="viz-pair-val">${b.toFixed(1)}</span>
          </div>
        </div>`;
    }).join('');
    return `
      <div class="viz-robot-panel">
        <h4>${title}<span>${meta}</span></h4>
        <div class="viz-robot-rows">${rows}</div>
      </div>`;
  }

  function renderRobots(metric = 'mcr') {
    if (!robotMount) return;
    robotMount.innerHTML =
      renderPanel('Dexterous Hands', '1-arm (n=4) vs 2-arm (n=13)', 'dex1', 'dex2', metric) +
      renderPanel('Grippers', '1-arm (n=9) vs 2-arm (n=19)', 'grip1', 'grip2', metric);
    for (const btn of metricBtns) {
      const active = btn.dataset.robotMetric === metric;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  for (const btn of metricBtns) {
    btn.addEventListener('click', () => renderRobots(btn.dataset.robotMetric));
  }

  initShowcase();
  renderHeatmap();
  renderResources('time');
  renderRobots('mcr');

  if (sections.length) setActive(sections[0].id);

  window.LabAtlasReport = {
    syncFromRoute(sectionId) {
      requestAnimationFrame(() => {
        if (!showcaseVideos.length) initShowcase();
        if (sectionId && document.getElementById(sectionId)) {
          scrollToSection(sectionId, 'instant');
        } else {
          updateScrollState();
        }
      });
    },
  };
})();
