'use strict';
const type = document.body.className;

const main = document.querySelector('main');
const nameOfSpa = document.querySelector('header span').textContent;


const branches=[['Cove','8 Moonfern Walk','(202) 555-0116'],['Glen','12 Luneleaf Way','(202) 555-0137']];
const services=['foot','body','stone','wash'],prices={foot:32,body:68,stone:74,wash:39};
const copy = {
  vi: {
    language:'Ngôn ngữ', see:'Xem dịch vụ', menu:'Dịch vụ', price:'Giá minh họa',
    branch:'Chọn cơ sở', city:'Chọn thành phố', call:'Gọi điện', message:'Nhắn tin',
    lune:'Massage chân và toàn thân', 
    
    foot:'Massage chân', body:'Massage toàn thân', thai:'Massage Thái',
    stone:'Massage đá nóng', neck:'Massage cổ vai gáy', fullStone:'Đá nóng toàn thân',
    wash:'Gội đầu dưỡng sinh'
  },
  en: {
    language:'Language', see:'View services', menu:'Services', price:'Sample prices',
    branch:'Choose a location', city:'Choose a city', call:'Call', message:'Message',
    lune:'Foot and full-body massage', 
    
    foot:'Foot massage', body:'Full-body massage', thai:'Thai massage',
    stone:'Hot stone massage', neck:'Neck and shoulder massage', fullStone:'Full-body hot stone massage',
    wash:'Head spa'
  },
  ko: {
    language:'언어', see:'서비스 보기', menu:'서비스', price:'예시 가격',
    city:'도시 선택', call:'전화', message:'메시지', lune:'발 마사지와 전신 마사지',
    foot:'발 마사지', body:'전신 마사지', stone:'핫스톤 마사지', wash:'헤드 스파'
  }
};
let lang = 'en', selected = 0;
const paths = {
  pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
  arrow:'M3 12h17m-7-7 7 7-7 7',
  back:'M21 12H4m7-7-7 7 7 7',
  call:'M6 3H4Q2 3 3 8c2 7 6 11 13 13 4 1 5 0 5-2v-2l-5-3-2.5 2.4Q9 14 7.6 10L10 8 7 3Z',
  chat:'M21.5 11.5a9.5 8.5 0 0 1-13.1 7.9L3 21l1.4-5A9.5 8.5 0 1 1 21.5 11.5ZM8 10h8m-8 4h5',
  foot:'M13 6c3-1 5 2 4 5s-4 3-3 7c.4 3-5 5-6 1-1-3 2-5 1-8C8 8 10 6 13 6ZM9 3a1.6 1.6 0 1 1-3.2 0A1.6 1.6 0 0 1 9 3Zm3-1v.8m3-.1v.6m3 .6v.7m2 1.6v.5',
  stone:'M2 18c0-2 5-3 10-3s10 1 10 3-5 3-10 3-10-1-10-3Zm3-6c0-2 3-3 7-3s7 1 7 3-3 3-7 3-7-1-7-3Zm3-6c0-1.8 2-3 5-3s5 1.2 5 3-2 3-5 3-5-1-5-3Z',
  neck:'M8 3v5c0 4-6 2-6 9v3m14-17v5c0 4 6 2 6 9v3M12 10v11m-6-7 3 2m9-2-3 2',
  body:'M3 8q5 2 8 0t6 0m-15 6q5-3 10 0t10 0M2 19h20M17 10a2.6 2.6 0 1 1 5 0 2.6 2.6 0 1 1-5 0ZM7 2v3m4-3v3',
  wash:'M12 2c-1 3-6 7-6 11a6 6 0 1 0 12 0c0-4-5-8-6-11Zm-3 11q0 3 3 3M2 17q10 10 20 0',
  thai:'M12 18C4 11 12 3 12 3s8 8 0 15ZM8 12 2 9c0 8 5 11 10 11s10-3 10-11l-6 3',
  check:'M5 12l5 5L20 7'
};
function icon(key) {
  return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[key]+'"/></svg>';
}
const photo = '<img class="photo" src="spa-stones.jpg" alt="" width="600" height="400" fetchpriority="high">';
function languages(t) {
  const labels = {vi:'Tiếng Việt',en:'English',ko:'한국어'};
  return '<div class="languages" role="group" aria-label="'+t.language+'">'+
    (['en','vi','ko']).map(code =>
      `<button data-lang="${code}" lang="${code}" aria-label="${labels[code]}" aria-pressed="${lang===code}">${code.toUpperCase()}</button>`).join('')+'</div>';
}
function address(i){return branches[i][0]}
function streetOf(i){return branches[i][1]}
function numbers(i) {
  return branches[i].slice(2).map(n=>`<span class="tel">${n}</span>`).join('');
}
function picker(t) {
  return `<div class="options" role="group" aria-label="${t.branch||t.city}">
    ${branches.map((_,i)=>`<button data-branch="${i}" aria-pressed="${i===selected}">
       ${address(i)}
    </button>`).join('')}</div>`;
}
function actions(t) {
  return `<div class="actions"><button data-demo="call">${icon('call')}${t.call}</button>
    <button data-demo="chat">${icon('chat')}${t.message}</button></div>`;
}
function contact(i, label=true) {
  return `<div class="contact">${label?'<strong>'+address(i)+'</strong>':''}
    <div>${streetOf(i)}${numbers(i)}</div></div>`;
}
function home(t) {
  const cta = `<a class="cta" href="#services">${t.see}${icon('arrow')}</a>`;
  const intro = `<h1 translate="no">${nameOfSpa}</h1><p class="intro">${t[type]}</p>`;
  return `<div class="cover">${intro}${photo}</div>
    <div class="cities">${picker(t)}<div aria-live="polite">${contact(selected,false)}</div></div>${cta}`;
}
function menu(t) {
  const rows = services.map(s=>`<li>${icon(s)}<span>${t[s]}</span><b>$${prices[s]}</b></li>`).join('');
  const title = `<div class="menuTitle"><h1>${t.menu}</h1><p>${t.price}</p></div>`;
  const list = `<ul>${rows}</ul>`;
  return `${title}${list}<div class="cities">${picker(t)}<div aria-live="polite">${contact(selected,false)}</div></div>${actions(t)}`;
}
function view(isMenu) {
  const t=copy[lang];
  const left=isMenu ? `<a href="#home" translate="no">${icon('back')}${nameOfSpa}</a>` :
    `<span>${icon('pin')}${address(0)} &amp; ${address(1)}</span>`;
  return `<article class="${isMenu?'menu':'home'}" lang="${lang}">
    <nav>${left}${languages(t)}</nav>
    ${isMenu?menu(t):home(t)}
  </article>`;
}
function draw(focusKey) {
  const isMenu=location.hash==='#services';
  main.innerHTML = view(isMenu);
  const current=main.firstElementChild;
  if(focusKey) {
    const target=current.querySelector(focusKey);
    target.focus({preventScroll:true});
    if(focusKey.includes('branch')) current.classList.add('switched');
  } else {
    current.classList.add('enter');
    window.scrollTo(0,0);
    if (location.hash) {
      const h=current.querySelector('h1');
      h.tabIndex=-1;
      h.focus({preventScroll:true});
    }
  }
}
  main.addEventListener('click',event=>{
    const btn=event.target.closest('button');
    if(!btn) return;
    if(btn.dataset.demo){
      const modal=document.querySelector('dialog');
      modal.querySelector('p').textContent=(btn.dataset.demo==='call'?branches[selected][2]:'@lune.'+address(selected).toLowerCase()+'.example')+' · '+({en:'Demo only. Calls and messages are off.',vi:'Bản mẫu. Tính năng gọi và nhắn tin đã tắt.',ko:'데모용입니다. 전화와 메시지는 비활성화되어 있습니다.'})[lang];
      modal.querySelector('button').onclick=()=>modal.close();
      modal.showModal();
    }
    if(btn.dataset.lang) {
      lang=btn.dataset.lang;
      draw('[data-lang="'+lang+'"]');
    }
    if(btn.dataset.branch) {
      selected=Number(btn.dataset.branch);
      draw('[data-branch="'+selected+'"]');
    }
  });
  window.addEventListener('hashchange',()=>draw());
  draw();

