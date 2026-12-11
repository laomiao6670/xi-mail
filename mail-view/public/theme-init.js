(() => {
  try {
    if (!document.documentElement.dataset.loader) {
      const style = localStorage.getItem('xi-mail:loading-style');
      if (['orbit', 'beam', 'wave', 'ring'].includes(style)) document.documentElement.dataset.loader = style;
    }
    const saved = localStorage.getItem('ui');
    const { dark = true } = saved ? JSON.parse(saved) : {};
    document.documentElement.classList.toggle('dark', Boolean(dark));
    if (!document.documentElement.dataset.colorTheme) document.documentElement.dataset.colorTheme = 'obsidian';
    const isMobile = !window.matchMedia('(pointer: fine) and (hover: hover)').matches;
    const color = dark ? (isMobile ? '#141414' : '#000000') : (isMobile ? '#FFFFFF' : '#F1F1F1');
    document.getElementById('theme-color-meta').setAttribute('content', color);
  } catch {
    // A broken theme preference must not prevent application startup.
  }
})();
