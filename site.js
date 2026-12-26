(() => {
  'use strict';
  const page = document.body.dataset.page;
  const parent = page === 'privacy' ? '../' : './';
  const picker = document.getElementById('lang');
  const supported = input => {
    const parts = String(input || '').toLowerCase().replaceAll('_','-').split('-');
    if (parts[0] === 'zh') {
      if (parts.includes('hans')) return 'zh-Hans';
      if (parts.some(t => ['tw','hk','mo','hant'].includes(t))) return 'zh-Hant';
      return 'zh-Hans';
    }
    if (parts[0] === 'pt') return 'pt-BR';
    return Object.hasOwn(words, parts[0]) ? parts[0] : null;
  };
  function render(lang) {
    const labels = words[lang];
    picker.value = lang;
    document.documentElement.lang = lang;
    const brand = lang === 'zh-Hans' ? '摇摇扣 Swaylet' : lang === 'zh-Hant' ? '搖搖扣 Swaylet' : 'Swaylet';
    document.title = brand + ' · ' + labels[page];
    document.querySelector('meta[name=description]').content = labels[page === 'privacy' ? 'device' : 'intro'];
    document.querySelectorAll('[data-word]').forEach(node => {
      node.textContent = labels[node.dataset.word];
    });
    document.querySelectorAll('[data-dest]').forEach(node => {
      node.href = parent + (node.dataset.dest === 'support' ? '?lang=' + lang + '#support' : 'privacy/?lang=' + lang);
    });
    const email = document.querySelector('.email');
    email.setAttribute('aria-label', labels.mail + ' · ' + email.textContent);
    const art = document.querySelector('figure img');
    if (art) art.alt = labels.alt;
    document.getElementById('picker').hidden = false;
  }
  const prefs = [...(navigator.languages || []), navigator.language];
  render(supported(new URL(location.href).searchParams.get('lang')) || prefs.map(supported).find(Boolean) || 'en');
  picker.addEventListener('change', () => {
    const lang = supported(picker.value);
    if (!lang) return;
    render(lang);
    if (location.protocol === 'file:') return;
    const next = new URL(location.href);
    next.searchParams.set('lang',lang);
    history.replaceState(null,'',next.href);
  });
})();
