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
 const D={"prices": [{"std": {"1": [null, 74990], "3": [null, 199990], "6": [329990, 309990], "12": [499990, 449990], "24": [null, 829990]}, "plus": {"12": [769990, 689990], "24": [null, 1299990]}}, {"std": {"1": [null, 69990], "3": [null, 179990], "6": [299990, 279990], "12": [449990, 399990], "24": [null, 749990]}, "plus": {"12": [699990, 619990], "24": [null, 1199990]}}, {"std": {"1": [null, 64990], "3": [null, 169990], "6": [279990, 259990], "12": [419990, 369990], "24": [null, 699990]}, "plus": {"12": [679990, 599990], "24": [null, 1099990]}}], "freeze": {"1": 0, "3": 7, "6": 14, "12": 30, "24": 60}, "cities": [[0, "Алматы", "Алматы", "Almaty"], [0, "Астана", "Астана", "Astana"], [0, "Шымкент", "Шымкент", "Shymkent"], [1, "Актобе", "Ақтөбе", "Aktobe"], [1, "Актау", "Ақтау", "Aktau"], [1, "Атырау", "Атырау", "Atyrau"], [2, "Караганда", "Қарағанды", "Karaganda"], [2, "Костанай", "Қостанай", "Kostanay"], [2, "Кокшетау", "Көкшетау", "Kokshetau"], [2, "Кызылорда", "Қызылорда", "Kyzylorda"], [2, "Павлодар", "Павлодар", "Pavlodar"], [2, "Петропавловск", "Петропавл", "Petropavl"], [2, "Семей", "Семей", "Semey"], [2, "Тараз", "Тараз", "Taraz"], [2, "Уральск", "Орал", "Uralsk"], [2, "Усть-Каменогорск", "Өскемен", "Oskemen"]], "terms": {"ru": {"1": "1 месяц", "3": "3 месяца", "6": "6 месяцев", "12": "12 месяцев", "24": "24 месяца"}, "kk": {"1": "1 ай", "3": "3 ай", "6": "6 ай", "12": "12 ай", "24": "24 ай"}, "en": {"1": "1 month", "3": "3 months", "6": "6 months", "12": "12 months", "24": "24 months"}}, "t": {"ru": {"h1": "Выберите абонемент", "city": "Ваш город", "plans": ["Стандарт", "Плюс"], "desc": ["Все кружки и секции каталога: до 3 занятий в день и 12 в неделю.", "Всё из «Стандарта» и 1 занятие в неделю в дорогих направлениях: программирование, робототехника, конный спорт."], "zone": "Цены для городов: {}.", "per": "в месяц при оплате сразу", "cash": "Сразу", "inst": "В рассрочку", "x": "× {} мес.", "noinst": "Только оплата сразу", "freeze": "Заморозка · {} дней", "nofreeze": "Без заморозки", "guests": "2 гостевых занятия для друзей", "plus": "1 дорогое занятие в неделю", "best": "Выгоднее всего", "cheaper": "Месяц на {}% дешевле, чем по месячному", "demo": "Открыть демо ↗", "aside": "Цены из демоверсии, с НДС. Сумма в месяц рассчитана для сравнения. 24 месяца — только при оплате сразу. В демо деньги не списываются.", "oferta": "Публичная оферта", "desc_meta": "Абонементы OkuLand на 1, 3, 6, 12 и 24 месяца: «Стандарт» и «Плюс». Чем дольше срок, тем дешевле месяц.", "aria": "Тип абонемента"}, "kk": {"h1": "Абонемент таңдаңыз", "city": "Сіздің қалаңыз", "plans": ["Стандарт", "Плюс"], "desc": ["Каталогтағы барлық үйірмелер мен секциялар: күніне 3 және аптасына 12 сабаққа дейін.", "«Стандарттағының» бәрі және аптасына 1 қымбат бағыттағы сабақ: бағдарламалау, робототехника, ат спорты."], "zone": "Қалалар үшін бағалар: {}.", "per": "бірден төлегенде айына", "cash": "Бірден", "inst": "Бөліп төлеу", "x": "× {} ай", "noinst": "Тек бірден төлеу", "freeze": "Мұздату · {} күн", "nofreeze": "Мұздатусыз", "guests": "Достарға 2 қонақ сабақ", "plus": "Аптасына 1 қымбат сабақ", "best": "Ең тиімді", "cheaper": "Айлық абонементтен айына {}% арзан", "demo": "Демоны ашу ↗", "aside": "Бағалар демо нұсқадан алынған, ҚҚС-пен. Айлық баға салыстыру үшін көрсетілген. 24 ай — тек бірден төлегенде. Демода ақша алынбайды.", "oferta": "Жария оферта", "desc_meta": "OkuLand абонементтері 1, 3, 6, 12 және 24 айға: «Стандарт» және «Плюс». Мерзім ұзағырақ болса, ай арзанырақ.", "aria": "Абонемент түрі"}, "en": {"h1": "Choose your pass", "city": "Your city", "plans": ["Standard", "Plus"], "desc": ["Every club and class in the catalogue: up to 3 a day and 12 a week.", "Everything in Standard plus 1 premium class a week: coding, robotics, horse riding."], "zone": "Prices for: {}.", "per": "a month, paid upfront", "cash": "Upfront", "inst": "Instalments", "x": "× {} mo", "noinst": "Upfront payment only", "freeze": "Freeze · {} days", "nofreeze": "No freeze", "guests": "2 free guest classes for friends", "plus": "1 premium class a week", "best": "Best value", "cheaper": "{}% cheaper a month than monthly", "demo": "Open demo ↗", "aside": "Demo prices, VAT included. The monthly amount is shown for comparison. 24 months are paid upfront only. No money is charged in the demo.", "oferta": "Public offer", "desc_meta": "OkuLand passes for 1, 3, 6, 12 and 24 months: Standard and Plus. The longer the term, the cheaper the month.", "aria": "Pass type"}}};
 const lang=['kk','en'].includes(document.documentElement.lang)?document.documentElement.lang:'ru', ci={ru:1,kk:2,en:3}[lang], t=D.t[lang];
 const city=document.querySelector('#city'), tabs=document.querySelector('#types'), box=document.querySelector('.passes'), scope=document.querySelector('#scope');
 const f=n=>Math.round(n).toLocaleString('ru-RU').replace(/\s/g,' ');
 let plan='std';
 function render(){
  const zone=+city.selectedOptions[0].dataset.zone, P=D.prices[zone], month1=P.std['1'][1];
  const names=D.cities.filter(c=>c[0]===zone).map(c=>c[ci]).join(', ');
  scope.textContent=t.desc[plan==='std'?0:1]+' '+t.zone.replace('{}',names);
  for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.value===plan));
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};
  box.replaceChildren(...Object.entries(P[plan]).map(([term,[inst,cash]])=>{
   const n=+term, best=n===12, fr=D.freeze[term], a=el('article','pass'+(best?' pass--best':''));
   a.dataset.term=n; a.append(el('h2',null,D.terms[lang][term]));
   if(best)a.append(el('span','badge',t.best));
   const p1=el('p'); p1.append(el('strong',null,f(cash/n)+' ₸'),el('br'),t.per);
   const p2=el('p','sum',t.cash); p2.append(el('br'),el('b',null,f(cash)+' ₸'));
   const p3=el('p','inst',inst?t.inst+' · '+f(inst)+' ₸':t.noinst); if(inst)p3.append(el('br'),f(inst/n)+' ₸ '+t.x.replace('{}',n));
   const ul=el('ul','perks'); ul.append(el('li',null,fr?t.freeze.replace('{}',fr):t.nofreeze),el('li',null,t.guests));
   if(plan==='plus')ul.append(el('li',null,t.plus));
   if(n>=12&&plan==='std')ul.append(el('li',null,t.cheaper.replace('{}',Math.round((1-cash/n/month1)*100))));
   const go=el('a','action',t.demo); go.href='https://okuland.expo.app/';
   a.append(p1,p2,p3,ul,go); return a;
  }));
 }
 tabs.addEventListener('click',e=>{const b=e.target.closest('button');if(b){plan=b.value;render();}});
 city.onchange=render;render();
})();
