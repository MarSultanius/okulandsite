(function () {
  /* тексты, которые пишет скрипт: язык страницы — из <html lang> (ru | kk | en) */
  var T = {
    ru: { open: 'Открыть меню', close: 'Закрыть меню', visits: '12 посещений в месяц', shared: 'Общий лимит на всех детей' },
    kk: { open: 'Мәзірді ашу', close: 'Мәзірді жабу', visits: 'Айына 12 сабақ', shared: 'Барлық балаға ортақ лимит' },
    en: { open: 'Open menu', close: 'Close menu', visits: '12 visits a month', shared: 'One shared limit for all children' }
  }[document.documentElement.lang] || null;
  T = T || { open: 'Открыть меню', close: 'Закрыть меню', visits: '12 посещений в месяц', shared: 'Общий лимит на всех детей' };
  var hdr = document.querySelector('.hdr');
  function onScroll() { hdr.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mnav');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? T.close : T.open);
    mnav.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }
  burger.addEventListener('click', function () { setMenu(burger.getAttribute('aria-expanded') !== 'true'); });
  mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 1080) setMenu(false); });

  })();
