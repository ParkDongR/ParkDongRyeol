/* =========================================================
   사이트의 글과 예시 데이터는 이 파일에서 수정하세요.
   사진은 assets/ 폴더에서 같은 파일명으로 교체할 수 있습니다.
   회사 기본 정보(설립일, 업종, 주소, 사업 분야)는 실제 정보입니다.
   시공사례·대표번호·이메일은 아직 예시이니 실제 자료로 교체하세요.
   ========================================================= */
window.SITE = {
  name: '대한전기이엔지',
  tagline: '에너지의 내일을 더 안전하게',
  email: 'contact@example.com',
  phone: '02-000-0000', // 예시 번호: 실제 대표번호로 교체하세요.
  address: '경기도 평택시 평남로 1012 (동삭동) 5층 501호',
  founded: '2010년 11월 30일',
  industry: '기타 엔지니어링 서비스업 · 전기설비 건설업',
  hours: '평일 09:00–18:00 · 주말 및 공휴일 휴무',
  hero: [
    { image:'hero-panel.jpg', kicker:'ENGINEERING SAFETY, EVERY DAY', title:'대한전기이엔지가 직접 진단하며,', accent:'내일의 안전을 설계합니다.', body:'안전진단과 안전관리대행부터 보호협조, 드론 열화상 진단까지.\n보이지 않는 위험을 읽고, 흔들림 없는 일상을 만듭니다.', label:'01 — SAFETY DIAGNOSIS' },
    { image:'hero-lighting.jpg', kicker:'RELIABILITY STARTS WITH INSIGHT', title:'작은 신호를 놓치지 않는 기술,', accent:'멈추지 않는 현장을 위해.', body:'분전반부터 조명 하나까지, 설비의 현재를 정확하게.\n안전한 전기 사용은 꼼꼼한 점검에서 시작됩니다.', label:'02 — INSPECTION & REPAIR' },
    { image:'hero-renovation.jpg', kicker:'BUILT RIGHT, WIRED SAFE', title:'오래 머무는 공간일수록,', accent:'전기는 처음부터 바르게.', body:'신축부터 리모델링까지 배선과 전기설비 공사를 맡습니다.\n점검에서 찾은 개선 사항도 직접 시공합니다.', label:'03 — ELECTRICAL CONSTRUCTION' }
  ],
  groups: [
    {id:'diagnosis',number:'01',name:'안전진단',en:'SAFETY DIAGNOSTICS',image:'power-grid.jpg',desc:'설비의 작은 변화에서 위험의 신호를 읽습니다. 현장 측정과 드론 열화상으로 보이지 않는 이상을 찾아냅니다.'},
    {id:'consulting',number:'02',name:'컨설팅·보호협조',en:'CONSULTING & PROTECTION',image:'solar-detail.jpg',desc:'문제가 생기기 전에, 한발 먼저. 설비 운영 기준을 세우고 사고가 번지지 않도록 보호계전기를 맞춥니다.'},
    {id:'management',number:'03',name:'안전관리·공사',en:'MANAGEMENT & CONSTRUCTION',image:'wind-energy.jpg',desc:'일상 점검에서 설비 시공까지. 전기설비가 운영되는 전 과정을 책임지고 관리합니다.'}
  ],
  services: [
    {id:'safety-diagnosis',group:'diagnosis',name:'전기설비 안전진단',en:'SAFETY DIAGNOSTICS',desc:'수변전설비와 배전설비의 절연·접지·부하 상태를 측정해 사고로 이어질 수 있는 이상을 확인합니다.',targets:['수변전설비','변압기','차단기','배전반','케이블','접지설비']},
    {id:'drone-thermal',group:'diagnosis',name:'드론 열화상 진단',en:'DRONE THERMAL INSPECTION',desc:'사람이 접근하기 어려운 설비를 드론 열화상 카메라로 촬영해 과열 지점과 이상 발열을 찾아냅니다.',targets:['태양광 발전설비','송배전 선로','지붕·고소 설비','대규모 부지']},
    {id:'consulting',group:'consulting',name:'전기설비 안전 컨설팅',en:'SAFETY CONSULTING',desc:'설비 현황과 운영 방식을 검토해 개선 우선순위와 안전 관리 기준을 정리합니다.',targets:['설비 현황 검토','개선 방안','안전관리 체계','법정 기준 검토']},
    {id:'protection',group:'consulting',name:'보호계전기 보호협조',en:'PROTECTION COORDINATION',desc:'고장이 난 구간만 빠르게 분리되도록 보호계전기 정정값과 동작 순서를 검토하고 맞춥니다.',targets:['보호계전기 정정','보호협조 검토','계전기 시험','단락·지락 검토']},
    {id:'safety-management',group:'management',name:'전기설비 안전관리대행',en:'SAFETY MANAGEMENT',desc:'전기안전관리자를 대신해 정기 점검과 기록 관리를 맡아 설비를 안정적으로 운영하도록 돕습니다.',targets:['정기 점검','점검 기록 관리','설비 이상 대응','안전 교육']},
    {id:'construction',group:'management',name:'전기설비 공사',en:'ELECTRICAL CONSTRUCTION',desc:'진단과 점검에서 확인된 개선 사항을 직접 시공하고, 신규 전기설비 공사도 수행합니다.',targets:['수변전설비 공사','배전설비 공사','설비 개선 공사']}
  ],
  cases: [
    {id:'factory',tag:'안전진단 · 예시 프로젝트',title:'현장의 멈춤을 줄이는\n선제적 설비 진단',image:'power-grid.jpg',desc:'생산시설의 전력설비를 점검하고, 설비별 관리 우선순위를 정리하는 프로젝트 구성 예시입니다.',service:'safety-diagnosis'},
    {id:'solar',tag:'드론 열화상 · 예시 프로젝트',title:'태양광 발전의\n안정적인 내일을 위해',image:'solar-detail.jpg',desc:'드론 열화상으로 태양광 모듈의 이상 발열을 찾고 관리 흐름을 정리하는 예시입니다.',service:'drone-thermal'},
    {id:'wind',tag:'안전관리대행 · 예시 프로젝트',title:'바람의 가능성을\n안전한 에너지로',image:'wind-energy.jpg',desc:'친환경 에너지 설비의 정기 점검과 유지관리 과정을 구성한 예시입니다.',service:'safety-management'}
  ],
  branches:[{name:'본사',en:'HEAD OFFICE',address:'경기도 평택시 평남로 1012 (동삭동) 5층 501호',detail:'방문 상담은 전화로 먼저 일정을 잡아 주세요.'}]
};
