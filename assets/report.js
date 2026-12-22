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

  // Copy buttons for code and BibTeX blocks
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
