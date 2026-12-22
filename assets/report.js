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

  // Interactive Robot Configuration Chart (exact data from paper Table 4)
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
  renderRobots('mcr');

  if (sections.length) setActive(sections[0].id);

  window.LabAtlasReport = {
    syncFromRoute(sectionId) {
      requestAnimationFrame(() => {
        if (sectionId && document.getElementById(sectionId)) {
          scrollToSection(sectionId, 'instant');
        } else {
          updateScrollState();
        }
      });
    },
  };
})();
