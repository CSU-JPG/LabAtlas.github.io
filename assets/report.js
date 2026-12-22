(() => {
  const page = document.getElementById('reportPage');
  if (!page) return;

  // Snapshot hydrated [data-resource] links from initial DOM so swaps keep live URLs.
  const resourceLinkMap = new Map();
  page.querySelectorAll('[data-resource]').forEach((el) => {
    const key = el.dataset.resource;
    if (!key) return;
    resourceLinkMap.set(key, {
      href: el.getAttribute('href'),
      target: el.getAttribute('target'),
      rel: el.getAttribute('rel'),
    });
  });

  const langRoot = document.getElementById('reportLangRoot') || page;
  const enHtml = langRoot.innerHTML;
  const enI18n = {
    copied: 'Copied',
    heatmap: {
      category: 'Category',
      noAgent: 'No<br>agent',
      scaleLow: '0%',
      scaleMid: 'Completion rate',
      scaleHigh: '100%',
      groups: ['Experimental modality', 'Scientific objective'],
      rows: {
        'Physical apparatus': 'Physical apparatus',
        'Wet laboratory': 'Wet laboratory',
        'Instrumental analysis': 'Instrumental analysis',
        'Controlled comparison': 'Controlled comparison',
        'Law verification': 'Law verification',
        'Phenomenon observation': 'Phenomenon observation',
        'Quantitative meas.': 'Quantitative meas.',
        'Sample preparation': 'Sample preparation',
      },
    },
    resources: {
      time: {
        unit: ' min',
        ticks: ['0', '30', '60', '90', '120 min'],
        note: 'Median charged time per trial (2-hour limit = 120 min; excludes rendering outside active model requests).',
      },
      tokens: {
        unit: 'k',
        ticks: ['0', '65', '130', '195', '260k'],
        note: 'Median output tokens per trial (thousands). Gemini 4 Neon covers completed model responses only.',
      },
      frames: {
        unit: '',
        ticks: ['0', '120', '240', '360', '480'],
        note: 'Median visual image frames requested per trial across fixed and free-camera views.',
      },
    },
    robots: {
      dexTitle: 'Dexterous Hands',
      dexMeta: '1-arm (n=4) vs 2-arm (n=13)',
      gripTitle: 'Grippers',
      gripMeta: '1-arm (n=9) vs 2-arm (n=19)',
      singleTip: 'Single-arm',
      dualTip: 'Dual-arm',
    },
  };

  let currentLang = 'en';
  let currentResMetric = 'time';
  let currentRobotMetric = 'mcr';

  let tocLinks = [];
  let sections = [];
  let progressBar = null;
  let mobileToc = null;
  let activeId = '';
  let ticking = false;
  let vidObserver = null;
  let showcaseVideos = [];

  const showcaseIds = ['003', '012', '017', '018', '021', '026', '029', '027', '040'];

  const heatmapGroups = [
    {
      rows: [
        { name: 'Physical apparatus',     n: 18, vals: [12, 10, 4, 6, 5, 4, 0, 1], none: 4 },
        { name: 'Wet laboratory',         n: 21, vals: [8, 3, 2, 0, 1, 2, 0, 0],   none: 12 },
        { name: 'Instrumental analysis',  n: 6,  vals: [6, 2, 1, 1, 0, 1, 0, 0],   none: 0 },
      ],
    },
    {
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

  const resData = [
    { name: 'GPT-6.3 Astra',       time: 22.3,  tokens: 19.0,  frames: 300 },
    { name: 'GPT-6.2 Astra',       time: 49.2,  tokens: 43.9,  frames: 323 },
    { name: 'GPT-6.2 Sol',         time: 53.6,  tokens: 93.0,  frames: 458 },
    { name: 'Opus 5.5',            time: 55.5,  tokens: 138.6, frames: 214 },
    { name: 'DeepSeek V4.1 Flash', time: 72.7,  tokens: 247.0, frames: 221 },
    { name: 'Kimi 3.1 Pro',        time: 88.7,  tokens: 53.0,  frames: 154 },
    { name: 'Gemini 4 Neon',       time: 114.7, tokens: 205.1, frames: 151 },
    { name: 'Gemini 4 Carbon',     time: 120.0, tokens: 248.8, frames: 158 },
  ];
  const resMax = { time: 120, tokens: 260, frames: 480 };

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

  function getI18n() {
    if (currentLang === 'zh' && window.LABATLAS_REPORT_ZH && window.LABATLAS_REPORT_ZH.i18n) {
      return window.LABATLAS_REPORT_ZH.i18n;
    }
    return enI18n;
  }

  function buildHash(sectionId) {
    const params = new URLSearchParams();
    if (currentLang === 'zh') params.set('lang', 'zh');
    if (sectionId) params.set('section', sectionId);
    const qs = params.toString();
    return qs ? `#/report?${qs}` : '#/report';
  }

  function applyHydratedResourceLinks() {
    const cfg = window.LAB_CONFIG || {};
    page.querySelectorAll('[data-resource]').forEach((el) => {
      const key = el.dataset.resource;
      const cfgDest = cfg[key + 'Url'];
      if (typeof cfgDest === 'string' && /^https:\/\//i.test(cfgDest)) {
        el.href = cfgDest;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        return;
      }
      const saved = resourceLinkMap.get(key);
      if (!saved) return;
      if (saved.href) el.setAttribute('href', saved.href);
      if (saved.target) el.setAttribute('target', saved.target);
      if (saved.rel) el.setAttribute('rel', saved.rel);
    });
  }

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
    const nextHash = buildHash(id);
    if (location.hash !== nextHash) {
      history.replaceState(null, '', nextHash);
    }
  }

  function pauseAllShowcase() {
    for (const v of showcaseVideos) v.pause();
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

  function initShowcase() {
    const showcaseMount = document.getElementById('reportShowcaseGrid');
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
    showcaseVideos = Array.from(showcaseMount.querySelectorAll('video'));
    observeShowcaseVideos();
  }

  function renderHeatmap() {
    const heatmapMount = document.getElementById('vizHeatmap');
    if (!heatmapMount) return;
    const t = getI18n().heatmap;
    const scale = `
      <div class="viz-hm-scale" aria-hidden="true">
        <span>${t.scaleMid}</span>
        <span class="viz-hm-scale-low">${t.scaleLow}</span>
        <div class="viz-hm-ramp"></div>
        <span class="viz-hm-scale-high">${t.scaleHigh}</span>
      </div>`;
    const header = `<thead><tr><th class="row-label">${t.category}</th><th>n</th>${hmCols.map((c) => `<th>${c}</th>`).join('')}<th>${t.noAgent}</th></tr></thead>`;
    const body = heatmapGroups.map((g, gi) => {
      const gRow = `<tr class="group-row"><td colspan="11">${t.groups[gi]}</td></tr>`;
      const rows = g.rows.map((r) => {
        const displayName = t.rows[r.name] || r.name;
        const cells = r.vals.map((v) => {
          const frac = v / r.n;
          const alpha = v === 0 ? 0.05 : (0.14 + frac * 0.80).toFixed(2);
          const color = frac >= 0.56 ? '#ffffff' : 'var(--deep)';
          return `<td class="hm-cell" style="background:rgba(18,118,110,${alpha});color:${color}" title="${displayName}: ${v}/${r.n} (${(frac * 100).toFixed(1)}%)">${v}</td>`;
        }).join('');
        return `<tr><td class="name-cell">${displayName}</td><td class="n-cell">${r.n}</td>${cells}<td class="hm-none">${r.none}</td></tr>`;
      }).join('');
      return gRow + rows;
    }).join('');
    heatmapMount.innerHTML = `${scale}<div class="viz-hm-scroll"><table class="viz-heatmap-table">${header}<tbody>${body}</tbody></table></div>`;
  }

  function renderResources(metric = currentResMetric) {
    currentResMetric = metric;
    const resMount = document.getElementById('vizResourcesChart');
    const resNote = document.getElementById('vizResourcesFoot');
    const resBtns = Array.from(page.querySelectorAll('[data-res-metric]'));
    if (!resMount) return;
    const cfg = getI18n().resources[metric];
    const maxVal = resMax[metric];
    const sorted = [...resData].sort((a, b) => metric === 'frames' ? b[metric] - a[metric] : a[metric] - b[metric]);
    const rowsHtml = sorted.map((d) => {
      const val = d[metric];
      const pct = Math.min(100, (val / maxVal) * 100);
      const isGeminiWarn = d.name.startsWith('Gemini') && (metric === 'time' || metric === 'tokens' || metric === 'frames');
      const cls = metric === 'frames'
        ? (val >= 300 ? 'good' : isGeminiWarn ? 'warn' : '')
        : (metric === 'time' && d.name.startsWith('Gemini') ? 'warn' : metric === 'tokens' && val >= 200 ? 'warn' : d.name === 'GPT-6.3 Astra' ? 'good' : '');
      const label = metric === 'frames' ? `${val}${cfg.unit}` : `${val.toFixed(1)}${cfg.unit}`;
      return `
        <div class="viz-res-row">
          <span class="model-name">${d.name}</span>
          <div class="viz-res-track viz-grid-tracks"><div class="viz-res-fill ${cls}" style="width:${pct.toFixed(1)}%"></div></div>
          <span class="viz-res-val">${label}</span>
        </div>`;
    }).join('');
    const axisHtml = `
      <div class="viz-axis-row is-res" aria-hidden="true">
        <span></span>
        <div class="viz-axis-ticks">${cfg.ticks.map((tk) => `<span>${tk}</span>`).join('')}</div>
        <span></span>
      </div>`;
    resMount.innerHTML = rowsHtml + axisHtml;
    if (resNote) resNote.textContent = cfg.note;
    for (const btn of resBtns) {
      const active = btn.dataset.resMetric === metric;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function renderRobotPanel(title, meta, keySingle, keyDual, metric, labels) {
    const rows = robotData.map((d) => {
      const a = d[keySingle][metric];
      const b = d[keyDual][metric];
      const diff = +(b - a).toFixed(1);
      const cls = diff < -0.05 ? 'down' : diff > 0.05 ? 'up' : 'flat';
      const formattedDiff = diff > 0 ? `+${diff.toFixed(1)}` : diff < 0 ? `\u2212${Math.abs(diff).toFixed(1)}` : '0.0';
      return `
        <div class="viz-robot-row">
          <div class="viz-robot-name">
            <span>${d.name}</span>
            <b class="${cls}">${formattedDiff} pp</b>
          </div>
          <div class="viz-pair-bar" title="${labels.singleTip}: ${a.toFixed(1)}%">
            <span class="viz-pair-tag">1</span>
            <div class="viz-pair-track viz-mid-tick"><div class="viz-pair-fill single" style="width:${a}%"></div></div>
            <span class="viz-pair-val">${a.toFixed(1)}</span>
          </div>
          <div class="viz-pair-bar" title="${labels.dualTip}: ${b.toFixed(1)}%">
            <span class="viz-pair-tag">2</span>
            <div class="viz-pair-track viz-mid-tick"><div class="viz-pair-fill dual" style="width:${b}%"></div></div>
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

  function renderRobots(metric = currentRobotMetric) {
    currentRobotMetric = metric;
    const robotMount = document.getElementById('vizRobotsGrid');
    const metricBtns = Array.from(page.querySelectorAll('[data-robot-metric]'));
    if (!robotMount) return;
    const labels = getI18n().robots;
    robotMount.innerHTML =
      renderRobotPanel(labels.dexTitle, labels.dexMeta, 'dex1', 'dex2', metric, labels) +
      renderRobotPanel(labels.gripTitle, labels.gripMeta, 'grip1', 'grip2', metric, labels);
    for (const btn of metricBtns) {
      const active = btn.dataset.robotMetric === metric;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function bindReportControls() {
    tocLinks = Array.from(page.querySelectorAll('[data-report-target]'));
    sections = Array.from(page.querySelectorAll('[data-report-section]'));
    progressBar = document.getElementById('reportProgressBar');
    mobileToc = page.querySelector('.report-toc-mobile');

    for (const link of tocLinks) {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        const id = link.dataset.reportTarget;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        scrollToSection(id, reduce ? 'instant' : 'smooth');
      });
    }

    // Inline scholarly citation links jump smoothly to #ref-N without leaving #/report
    page.querySelectorAll('[data-ref-target]').forEach((refLink) => {
      refLink.addEventListener('click', (event) => {
        event.preventDefault();
        const refEl = document.getElementById(refLink.dataset.refTarget);
        if (!refEl || !page.contains(refEl)) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        refEl.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'center' });
        refEl.classList.remove('is-ref-highlight');
        void refEl.offsetWidth;
        refEl.classList.add('is-ref-highlight');
        setTimeout(() => refEl.classList.remove('is-ref-highlight'), 1900);
      });
    });

    page.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (!target) return;
        const text = target.textContent.trim();
        try {
          await navigator.clipboard.writeText(text);
          const orig = btn.textContent;
          btn.textContent = getI18n().copied;
          btn.classList.add('is-copied');
          setTimeout(() => {
            btn.textContent = orig;
            btn.classList.remove('is-copied');
          }, 1600);
        } catch {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          ta.style.pointerEvents = 'none';
          document.body.appendChild(ta);
          ta.select();
          try {
            document.execCommand('copy');
            const orig = btn.textContent;
            btn.textContent = getI18n().copied;
            btn.classList.add('is-copied');
            setTimeout(() => {
              btn.textContent = orig;
              btn.classList.remove('is-copied');
            }, 1600);
          } catch {}
          document.body.removeChild(ta);
        }
      });
    });

    page.querySelectorAll('[data-res-metric]').forEach((btn) => {
      btn.addEventListener('click', () => renderResources(btn.dataset.resMetric));
    });

    page.querySelectorAll('[data-robot-metric]').forEach((btn) => {
      btn.addEventListener('click', () => renderRobots(btn.dataset.robotMetric));
    });

    page.querySelectorAll('[data-report-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetLang = btn.dataset.reportLangBtn;
        if (targetLang !== currentLang) {
          applyLang(targetLang, { preserveScroll: true, updateHash: true });
        }
      });
    });
  }

  function applyLang(lang, { preserveScroll = false, updateHash = true } = {}) {
    const normalized = lang === 'zh' && window.LABATLAS_REPORT_ZH ? 'zh' : 'en';
    const prevActive = activeId;
    const prevScrollY = window.scrollY;

    if (vidObserver) {
      vidObserver.disconnect();
      vidObserver = null;
    }
    showcaseVideos = [];

    currentLang = normalized;
    page.dataset.reportLang = normalized;
    try { localStorage.setItem('labatlas_report_lang', normalized); } catch {}

    langRoot.innerHTML = normalized === 'zh' ? window.LABATLAS_REPORT_ZH.html : enHtml;
    applyHydratedResourceLinks();
    bindReportControls();
    initShowcase();
    renderHeatmap();
    renderResources(currentResMetric);
    renderRobots(currentRobotMetric);

    if (prevActive && document.getElementById(prevActive)) {
      setActive(prevActive);
    } else if (sections.length) {
      setActive(sections[0].id);
    }

    if (preserveScroll) {
      window.scrollTo({ top: prevScrollY, behavior: 'instant' });
    }
    updateScrollState();

    if (updateHash && /^#\/(report|blog)(?:\?|$)/.test(location.hash)) {
      const nextHash = buildHash(prevActive && prevScrollY > 240 ? prevActive : '');
      if (location.hash !== nextHash) {
        history.replaceState(null, '', nextHash);
      }
    }
  }

  window.addEventListener('scroll', () => {
    if (page.hidden || ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollState);
  }, { passive: true });

  window.addEventListener('resize', () => {
    if (!page.hidden) updateScrollState();
  }, { passive: true });

  new MutationObserver(() => {
    if (page.hidden) pauseAllShowcase();
  }).observe(page, { attributes: true, attributeFilter: ['hidden'] });

  function resolveInitialLang() {
    try {
      const qMatch = location.hash.match(/\?(.*)$/);
      if (qMatch) {
        const ql = new URLSearchParams(qMatch[1]).get('lang');
        if (ql === 'zh' || ql === 'en') return ql;
      }
      const saved = localStorage.getItem('labatlas_report_lang');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {}
    return 'en';
  }

  const initLang = resolveInitialLang();
  page.dataset.reportLang = 'en';
  bindReportControls();
  initShowcase();
  renderHeatmap();
  renderResources('time');
  renderRobots('mcr');
  if (sections.length) setActive(sections[0].id);

  if (initLang === 'zh' && window.LABATLAS_REPORT_ZH) {
    applyLang('zh', { preserveScroll: false, updateHash: false });
  }

  window.LabAtlasReport = {
    syncFromRoute(sectionId, langParam) {
      requestAnimationFrame(() => {
        if ((langParam === 'zh' || langParam === 'en') && langParam !== currentLang) {
          applyLang(langParam, { preserveScroll: false, updateHash: false });
        }
        if (!showcaseVideos.length) initShowcase();
        if (sectionId && document.getElementById(sectionId)) {
          scrollToSection(sectionId, 'instant');
        } else {
          updateScrollState();
        }
      });
    },
    setLang(lang) {
      applyLang(lang, { preserveScroll: false, updateHash: true });
    },
  };
})();
