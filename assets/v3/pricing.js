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
(()=>{
 const prices=[[144990, 194990, 224990, 399990], [134990, 184990, 204990, 359990], [149990, 199990, 244990, 439990], [134990, 184990, 174990, 309990]];
 const city=document.querySelector('#city'), tabs=document.querySelector('#types'), labels=tabs.dataset.names.split('|');
 const formats=new Intl.NumberFormat('ru-RU');
 function choose(i){
  for(const button of tabs.children)button.setAttribute('aria-pressed',String(button.value===String(i)));
  document.querySelector('#scope').textContent=labels[+i+4];
  document.querySelectorAll('.pass').forEach((el,k)=>{
   const total=prices[i][k], n=Number(el.dataset.term);
   el.querySelector('.avg').textContent=formats.format(Math.round(total/n));
   el.querySelector('.total').textContent=formats.format(total);
  });
 }
 function update(){
  const list=[[0],[0,1],[2,3],[2]][city.selectedOptions[0].dataset.group];
  tabs.replaceChildren();
  for(const i of list){
   const b=document.createElement('button');
   b.type='button'; b.value=i; b.textContent=labels[i];b.onclick=()=>choose(i);tabs.append(b);
  }
  tabs.hidden=list.length===1;
  document.querySelector('#kind').textContent=list.length===1?labels[list[0]]:'';
  choose(list[0]);
 }
 city.onchange=update;update();
})();