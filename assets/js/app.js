(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang');
  var label = document.getElementById('lang-label');
  var CV_FILES = { pt: 'assets/pdf/cv-allan-pt.pdf', en: 'assets/pdf/cv-allan-en.pdf' };
  var download = document.getElementById('cv-download');
  var saved = new Map();
  var savedTitle = new Map();
  var savedAria = new Map();
  var current = 'pt';

  function apply(lang) {
    var en = lang === 'en';
    current = lang;

    document.querySelectorAll('[data-en]').forEach(function (el) {
      if (!saved.has(el)) saved.set(el, el.innerHTML);
      el.innerHTML = en ? el.getAttribute('data-en') : saved.get(el);
    });

    document.querySelectorAll('[data-en-title]').forEach(function (el) {
      if (!savedTitle.has(el)) savedTitle.set(el, el.getAttribute('title') || '');
      el.setAttribute('title', en ? el.getAttribute('data-en-title') : savedTitle.get(el));
    });

    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (!savedAria.has(el)) savedAria.set(el, el.getAttribute('aria-label') || '');
      el.setAttribute('aria-label', en ? el.getAttribute('data-en-aria') : savedAria.get(el));
    });

    root.lang = en ? 'en' : 'pt-BR';
    label.textContent = en ? 'PT' : 'EN';
    btn.setAttribute('aria-label', en ? 'Mudar para português' : 'Switch to English');
    document.title = en
      ? 'Allan Leal — Software Developer'
      : 'Allan Leal — Desenvolvedor de Software';

    if (download) {
      download.href = CV_FILES[en ? 'en' : 'pt'];
      download.setAttribute('download', '');
    }

    try { localStorage.setItem('cv-lang', lang); } catch (e) {}
  }

  btn.addEventListener('click', function () {
    apply(current === 'en' ? 'pt' : 'en');
  });

  var stored = null;
  try { stored = localStorage.getItem('cv-lang'); } catch (e) {}
  apply(stored === 'en' ? 'en' : 'pt');

  document.getElementById('year').textContent = new Date().getFullYear();
})();