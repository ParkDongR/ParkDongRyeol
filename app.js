/* 빌드 도구 없이 실행되는 사이트입니다. 콘텐츠는 data.js에서 수정하세요. */
(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const main = $('#main');
  const state = {hero:0, serviceGroup:'all'};
  let pageKey = '', heroFigure = null, revealer = null;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const image = (file, alt, extra = '') => `<img src="assets/${esc(file)}" alt="${esc(alt)}" loading="lazy" ${extra}>`;
  const button = (label, href, cls='') => `<a class="button ${cls}" href="${href}">${label}<span aria-hidden="true">↗</span></a>`;
  const groupFor = service => SITE.groups.find(g => g.id === service.group);
  const pageTop = (en,title,desc,section) => `<section class="page-top banner-${pageKey}"><div class="container"><div class="breadcrumb"><a href="#/">HOME</a><span>/</span><span>${esc(section || title)}</span></div><div class="eyebrow">${en}</div><h1>${esc(title)}</h1><p>${esc(desc)}</p></div></section>`;
  const contactBand = () => `<section class="contact-band"><div class="container"><div><h2>더 안전한 내일, 함께 시작할까요?</h2><p>현장의 고민을 들려주세요. 필요한 서비스를 함께 찾아드립니다.</p></div>${button('견적 문의하기','#/quote')}</div></section>`;
  const caseCards = () => SITE.cases.map(c => `<a class="case-card" href="#/case/${c.id}"><div class="case-photo">${image(c.image,c.title.replace('\n',' '))}</div><span class="case-tag">${esc(c.tag)}</span><div class="case-linkline"><h3>${esc(c.title)}</h3><span aria-hidden="true">↗</span></div></a>`).join('');
  function home() {
    const h = SITE.hero[state.hero];
    return `<section class="hero" aria-label="대한전기이엔지 소개"><img id="hero-photo" class="hero-photo" src="assets/${h.image}" alt="${esc(h.label)} 예시 사진" fetchpriority="high"><div class="container hero-content"><p class="hero-kicker"><i></i><span id="hero-kicker">${h.kicker}</span></p><h1><span id="hero-title">${h.title}</span><br><strong id="hero-accent">${h.accent}</strong></h1><p id="hero-description" class="hero-description">${h.body}</p><div class="hero-actions">${button('사업분야 살펴보기','#/services','lime')}${button('대한전기이엔지 알아보기','#/company','outline')}</div></div><div class="container hero-bottom"><div class="hero-controls"><span class="hero-counter"><b id="hero-number">01</b> / 03</span><div class="hero-progress"><span id="hero-progress"></span></div><button data-action="hero-prev" aria-label="이전 배너">←</button><button data-action="hero-next" aria-label="다음 배너">→</button></div><span id="hero-label">${h.label}</span><a class="hero-scroll" href="#expertise">SCROLL TO EXPLORE <span>↓</span></a></div><div id="hero-figure" class="hero-figure"></div></section>
    <div class="intro-strip"><div class="container">${SITE.groups.map(g=>`<a class="strip-item" href="#/services?group=${g.id}"><span>${g.number}</span><div><strong>${g.name}</strong><small>${g.en}</small></div></a>`).join('')}</div></div>
    <section class="section expertise" id="expertise"><div class="container"><div class="section-heading"><div><div class="eyebrow">OUR EXPERTISE</div><h2>안전을 연결하는 기술,<br>현장에 답을 더합니다.</h2></div><p>전기가 흐르는 모든 곳에 필요한 전문성.<br>설비의 시작부터 운영의 모든 순간까지,<br>현장에 맞는 안전 솔루션을 제안합니다.</p></div><div class="expertise-grid">${SITE.groups.map(g=>`<a class="expertise-card" href="#/services?group=${g.id}"><div class="card-photo">${image(g.image,g.name+' 예시 사진')}<span class="card-number">${g.number}</span></div><div class="card-body"><div class="card-en">${g.en}</div><div class="card-title"><h3>${g.name}</h3><span class="round-arrow" aria-hidden="true">↗</span></div><p>${g.desc}</p></div></a>`).join('')}</div><div class="expertise-bottom"><p>* 사진은 분야의 이해를 돕기 위한 예시 이미지입니다.</p><a class="text-link" href="#/services">전체 사업분야 보기 <span>↗</span></a></div></div></section>
    <section class="section"><div class="container approach"><div class="approach-picture">${image('wind-energy.jpg','푸른 자연과 풍력 발전설비')}<div class="picture-label"><span>Safety, first.</span>기술의 중심에<br>언제나 안전을 둡니다.</div></div><div class="approach-copy"><div class="eyebrow">THE 대한전기이엔지 APPROACH</div><h2>숫자 너머의 신호를 읽고,<br>현장 너머의 가치를 봅니다.</h2><p>정확한 진단은 설비의 상태를 아는 것에서 끝나지 않습니다. 이해하기 쉬운 설명과 실행 가능한 방향으로 현장의 다음 결정을 돕습니다.</p><div class="principle"><span>01</span><div><h3>정확하게 살피고</h3><p>설비와 운영 환경을 함께 이해하는 진단</p></div></div><div class="principle"><span>02</span><div><h3>명확하게 전달하고</h3><p>현장에서 활용할 수 있는 정보와 제안</p></div></div><div class="principle"><span>03</span><div><h3>지속적으로 함께합니다</h3><p>한 번의 점검을 넘어, 안정적인 운영의 파트너로</p></div></div><a class="text-link" href="#/company">우리의 이야기 <span>↗</span></a></div></div></section>
    <section class="section projects"><div class="container"><div class="section-heading"><div><div class="eyebrow light">SOLUTIONS IN ACTION</div><h2>다양한 에너지 현장,<br>하나의 안전한 방향.</h2></div><p>어떤 현장에 어떤 기술이 필요할까요?<br>프로젝트 구성 예시로 살펴보세요.</p></div><div class="case-grid">${caseCards()}</div><p class="sample-caption">PROJECT CONCEPT — 아래 사례는 실제 수행 실적이 아닌 디자인·콘텐츠 목업입니다.</p></div></section>
    ${contactBand()}`;
  }
  function services() {
    const selected = state.serviceGroup;
    const list = SITE.services.filter(s => selected === 'all' || s.group === selected);
    return `${pageTop('OUR EXPERTISE','사업분야','현장에 필요한 기술을 찾으세요. 설비 진단부터 안전관리와 공사까지 함께합니다.')}<section class="subsection"><div class="container"><div class="filter-row" aria-label="사업분야 필터">${[{id:'all',name:'전체 서비스'},...SITE.groups].map(g=>`<button class="filter-button ${selected===g.id?'active':''}" data-service-group="${g.id}" aria-pressed="${selected===g.id}">${g.name}</button>`).join('')}</div><div class="service-list">${list.map(s=>`<a class="service-item" href="#/service/${s.id}"><small>${s.en}</small><h2>${s.name}</h2><p>${s.desc}</p><div class="service-bottom"><span>${groupFor(s).name}</span><span aria-hidden="true">↗</span></div></a>`).join('')}</div><div class="note-box">서비스 설명은 웹사이트 구성을 위한 예시입니다. 실제 제공 범위와 기술 자료로 교체할 수 있습니다.</div></div></section>${contactBand()}`;
  }
  function serviceDetail(id) {
    const s = SITE.services.find(s=>s.id===id); if(!s) return notFound(); const g = groupFor(s);
    return `${pageTop(s.en,s.name,s.desc,'사업분야 / '+s.name)}<section class="subsection"><div class="container"><div class="detail-intro">${image(g.image,s.name+' 분야 예시 사진')}<div><div class="eyebrow">${g.name}</div><h2>설비의 현재를 이해하고,<br>다음 운영을 준비합니다.</h2><p>${s.desc} 현장의 설비 구성과 운영 조건을 바탕으로 필요한 진단 항목을 함께 정리합니다.</p>${button('이 서비스 견적 문의','#/quote?service='+s.id)}</div></div><div class="detail-layout"><aside class="detail-side"><h3>${g.name}</h3>${SITE.services.filter(a=>a.group===s.group).map(a=>`<a class="${a.id===s.id?'active':''}" href="#/service/${a.id}">${a.name}</a>`).join('')}<a href="#/services">← 전체 사업분야</a></aside><div><section class="detail-section"><h2>주요 진단·검토 대상</h2><div class="target-tabs" role="tablist" aria-label="대상 선택">${s.targets.map((t,i)=>`<button id="target-tab-${i}" role="tab" aria-selected="${i===0}" aria-controls="target-panel" tabindex="${i===0?0:-1}" class="${i===0?'active':''}" data-target-index="${i}" data-service-id="${s.id}">${t}</button>`).join('')}</div><div class="target-panel" id="target-panel" role="tabpanel" tabindex="0" aria-labelledby="target-tab-0">${targetContent(s,0)}</div><p class="target-note">※ 항목과 설명은 예시이며, 실제 진단 범위는 현장 조건에 따라 협의합니다.</p></section><section class="detail-section"><h2>이렇게 진행합니다</h2><div class="process-grid">${[['현장 이해','설비와 운영 조건을 확인합니다.'],['범위 협의','목적과 일정, 항목을 정리합니다.'],['점검·분석','설비의 상태와 신호를 살핍니다.'],['결과 안내','관리 방향과 후속 조치를 정리합니다.']].map((p,i)=>`<div class="process-step"><span>0${i+1}</span><h3>${p[0]}</h3><p>${p[1]}</p></div>`).join('')}</div></section><section class="detail-section faq"><h2>자주 묻는 질문</h2><details><summary>우리 현장에도 이 서비스가 필요한가요?</summary><p>설비 종류와 운영 방식에 따라 적합한 항목이 달라집니다. 상담 전에 설비 목록과 점검 목적을 정리하면 도움이 됩니다.</p></details><details><summary>어떤 자료를 준비하면 좋을까요?</summary><p>설비 목록, 도면, 이전 점검 이력, 예상 일정 등 준비 가능한 자료를 정리해 주세요. 상세 범위는 담당자와 협의할 수 있습니다.</p></details></section><div class="callout"><div><h3>필요한 항목이 잘 보이지 않나요?</h3><p>현장의 상황을 알려주시면 함께 찾아보겠습니다.</p></div>${button('견적 문의','#/quote?service='+s.id)}</div></div></div></div></section>`;
  }
  function targetContent(s,i){return `<h3>${esc(s.targets[i])}</h3><p>${esc(s.targets[i])}의 상태와 운영 조건을 확인하고, ${esc(s.name)} 목적에 맞는 검토 항목을 정리합니다. 점검 이력과 관찰 결과를 바탕으로 관리 방향을 설명하는 콘텐츠 예시입니다.</p>`;}
  function company(){return `${pageTop('ABOUT 대한전기이엔지','안전으로 이어지는 우리의 이야기','전기가 흐르는 일상과 산업, 그 기반을 더 단단하게 만드는 일을 생각합니다.','회사소개')}<section class="subsection"><div class="container"><div class="company-hero"><div><div class="eyebrow">OUR PURPOSE</div><h2>안전은 기준을 지키는 일,<br>신뢰는 그 이상을 생각하는 일.</h2><p>에너지 인프라는 우리 일상의 보이지 않는 기반입니다. 설비의 작은 변화를 놓치지 않고, 현장에 필요한 정보를 명확하게 전달하는 것. 이 웹사이트는 그 가치를 담아 구성했습니다.</p><div class="contact-info"><dl><dt>FOUNDED</dt><dd>${esc(SITE.founded)}</dd><dt>INDUSTRY</dt><dd>${esc(SITE.industry)}</dd><dt>HEAD OFFICE</dt><dd>${esc(SITE.address)}</dd></dl></div></div>${image('power-grid.jpg','전력 송전 설비 예시')}</div><div class="values">${[['01 / PRECISION','정확함','설비와 환경을 세밀하게 이해하고, 근거 있는 정보를 제공합니다.'],['02 / RESPONSIBILITY','책임감','현장의 안전을 중심에 두고 필요한 과정을 성실하게 이어갑니다.'],['03 / PARTNERSHIP','함께함','기술을 쉽게 설명하고 다음 결정을 함께 고민합니다.']].map(v=>`<div class="value"><span>${v[0]}</span><h3>${v[1]}</h3><p>${v[2]}</p></div>`).join('')}</div></div></section><section class="section expertise"><div class="container"><div class="section-heading"><div><div class="eyebrow">OUR LOCATIONS</div><h2>평택에서<br>함께합니다.</h2></div><p>2010년부터 평택을 기반으로<br>전기설비의 안전을 지켜 왔습니다.</p></div><div class="branch-grid has-map">${SITE.branches.map(b=>{const q=encodeURIComponent(b.address.split(" (")[0]);return `<div class="branch-card"><small>${b.en}</small><h3>${b.name}</h3><p>${b.address}</p><p>${b.detail}</p><div class="map-links"><a class="text-link" href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버 지도 <span aria-hidden="true">↗</span></a><a class="text-link" href="https://map.kakao.com/link/search/${q}" target="_blank" rel="noopener">카카오맵 <span aria-hidden="true">↗</span></a></div></div>`;}).join('')}<iframe class="branch-map" title="본사 위치 지도: ${esc(SITE.address)}" src="https://maps.google.com/maps?q=${encodeURIComponent(SITE.address.split(" (")[0])}&hl=ko&z=16&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div></div></section>${contactBand()}`;}
  function contact(query){const selected=query.get('service')||'';return `${pageTop('LET’S TALK','견적문의','현장의 고민부터 필요한 서비스까지, 편하게 정리해 보세요.')}<section class="subsection"><div class="container contact-layout"><div class="contact-info"><div class="eyebrow">HOW CAN WE HELP?</div><h2>어떤 도움이<br>필요하신가요?</h2><p>서비스를 정확히 모르셔도 괜찮습니다. 설비 종류와 현장 상황을 알려주시면 상담에 필요한 내용을 정리할 수 있습니다.</p><dl><dt>PHONE · 예시</dt><dd><a href="tel:${esc(SITE.phone)}">${esc(SITE.phone)}</a></dd><dt>EMAIL · 예시</dt><dd>${esc(SITE.email)}</dd><dt>OFFICE</dt><dd>${esc(SITE.address)}</dd><dt>BUSINESS HOURS</dt><dd>${esc(SITE.hours)}</dd></dl><div class="note-box">이 양식은 목업입니다. 작성한 내용은 기기에 파일로 저장되며 실제 회사에 발송되지 않습니다.</div></div><form id="contact-form" class="contact-form"><div class="form-grid"><div class="field"><label for="company">회사명 *</label><input id="company" name="company" required maxlength="100" autocomplete="organization" placeholder="회사명을 입력해 주세요"></div><div class="field"><label for="person">담당자명 *</label><input id="person" name="person" required maxlength="50" autocomplete="name" placeholder="성함을 입력해 주세요"></div><div class="field"><label for="email">이메일 *</label><input id="email" name="email" type="email" required maxlength="150" autocomplete="email" placeholder="name@company.com"></div><div class="field"><label for="phone">연락처</label><input id="phone" name="phone" type="tel" maxlength="40" autocomplete="tel" placeholder="연락 가능한 번호"></div><div class="field full"><label for="service">관심 서비스</label><select id="service" name="service"><option value="">서비스를 선택해 주세요</option>${SITE.services.map(s=>`<option value="${s.id}" ${s.id===selected?'selected':''}>${s.name}</option>`).join('')}</select></div><div class="field full"><label for="message">문의 내용 *</label><textarea id="message" name="message" required maxlength="5000" placeholder="설비 종류, 현장 상황, 예상 일정 등을 알려주세요."></textarea></div></div><div class="consent"><input id="consent" name="consent" type="checkbox" required><label for="consent">작성 내용이 내 기기에 파일로 저장되는 것에 동의합니다. <button type="button" data-action="privacy">안내 보기</button></label></div><button class="button" type="submit">문의 내용 저장 <span>↓</span></button><p class="form-note">* 필수 항목입니다. 입력 정보는 서버로 전송되지 않습니다.</p></form></div></section>`;}
  function caseDetail(id){const c=SITE.cases.find(c=>c.id===id);if(!c)return notFound();return `${pageTop('PROJECT CONCEPT',c.title.replace('\n',' '),c.tag,'시공사례 / 프로젝트 예시')}<section class="subsection"><div class="container"><div class="detail-intro">${image(c.image,c.title.replace('\n',' '))}<div><span class="badge">실제 실적이 아닌 예시 프로젝트</span><h2 style="margin-top:20px">현장을 이해하고,<br>필요한 방향을 찾습니다.</h2><p>${c.desc}</p>${button('관련 서비스 보기','#/service/'+c.service)}</div></div><div class="mini-grid"><div><h3>01. 현장의 과제</h3><p>설비 상태와 운영 조건을 파악하고, 우선 확인해야 할 위험 요인을 정리합니다.</p></div><div><h3>02. 검토 방향</h3><p>현장 조건에 맞는 진단 항목과 점검 일정을 계획하는 흐름을 구성합니다.</p></div><div><h3>03. 전달할 가치</h3><p>이해하기 쉬운 결과 정리와 후속 관리 방향을 제시하는 형식입니다.</p></div></div><div class="note-box">이 페이지는 사례 소개 형식을 보여주는 목업입니다. 실제 고객명, 성과, 사진과 자료를 확보한 뒤 교체해 주세요.</div></div></section>${contactBand()}`;}
  function projects(){return `${pageTop('SOLUTIONS IN ACTION','시공사례','다양한 에너지 현장에 맞춘 프로젝트 구성을 살펴보세요.')}<section class="section projects"><div class="container"><div class="case-grid">${caseCards()}</div><p class="sample-caption">PROJECT CONCEPT — 아래 사례는 실제 수행 실적이 아닌 디자인·콘텐츠 목업입니다.</p></div></section>${contactBand()}`;}
  function animate(){
    revealer?.disconnect();
    if(!calm.matches&&'IntersectionObserver' in window){
      // Reveal only what starts below the fold, and hide again once it drops back below so it replays.
      const below=$$('#main .section-heading, #main .expertise-card, #main .approach-picture, #main .approach-copy, #main .case-card, #main .service-item, #main .value, #main .branch-card, #main .process-step, #main .mini-grid>*, #main .contact-band .container>*').filter(el=>el.getBoundingClientRect().top>innerHeight);
      revealer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting)e.target.classList.add('is-visible');else if(e.boundingClientRect.top>0)e.target.classList.remove('is-visible');}},{rootMargin:'0px 0px -8% 0px'});
      for(const el of below){el.classList.add('reveal');el.style.transitionDelay=`${[...el.parentNode.children].indexOf(el)%4*70}ms`;revealer.observe(el);}
    }
    const host=$('#hero-figure');
    if(host)heroFigure=plugFigure(host);
  }
  // Hero figure: a plug on a hanging cord that docks into a socket and lights the bulb.
  // The cord is a short verlet rope, so it sags and swings; the loop only runs while the figure is on screen.
  function plugFigure(host){

    host.innerHTML=`<svg viewBox="0 0 500 400" role="img" aria-label="전선이 달린 플러그를 콘센트에 꽂으면 전구에 불이 들어오는 선 그림. 마우스를 움직이면 플러그가 따라 움직입니다."><g class="pf-rays"><path d="M120 28v-16M62 52 50 40M178 52l12-12M44 104H28M196 104h16M66 152l-12 10M174 152l12 10"/></g><circle class="pf-glow" cx="120" cy="100" r="62"/><path class="pf-glass" d="M120 52a46 46 0 0 0-26 84c6 5 8 10 8 16h36c0-6 2-11 8-16a46 46 0 0 0-26-84z"/><path class="pf-fil" d="M108 150v-30l6-12 6 12 6-12 6 12v30"/><path class="pf-line" d="M102 156h36M104 166h32M110 176h20"/><path class="pf-floor" d="M20 384H480"/><path class="pf-cord"/><rect class="pf-part" x="392" y="140" width="76" height="120" rx="16"/><rect class="pf-part" x="380" y="160" width="12" height="80" rx="4"/><circle class="pf-hole" cx="430" cy="186" r="5"/><circle class="pf-hole" cx="430" cy="214" r="5"/><circle class="pf-led" cx="430" cy="244" r="3.5"/><g class="pf-plug"><path class="pf-pins" d="M28 -11h18M28 11h18"/><rect class="pf-part" x="-6" y="-24" width="36" height="48" rx="9"/><path class="pf-mark" d="M4 -10v20"/></g></svg>`;
    const svg=host.firstChild,cord=$('.pf-cord',svg),plugEl=$('.pf-plug',svg);
    const anchor={x:120,y:178},target={x:338,y:200},FLOOR=380,N=22,SEG=17;
    const pts=Array.from({length:N},(_,i)=>({x:anchor.x+i*6,y:anchor.y+i*9,px:anchor.x+i*6,py:anchor.y+i*9}));
    let goal={x:190,y:340},plug={x:190,y:340,a:-18},frame=0,visible=false,timer=0;
    function step(){
      plug.x+=(goal.x-plug.x)*.14;plug.y+=(goal.y-plug.y)*.14;
      const docked=Math.hypot(target.x-plug.x,target.y-plug.y)<6;
      if(docked){plug.x=target.x;plug.y=target.y;}
      const tilt=docked?0:Math.max(-35,Math.min(35,(goal.x-plug.x)*-.25-(plug.y>300?12:0)));
      plug.a+=(tilt-plug.a)*.15;
      svg.classList.toggle('is-on',docked);
      for(let i=1;i<N;i++){const p=pts[i],vx=(p.x-p.px)*.985,vy=(p.y-p.py)*.985;p.px=p.x;p.py=p.y;p.x+=vx;p.y+=vy+.55;}
      const rad=plug.a*Math.PI/180,end={x:plug.x-6*Math.cos(rad),y:plug.y-6*Math.sin(rad)};
      for(let k=0;k<14;k++){
        pts[0].x=anchor.x;pts[0].y=anchor.y;pts[N-1].x=end.x;pts[N-1].y=end.y;
        for(let i=0;i<N-1;i++){
          const a=pts[i],b=pts[i+1],dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1;
          if(len<=SEG)continue;
          const fa=i===0?0:1,fb=i+1===N-1?0:1,f=(len-SEG)/len/(fa+fb||1);
          a.x+=dx*f*fa;a.y+=dy*f*fa;b.x-=dx*f*fb;b.y-=dy*f*fb;
        }
        for(const p of pts)if(p.y>FLOOR){p.y=FLOOR;p.px=p.x-(p.x-p.px)*.6;}
      }
      let d=`M${pts[0].x} ${pts[0].y}`;
      for(let i=1;i<N-1;i++)d+=`Q${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${((pts[i].x+pts[i+1].x)/2).toFixed(1)} ${((pts[i].y+pts[i+1].y)/2).toFixed(1)}`;
      cord.setAttribute('d',d);
      plugEl.setAttribute('transform',`translate(${plug.x.toFixed(1)} ${plug.y.toFixed(1)}) rotate(${plug.a.toFixed(1)})`);
    }
    const loop=()=>{step();frame=visible?requestAnimationFrame(loop):0;};
    if(calm.matches){goal={...target};plug={...target,a:0};for(let i=0;i<400;i++)step();return {destroy(){}};}
    for(let i=0;i<120;i++)step();
    timer=setTimeout(()=>{goal={...target};},700);
    const seen=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible&&!frame)loop();});
    seen.observe(host);
    const follow=ev=>{
      const r=svg.getBoundingClientRect();
      let x=Math.max(170,Math.min(target.x,(ev.clientX-r.left)/r.width*500)),y=Math.max(60,Math.min(360,(ev.clientY-r.top)/r.height*400));
      if(Math.hypot(target.x-x,target.y-y)<40){x=target.x;y=target.y;}
      goal={x,y};
    };
    host.addEventListener('pointermove',follow);host.addEventListener('pointerdown',follow);
    host.addEventListener('pointerleave',()=>{goal={...target};});
    return {destroy(){visible=false;cancelAnimationFrame(frame);clearTimeout(timer);seen.disconnect();}};
  }
  function notFound(){return `<div class="container not-found"><h1>404</h1><p>요청하신 페이지를 찾을 수 없습니다.</p>${button('홈으로 돌아가기','#/')}</div>`;}
  function closeMenu(){document.body.classList.remove('menu-open');$('#mobile-nav').hidden=true;$('.menu-toggle').setAttribute('aria-expanded','false');$('.menu-toggle').setAttribute('aria-label','메뉴 열기');}
  function render(options={}){
    const raw=location.hash.slice(1)||'/'; const [path,queryString='']=raw.split('?');const query=new URLSearchParams(queryString); const parts=path.split('/').filter(Boolean); const route=parts[0]||'home';
    if(route==='services'&&!options.keepScroll)state.serviceGroup=SITE.groups.some(g=>g.id===query.get('group'))?query.get('group'):'all';
    const renderers={home,company,services,projects,quote:()=>contact(query),contact:()=>contact(query),service:()=>serviceDetail(parts[1]),case:()=>caseDetail(parts[1])};
    pageKey=({service:'services',case:'projects',contact:'quote'})[route]||route;
    heroFigure?.destroy();heroFigure=null;
    main.innerHTML=(renderers[route]||notFound)();closeMenu();
    const navRoute=pageKey;
    $$('.desktop-nav a').forEach(a=>{a.classList.toggle('active',a.dataset.nav===navRoute);if(a.dataset.nav===navRoute)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
    const titles={home:SITE.tagline,company:'회사소개',services:'사업분야',projects:'시공사례',quote:'견적문의',contact:'견적문의',service:SITE.services.find(s=>s.id===parts[1])?.name,case:'프로젝트 예시'};
    document.title=`${titles[route]||'페이지 안내'} | 대한전기이엔지 CONCEPT`;
    // #expertise는 홈 내부 이동이며, 실제 페이지 라우트와 구분합니다.
    if(!options.keepScroll){window.scrollTo({top:0,behavior:'instant'});if(options.focus)main.focus({preventScroll:true});}
    if(route==='home'){updateHero();scheduleHero();}
    animate();
  }
  // Hero autoplay: every 6s, keeps going under the mouse; skipped while a keyboard user has focus in it, off screen, in a hidden tab, or with reduced motion.
  let heroTimer=0;
  function scheduleHero(){clearTimeout(heroTimer);if(calm.matches||!$('#hero-photo'))return;heroTimer=setTimeout(()=>{const hero=$('.hero');if(hero&&!hero.querySelector(':focus-visible')&&!document.hidden&&hero.getBoundingClientRect().bottom>0){state.hero=(state.hero+1)%SITE.hero.length;updateHero();}scheduleHero();},6000);}
  function updateHero(){const h=SITE.hero[state.hero];if(!$('#hero-photo'))return;$('#hero-photo').src='assets/'+h.image;$('#hero-photo').alt=h.label+' 예시 사진';$('#hero-kicker').textContent=h.kicker;$('#hero-title').textContent=h.title;$('#hero-accent').textContent=h.accent;$('#hero-description').textContent=h.body;$('#hero-label').textContent=h.label;$('#hero-number').textContent=String(state.hero+1).padStart(2,'0');$('#hero-progress').style.transform=`translateX(${state.hero*100}%)`;}
  function download(name,text){const blob=new Blob(['\ufeff'+text],{type:'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  let toastTimer;function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4000);}
  function showDialog(html){$('#dialog-body').innerHTML=html;$('#info-dialog').showModal();}
  document.addEventListener('click',event=>{
    const skip=event.target.closest('a[href="#main"]');if(skip){event.preventDefault();main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});return;}
    const link=event.target.closest('a[href="#expertise"]');if(link){event.preventDefault();$('#expertise')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});return;}
    const group=event.target.closest('[data-service-group]');if(group){state.serviceGroup=group.dataset.serviceGroup;render({keepScroll:true});$(`[data-service-group="${state.serviceGroup}"]`)?.focus({preventScroll:true});return;}
    const tab=event.target.closest('[data-target-index]');if(tab){selectTarget(tab);return;}
    const action=event.target.closest('[data-action]')?.dataset.action;
    if(action==='hero-prev'||action==='hero-next'){state.hero=(state.hero+(action==='hero-next'?1:-1)+SITE.hero.length)%SITE.hero.length;updateHero();scheduleHero();}
    if(action==='close-dialog')$('#info-dialog').close();
    if(action==='privacy')showDialog('<h2>입력 정보와 개인정보 안내</h2><p>이 사이트는 기업 웹사이트 목업입니다. 문의 정보는 서버로 전송하거나 브라우저 저장소에 보관하지 않습니다.</p><p>‘문의 내용 저장’을 누르면 작성 내용을 내 기기의 텍스트 파일로 저장합니다. 페이지를 이동하면 입력한 내용이 사라집니다.</p><p>실제 서비스 운영 시에는 담당자 수신 경로, 개인정보 처리방침과 동의 절차를 별도로 연결해야 합니다.</p>');
    if(action==='credits')showDialog('<h2>이미지와 로고 출처</h2><p>사진은 분야의 이해를 돕기 위한 예시이며 실제 회사 시설·수행 현장이 아닙니다. 원본 링크와 라이선스는 제공한 ASSETS.md에도 정리했습니다.</p><ul><li>분전반 점검: Toolmash Expo / Unsplash</li><li>조명 작업: H&amp;CO / Unsplash</li><li>리모델링 현장: Brett Jordan / Unsplash</li><li>태양광: American Public Power Association / Unsplash</li><li>송전 설비: Lidong / Unsplash</li><li>풍력: Taha Sas / Unsplash</li><li>태양광 패턴: CHUTTERSNAP / Unsplash</li></ul><p><a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer">Unsplash 라이선스 보기 ↗</a></p><p>예시 대한전기이엔지 로고는 이 목업용으로 제작한 수정 가능한 SVG입니다.</p>');
  });
  function selectTarget(tab){const s=SITE.services.find(s=>s.id===tab.dataset.serviceId);$$('[data-target-index]').forEach(t=>{const on=t===tab;t.classList.toggle('active',on);t.setAttribute('aria-selected',String(on));t.tabIndex=on?0:-1;});$('#target-panel').innerHTML=targetContent(s,Number(tab.dataset.targetIndex));$('#target-panel').setAttribute('aria-labelledby',tab.id);}
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();const tab=e.target.closest('[data-target-index]');if(tab&&['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();const tabs=$$('[data-target-index]');let i=tabs.indexOf(tab);i=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectTarget(tabs[i]);tabs[i].focus();}});
  document.addEventListener('submit',event=>{
    if(event.target.id==='contact-form'){event.preventDefault();const f=new FormData(event.target);const service=SITE.services.find(s=>s.id===f.get('service'));const text=`대한전기이엔지 문의 내용 (목업 · 실제 발송되지 않음)\n\n회사명: ${f.get('company')}\n담당자명: ${f.get('person')}\n이메일: ${f.get('email')}\n연락처: ${f.get('phone')||'-'}\n관심 서비스: ${service?.name||'선택 안 함'}\n\n문의 내용\n${f.get('message')}\n`;download('대한전기이엔지-문의내용.txt',text);toast('문의 내용을 저장했습니다. 실제로 발송되지는 않았습니다.');}
  });
  $('.menu-toggle').addEventListener('click',()=>{const open=$('#mobile-nav').hidden;$('#mobile-nav').hidden=!open;document.body.classList.toggle('menu-open',open);$('.menu-toggle').setAttribute('aria-expanded',String(open));$('.menu-toggle').setAttribute('aria-label',open?'메뉴 닫기':'메뉴 열기');});
  $('#mobile-nav').addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
  $('#info-dialog').addEventListener('click',e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.currentTarget.close();}});
  $('.back-top').addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));
  window.addEventListener('scroll',()=>$('.back-top').classList.toggle('visible',scrollY>500),{passive:true});
  window.addEventListener('hashchange',()=>render({focus:true}));
  window.addEventListener('resize',()=>{if(innerWidth>900)closeMenu();});
  $('#year').textContent=new Date().getFullYear();
  $$('#header-call, .call-link').forEach(a=>{a.href='tel:'+SITE.phone.replace(/[^\d+]/g,'');a.setAttribute('aria-label','전화상담 '+SITE.phone);});
  render();
})();
