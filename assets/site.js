(() => {
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const themeButton = document.querySelector('[data-theme-toggle]');
  function apply(theme) {
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
    themeButton?.setAttribute('aria-label', label);
    if (themeButton) themeButton.title = label;
  }
  function sync() {
    let saved;
    try { saved = localStorage.getItem('squirrel-theme'); } catch { /* Optional storage. */ }
    apply(saved === 'light' || saved === 'dark' ? saved : media.matches ? 'dark' : 'light');
  }
  sync();
  media.addEventListener('change', sync);
  window.addEventListener('storage', sync);
  themeButton?.addEventListener('click', () => {
    const next = root.dataset.theme === 'light' ? 'dark' : 'light';
    apply(next);
    try { localStorage.setItem('squirrel-theme', next); } catch { /* Optional storage. */ }
  });
  const menuButton = document.querySelector('[data-mobile-toggle]');
  const menu = document.getElementById('mobile-nav');
  function setMenu(open) {
    if (!menu) return;
    menu.hidden = !open;
    menuButton?.setAttribute('aria-expanded', String(open));
    menuButton?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }
  menuButton?.addEventListener('click', () => setMenu(Boolean(menu?.hidden)));
  menu?.addEventListener('click', event => { if (event.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

  async function copy(button, text) {
    if (!text) return;
    const original = button.innerHTML, label = button.getAttribute('aria-label');
    try {
      await navigator.clipboard.writeText(text);
      const status = button.querySelector('[aria-live]');
      if (status) status.textContent = 'Copied';
      button.setAttribute('aria-label', 'Copied');
      setTimeout(() => { button.innerHTML = original; if (label) button.setAttribute('aria-label', label); }, 1800);
    } catch {
      button.setAttribute('aria-label', 'Select and copy manually');
      const code = button.closest('details')?.querySelector('code') || button.parentElement?.parentElement?.querySelector('code');
      if (code) { const range = document.createRange(); range.selectNodeContents(code); const selection = getSelection(); selection?.removeAllRanges(); selection?.addRange(range); }
    }
  }
  document.querySelectorAll('[data-copy]').forEach(button => button.addEventListener('click', () => copy(button, button.dataset.copy)));
  document.querySelectorAll('[data-tour-copy]').forEach(button => button.addEventListener('click', () => copy(button, button.closest('details')?.querySelector('code')?.textContent)));
  document.querySelectorAll('video').forEach(video => {
    video.addEventListener('play', () => document.querySelectorAll('video').forEach(other => { if (other !== video) other.pause(); }));
    video.addEventListener('error', () => {
      if (video.nextElementSibling?.dataset.videoError) return;
      const p = document.createElement('p'); p.dataset.videoError = 'true'; p.className = 'text-sm text-muted-foreground mt-3'; p.setAttribute('role', 'alert');
      const a = document.createElement('a'); a.href = video.src; a.textContent = 'Open the MP4 directly'; a.className = 'text-ember underline';
      p.append('This video could not load. ', a); video.after(p);
    });
  });
  const data = document.getElementById('squirrel-scenarios');
  if (!data) return;
  const scenarios = JSON.parse(data.textContent);
  const tabs = [...document.querySelectorAll('[data-scenario]')];
  const activeClass = tabs[0]?.className, inactiveClass = tabs[1]?.className;
  function select(index, focus = false) {
    const scenario = scenarios[index]; if (!scenario) return;
    tabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; tab.className = i === index ? activeClass : inactiveClass; });
    document.getElementById('scenario-panel')?.setAttribute('aria-labelledby', `scenario-${index}`);
    document.querySelector('[data-scenario-prompt]').textContent = scenario.prompt;
    const code = document.querySelector('[data-scenario-code]');
    code.innerHTML = scenario.highlighted;
    document.querySelector('[data-scenario-result]').textContent = scenario.result;
    document.querySelector('#scenario-panel [title="Copy prompt"]').dataset.copy = scenario.prompt;
    document.querySelector('#scenario-panel [title="Copy code"]').dataset.copy = scenario.code;
    if (focus) tabs[index]?.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index));
    tab.addEventListener('keydown', event => {
      const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index + tabs.length - 1) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
      if (next === null) return; event.preventDefault(); select(next, true);
    });
  });
})();