// 도피아 공식 홈페이지 — 문구·프로젝트·서비스·링크를 모두 여기서 고칩니다.
// 고친 뒤: node scripts/company-site/build.mjs  →  public/company/ 가 다시 만들어집니다.
//
// 미디어 경로는 public/company/assets/media/ 기준입니다.
// 공개 여부가 정해지지 않은 링크는 null 로 둡니다. null 이면 버튼이 화면에 나오지 않습니다.

export const site = {
  name: 'Doppia',
  nameKo: '도피아',
  title: '도피아 Doppia — 사업과 공간을, 보고 경험할 수 있게',
  description: '도피아는 기업과 기관의 아이디어를 웹사이트, 영상, 공간 시안, 인터랙티브 데모로 구현합니다.',
  // 공식 문의 메일 (개인정보처리방침·기존 랜딩에 공개된 주소). 문의 폼은 연결된 백엔드가 없어 만들지 않았습니다.
  contactEmail: 'support@doppia.ai',
  contactSubject: '[프로젝트 문의] ',
  // 푸터 사업자 정보 (doppia.ai 기존 랜딩 푸터에 공개된 값과 동일)
  company: {
    name: '주식회사 아담컴퍼니',
    ceo: '전예담',
    bizNo: '785-86-03908',
    address: '인천광역시 서구 청라한내로72번길 7-29 1003호',
  },
  nav: [
    { label: '프로젝트', href: 'projects.html' },
    { label: '서비스', href: 'index.html#services' },
    { label: '도피아 소개', href: 'about.html' },
    { label: '문의', href: 'index.html#contact' },
  ],
};

export const hero = {
  title: '사업과 공간을,<br>눈으로 보고 직접 경험할 수 있게 만듭니다.',
  lead: '도피아는 기업과 기관의 아이디어를 웹사이트, 영상, 공간 시안, 인터랙티브 데모로 구현합니다.',
  cta: { label: '프로젝트 보기', href: '#projects' },
  // 첫 화면 슬라이드 = 실제 결과물만. 첫 장이 기본으로 보이고(자바스크립트가 꺼져 있어도), 6초마다 넘어갑니다.
  //   kind: duo(PC+모바일) | strip(이미지 여러 장 나란히) | phones(휴대폰 화면)
  slides: [
    {
      project: 'jaenova', tab: '재노바 아너스', kind: 'duo',
      desktop: { src: 'jaenova/home-desktop.jpg', w: 1600, h: 1000, alt: '재노바 아너스 홈페이지 메인 화면 (PC)' },
      mobile: { src: 'jaenova/home-mobile.jpg', w: 640, h: 1385, alt: '재노바 아너스 홈페이지 메인 화면 (모바일)' },
      label: '재인건설 · 재노바 아너스 홈페이지',
      caption: '건축 사업과 송도 주거 현장 사진을 PC·모바일에서 살펴보는 기업 홈페이지',
    },
    {
      project: 'uri-clinic', tab: '우리의원', kind: 'floors',
      images: [
        { src: 'uri/2f-reception.jpg', w: 1600, h: 893, alt: '2층 우리의원 접수대 시안', tag: '2F 우리의원' },
        { src: 'uri/3f-living.jpg', w: 1600, h: 893, alt: '3층 부부 레지던스 거실 시안', tag: '3F 부부 레지던스' },
      ],
      label: '우리의원 · 2층·3층 공간 시안',
      caption: '한 건물 안의 의원과 주택을 층별 구조도와 방마다의 시안으로 표현한 공간계획 제안',
    },
    {
      project: 'mimi-pharm', tab: '미미팜', kind: 'phones',
      images: [
        { src: 'mimi/recap-poster.jpg', w: 720, h: 1280, alt: '오픈 파티 리캡 영상 장면' },
        { src: 'mimi/photodump-jp-poster.jpg', w: 720, h: 1280, alt: '포토덤프 영상 장면 (일본어판)' },
        { src: 'mimi/live-dj-jp-poster.jpg', w: 720, h: 1280, alt: '라이브 DJ 영상 장면 (일본어판)' },
        { src: 'mimi/next-4f-jp-poster.jpg', w: 720, h: 1280, alt: '4층 안내 영상 장면 (일본어판)' },
      ],
      label: '미미팜 · 오픈 파티 영상 시리즈',
      caption: '약국 안 DJ 오픈 파티를 편별 세로 홍보 영상으로 — 외국인 관광객을 위한 일본어판까지',
    },
    {
      project: 'inu-album', tab: '인천대 동문회', kind: 'phones',
      images: [
        { src: 'inu/album-top.jpg', w: 640, h: 1385, alt: '앨범 표지' },
        { src: 'inu/album-letter.jpg', w: 640, h: 1385, alt: '축하 편지' },
        { src: 'inu/album-timeline.jpg', w: 640, h: 1385, alt: '학년별 타임라인' },
        { src: 'inu/album-gallery.jpg', w: 640, h: 1385, alt: '다음 장' },
      ],
      label: '인천대 동문회 · 졸업앨범 서비스 제안',
      caption: '휴대폰에서 넘겨 보는 디지털 졸업앨범 프로토타입 (인물은 AI 가상 인물)',
    },
  ],
};

// 숫자 띠 — 모두 프로젝트 자료에서 확인된 값. 누르면 해당 프로젝트로.
export const facts = [
  { count: 6, unit: '가지', label: '실제로 만든 결과물 형식', note: '웹사이트 · 3D 데모 · 공간 시안 · 영상 · SNS 기획서 · 디지털 앨범', project: null },
  { count: 19, unit: '장', label: '우리의원 4K 공간 시안 이미지', note: '2층 의원 · 3층 부부 레지던스', project: 'uri-clinic' },
  { count: 3, unit: '가지 보기', label: '직접 걸어 보는 3D 공간 데모', note: '걷기 · 3D 전체 · 2D 평면', project: 'uri-clinic', hash: 'demo3d' },
  { count: 2, unit: '개 언어', label: '재노바 아너스 홈페이지', note: '한국어 · 영어', project: 'jaenova' },
];

// 일하는 순서 (재노바 아너스 '계획을 현실로' 6단계 형식)
export const process = {
  title: '이야기에서 결과물까지',
  lead: '설명을 듣는 데서 시작해, 바로 쓸 수 있는 형태로 전달하는 데서 끝납니다.',
  steps: [
    { en: 'Listen', title: '듣기', body: '누구에게 무엇을 전하려는지' },
    { en: 'Format', title: '형식 정하기', body: '웹·영상·시안·데모 중 맞는 것' },
    { en: 'Draft', title: '첫 시안', body: '말보다 화면으로 먼저' },
    { en: 'Refine', title: '함께 고치기', body: '보면서 고칠 곳을 정리' },
    { en: 'Deliver', title: '전달', body: '바로 쓸 수 있는 형태로' },
  ],
};

// 홈의 짧은 소개 + 도피아 소개 페이지(about.html)
// 탄생 배경은 투자소개서(2026-10) 팀 소개와 같은 사실만 씁니다. 설립 연도·이름의 뜻 등 확인 안 된 내용은 넣지 않았습니다.
export const about = {
  title: '전하려는 사람에게 맞는 형태로 만듭니다',
  body: '도피아는 기술 목록보다 목적에서 출발합니다. 고객이 누구에게 무엇을 전하려는지 먼저 듣고, 그 사람이 직접 보고 눌러 볼 수 있는 형태를 고릅니다. 웹사이트일 수도, 영상이나 공간 시안, 휴대폰으로 넘겨 보는 앨범일 수도 있습니다. 말로 설명하던 사업과 공간이 화면 위에서 확인되는 데까지 기획하고 만듭니다.',
  more: '도피아 이야기 더 보기',

  page: {
    title: '말로 설명하던 것을,<br>보고 써 볼 수 있게 만드는 팀',
    lead: '도피아는 기업과 기관이 가진 사업·공간·서비스를 웹사이트, 영상, 이미지, 공간 시안, 앨범, 인터랙티브 데모처럼 직접 보고 경험할 수 있는 결과물로 기획하고 만듭니다.',
    sections: [
      {
        kicker: 'What',
        title: '도피아는 무엇을 하나요',
        paras: [
          '사업 설명서나 도면, 회의에서 오간 말은 듣는 사람마다 다르게 그려집니다. 도피아는 그것을 누구나 같은 모습으로 볼 수 있게 만듭니다. 기업 홈페이지, 홍보 영상과 이미지, 층별 공간 시안, 휴대폰으로 넘겨 보는 앨범, 직접 걸어 볼 수 있는 3D 데모가 그 결과물입니다.',
          '도피아는 사진 한 장으로 판매용 콘텐츠를 만드는 AI 도구를 직접 개발하고 운영하는 팀이기도 합니다. 그래서 첫 시안을 빠르게 만들어 보여 드리고, 보면서 함께 고쳐 나갈 수 있습니다.',
        ],
      },
      {
        kicker: 'Why',
        title: '판매자의 불편에서 시작했습니다',
        paras: [
          '도피아의 대표는 인플루언서로 활동한 뒤 자신의 언더웨어 제품을 직접 만들어 팔았습니다. 제품은 준비됐지만 그것을 알리는 일이 더 어려웠습니다. 촬영과 편집에 시간과 비용이 들었고, 만든 콘텐츠를 사람들에게 보이게 하는 것도 쉽지 않았습니다.',
          '좋은 제품도 보여 줄 방법이 없으면 전해지지 않는다는 것을 그때 직접 겪었습니다. 그래서 촬영 없이 사진 한 장으로 판매 콘텐츠를 만드는 도구를 만들기 시작했고, 그것이 도피아의 출발입니다.',
        ],
      },
      {
        kicker: 'Background',
        title: '사진 한 장에서, 사업과 공간으로',
        paras: [
          '도구를 만들며 고객을 만나 보니 필요한 것은 사진 한 장보다 넓었습니다. 건설사는 지어 온 건물과 현장을 보여 줄 홈페이지가, 의원은 층마다 용도가 다른 공간의 계획을 보여 줄 시안이, 동문회는 다음 졸업생에게 건넬 앨범의 실물이 필요했습니다.',
          '모두 말로는 설명할 수 있지만 눈으로 확인하기는 어려운 것들이었습니다. 도피아는 지금 그 간격을 메우는 일을 합니다. 시작은 제품 사진이었지만, 하는 일은 같습니다. 보여 줄 방법이 없던 것을 보이게 만드는 일입니다.',
        ],
      },
    ],
    principles: {
      title: '일하는 방식',
      items: [
        { title: '누구에게 보여 줄지부터 묻습니다', body: '같은 사진도 프로필, 상품 소개, 홍보 영상에 쓸 때 만드는 방법이 달라집니다. 결과물의 형식은 보는 사람이 정합니다.' },
        { title: '먼저 만들어 보여 드립니다', body: '긴 설명보다 첫 시안이 빠릅니다. 화면으로 확인하면서 고칠 곳을 함께 정합니다.' },
        { title: '있는 것으로 만듭니다', body: '고객의 실제 자료로 만들고, AI로 보충한 부분은 결과물에 밝힙니다. 제안과 시연 단계의 작업은 그렇다고 적습니다.' },
      ],
    },
    company: {
      title: '회사 정보',
      rows: [
        ['서비스명', '도피아 (Doppia)'],
        ['운영사', '주식회사 아담컴퍼니'],
        ['대표', '전예담'],
        ['소재지', '인천광역시 서구 청라'],
        ['AI 콘텐츠 도구', { text: 'doppia.ai', href: 'https://doppia.ai' }],
        ['문의', { text: 'support@doppia.ai', href: 'mailto:support@doppia.ai' }],
      ],
    },
  },
};

export const contact = {
  title: '준비 중인 프로젝트를 들려주세요.',
  body: '어떤 사업이나 공간인지, 누구에게 보여 주고 싶은지, 언제까지 필요한지 적어 보내 주세요. 검토한 뒤 메일로 답장드립니다.',
  button: '메일로 문의하기',
};

// 서비스 — cases 는 아래 projects 의 slug
export const services = [
  {
    id: 'web',
    ask: '회사와 사업을, 방문자가 직접 둘러보게 하고 싶다',
    title: '웹사이트·인터랙티브 개발',
    body: '기업 홈페이지와 사업 소개 페이지, PC와 휴대폰에서 직접 체험하는 3D 데모를 만듭니다.',
    cases: ['jaenova', { slug: 'uri-clinic', hash: 'demo3d', title: '직접 걸어 보는 3D 공간 데모' }],
  },
  {
    id: 'media',
    ask: '전하고 싶은 내용을 영상과 이미지로 보여 주고 싶다',
    title: '영상·이미지 제작',
    body: '기관 홍보영상, 사진 한 장에서 출발하는 콘텐츠, 쓰임새에 맞춘 시각 자료를 만듭니다.',
    cases: [{ slug: 'mimi-pharm', title: '오픈 파티 영상 시리즈' }, 'cheongna'],
  },
  {
    id: 'space',
    ask: '아직 계획 단계인 공간을 미리 보여 주고 싶다',
    title: '공간 시각화',
    body: '공간의 용도와 층별 구성, 분위기를 이미지·영상·구조도로 정리해 전달합니다.',
    cases: ['uri-clinic'],
  },
  {
    id: 'plan',
    ask: '제안하려는 서비스를 실물처럼 보여 주고 싶다',
    title: '브랜드·서비스 기획',
    body: '기관이나 매장이 제안하려는 서비스를 구체화하고, 직접 볼 수 있는 샘플과 기획서로 보여 줍니다.',
    cases: ['inu-album', { slug: 'mimi-pharm', title: 'SNS 마케팅 기획서 4권' }, 'coffee-studio'],
  },
];

// 프로젝트
//   featured: 홈 대표 프로젝트에 큰 형식으로 노출 (order 순)
//   layout: 홈에서 쓰는 형식 — web | interactive | space | compare | album
//   detail: 상세 페이지 (없으면 상세 페이지를 만들지 않음 — 짧은 사례)
//   blocks 형식: pair(PC+모바일) | browser | phone | phones | video | compare | floors | note
export const projects = [
  {
    slug: 'jaenova',
    brief: '회사 소개보다, 실제로 지은 건물과 현장을 방문자가 먼저 보게 하고 싶다.',
    featured: true,
    order: 1,
    layout: 'web',
    client: '재인건설',
    title: '재노바 아너스 홈페이지',
    type: '웹사이트 개발',
    services: ['web'],
    summary: '건축·개발 사업과 송도 주거 현장 사진을 PC와 모바일에서 둘러볼 수 있는 기업 홈페이지를 개발했습니다.',
    // 첫 화면(hero)이 메인 화면을 쓰므로, 대표 프로젝트 칸에서는 송도 프로젝트 상세 화면을 보여 줍니다.
    cover: {
      desktop: { src: 'jaenova/songdo-story.jpg', w: 1600, h: 1000, alt: '송도 프로젝트 상세 — 현장 사진으로 구성한 생활 공간 소개 (PC)' },
      mobile: { src: 'jaenova/songdo-mobile.jpg', w: 640, h: 1385, alt: '송도 프로젝트 상세 첫 화면 (모바일)' },
      caption: '송도 프로젝트 상세 화면 — 고객이 제공한 현장 사진으로 구성',
    },
    links: { live: null },
    // 상세 페이지의 '실제 주소' — 2026-11-30 접속 확인
    urls: [
      { label: '재노바 아너스 홈페이지', url: 'https://jaenovahonors.com/' },
      { label: '송도 프로젝트 상세', url: 'https://jaenovahonors.com/project-songdo.html' },
    ],
    detail: {
      background: '재인건설과 뿌리를 같이하는 재노바 아너스는 첫 기업 홈페이지가 필요했습니다. 회사 소개 문구보다, 실제로 짓는 건물과 현장을 방문자가 먼저 확인할 수 있게 하는 것이 목표였습니다.',
      did: [
        '회사소개·사업영역·건설·시공·프로젝트·뉴스·문의로 이어지는 홈페이지를 한국어와 영어로 개발했습니다.',
        '송도 잭니클라우스 주거 현장의 고객 제공 사진으로 프로젝트 상세 페이지를 구성했습니다. 입지·조망·건축·생활 순서로 읽히도록 배치했습니다.',
        '시공 실적 가운데 재인지엘 메디컬프라자 소개 내용을 수정했습니다.',
        '도메인을 연결해 홈페이지를 열었습니다.',
      ],
      blocks: [
        { type: 'pair', desktop: { src: 'jaenova/home-desktop.jpg', w: 1600, h: 1000, alt: '메인 화면 (PC)' }, mobile: { src: 'jaenova/home-mobile.jpg', w: 640, h: 1385, alt: '메인 화면 (모바일)' }, caption: '메인 화면 — PC와 모바일' },
        { type: 'pair', desktop: { src: 'jaenova/songdo-top.jpg', w: 1600, h: 1000, alt: '송도 프로젝트 상세 첫 화면 (PC)' }, mobile: { src: 'jaenova/songdo-mobile.jpg', w: 640, h: 1385, alt: '송도 프로젝트 상세 첫 화면 (모바일)' }, caption: '송도 프로젝트 상세 — 첫 화면과 개요' },
        { type: 'browser', src: 'jaenova/songdo-story.jpg', w: 1600, h: 1000, alt: '현장 사진으로 구성한 주방·거실 소개', caption: '고객이 제공한 현장 사진으로 생활 공간을 소개하는 구간' },
        { type: 'browser', src: 'jaenova/songdo-gallery.jpg', w: 1600, h: 1000, alt: '분류별 현장 갤러리', caption: '건축·실내·조경·시공 현장으로 나눠 보는 갤러리' },
      ],
    },
  },
  {
    slug: 'uri-clinic',
    brief: '한 건물 안에서 용도가 다른 두 층을, 각각 어떤 공간이 될지 보여 주고 싶다.',
    featured: true,
    order: 2,
    layout: 'space',
    extraLink: { label: '직접 걸어 보는 3D 데모', hash: 'demo3d' },
    client: '우리의원',
    title: '우리의원 2층·3층 공간 시안',
    type: '공간 시각화 · 공간계획 제안',
    services: ['space'],
    summary: '한 건물 안에서 용도가 다른 2층 의원과 3층 부부 레지던스를, 층별 구조도와 방마다의 시안 이미지로 짝지어 표현한 공간계획 제안입니다. 같은 공간을 직접 걸어 보는 3D로 보여 주는 방식도 함께 소개합니다.',
    floors: [
      { floor: '3F', name: '부부 레지던스', image: { src: 'uri/3f-living.jpg', w: 1600, h: 893, alt: '3층 거실 시안' } },
      { floor: '2F', name: '우리의원', image: { src: 'uri/2f-reception.jpg', w: 1600, h: 893, alt: '2층 우리의원 접수대 시안' } },
    ],
    deliverables: ['층별 구조도', '4K 시안 이미지 19장', '2분 17초 디자인 필름', '디자인 시안 소개서'],
    // 출처: ~/Downloads/풍무구겐하임_디자인시안_소개서.pdf (2026-11, 14쪽). 방 위치 x·y = 평면도 위 % 좌표.
    floorPlans: [
      {
        id: '2f', floor: '2F', name: '우리의원',
        body: '기존 카페·식당 인테리어를 살려 의원으로 계획한 층입니다. 접수와 대기 라운지, 진료·상담실, 처치·시술 구역으로 나눴습니다.',
        plan: { src: 'uri/plan-2f.png', w: 900, h: 900, alt: '2층 우리의원 평면도' },
        rooms: [
          { name: '입구·접수', x: 45, y: 40, text: '공용 홀에서 유리 자동문 너머로 접수대와 로고 월이 바로 보이게 했습니다.', images: [{ src: 'uri/2f-entrance.jpg', w: 1600, h: 893, alt: '입구 유리문 너머의 접수대' }, { src: 'uri/2f-reception.jpg', w: 1600, h: 893, alt: '라임스톤 로고 월과 접수대' }] },
          { name: '대기 라운지', x: 24, y: 30, text: '가죽 소파와 트래버틴 테이블, 낮은 조명으로 기다리는 시간을 거실처럼 편안하게 했습니다.', images: [{ src: 'uri/2f-lounge.jpg', w: 1600, h: 893, alt: '대기 라운지 소파' }, { src: 'uri/2f-lounge-bar.jpg', w: 1600, h: 893, alt: '대기 라운지 음료 선반' }] },
          { name: '원장 진료실', x: 12, y: 66, text: '창 쪽에 책상을 두고 롤 블라인드로 빛을 조절합니다.', images: [{ src: 'uri/2f-office.jpg', w: 1600, h: 893, alt: '원장 진료실' }] },
          { name: '상담실', x: 34, y: 84, text: '테이블 하나를 사이에 두고 마주 앉는 조용한 방입니다.', images: [{ src: 'uri/2f-consult.jpg', w: 1600, h: 893, alt: '상담실' }] },
          { name: '처치·주사실', x: 74, y: 64, text: '밝은 벽과 단순한 가구로 위생과 정돈을 먼저 생각했습니다.', images: [{ src: 'uri/2f-treatment.jpg', w: 1600, h: 893, alt: '처치·주사실' }] },
          { name: '채취·시술실', x: 72, y: 90, text: '시술대와 무영등을 갖춘 방으로, 클린 구역에 묶었습니다.', images: [{ src: 'uri/2f-procedure.jpg', w: 1600, h: 893, alt: '채취·시술실' }] },
        ],
      },
      {
        id: '3f', floor: '3F', name: '부부 레지던스',
        body: '부부 두 사람을 위한 주택입니다. 현관을 지나면 거실·식당·주방이 하나로 이어지고, 안쪽에 침실·드레스룸·서재·홈짐을 두었습니다.',
        plan: { src: 'uri/plan-3f.png', w: 900, h: 900, alt: '3층 부부 레지던스 평면도' },
        rooms: [
          { name: '거실', x: 18, y: 35, text: '긴 창을 따라 낮은 소파와 라운지 체어를 두었습니다.', images: [{ src: 'uri/3f-living.jpg', w: 1600, h: 893, alt: '거실과 식당' }] },
          { name: '식당', x: 33, y: 16, text: '창가에 긴 원목 식탁을 놓고 둥근 펜던트 조명 하나로 자리를 모았습니다.', images: [{ src: 'uri/3f-dining.jpg', w: 1600, h: 893, alt: '식당' }] },
          { name: '주방', x: 50, y: 30, text: '이음매 없는 석재 상판의 아일랜드와 손잡이 없는 수납장으로 정돈했습니다.', images: [{ src: 'uri/3f-kitchen.jpg', w: 1600, h: 893, alt: '주방' }] },
          { name: '침실', x: 18, y: 68, text: '침대 양옆에 협탁과 조명을 두고, 창가에 책 읽을 자리를 따로 만들었습니다.', images: [{ src: 'uri/3f-bedroom.jpg', w: 1600, h: 893, alt: '침실' }, { src: 'uri/3f-reading.jpg', w: 1600, h: 893, alt: '침실 창가 독서 자리' }] },
          { name: '드레스룸', x: 44, y: 66, text: '벽을 따라 이어지는 원목 붙박이장과 가운데 아일랜드로 옷과 소품을 한곳에 모았습니다.', images: [{ src: 'uri/3f-dressing.jpg', w: 1600, h: 893, alt: '드레스룸' }] },
          { name: '안방 욕실', x: 44, y: 88, text: '세면볼 두 개와 넓은 거울, 따뜻한 톤의 타일로 마감했습니다.', images: [{ src: 'uri/3f-bath.jpg', w: 1600, h: 893, alt: '안방 욕실' }] },
          { name: '서재', x: 18, y: 90, text: '창 옆에 책상과 가죽 의자를 둔, 일과 생각을 위한 작은 방입니다.', images: [{ src: 'uri/3f-study.jpg', w: 1600, h: 893, alt: '서재' }] },
          { name: '홈짐', x: 81, y: 72, text: '러닝머신과 덤벨을 둔 운동 공간입니다.', images: [{ src: 'uri/3f-gym.jpg', w: 1600, h: 893, alt: '홈짐' }] },
        ],
      },
    ],
    detail: {
      background: '풍무 구겐하임 2층과 3층을 위한 인테리어 시안입니다. 한 건물 안에서 2층은 우리의원, 3층은 부부 두 사람의 주택으로 성격이 전혀 다른 두 공간을 계획해야 했습니다.',
      did: [
        '2층은 의원, 3층은 주택으로 층마다 평면 구성을 정리하고 층별 구조도를 만들었습니다.',
        '방마다 시안 이미지를 만들어, 평면의 어느 공간을 보고 있는지 짝지어 정리했습니다.',
        '두 층이 같은 재료와 색으로 이어지도록 마감과 톤을 맞췄습니다.',
        '2분 17초 디자인 필름과 4K 이미지, 디자인 시안 소개서로 전달했습니다.',
      ],
      blocks: [
        { type: 'floorplans' },
        {
          type: 'demo3d',
          kicker: '이렇게도 보여 드립니다',
          title: '평면과 이미지를 넘어, 직접 걸어 보는 3D로',
          body: '공간 시안은 이미지와 구조도 외에, 방문자가 PC와 휴대폰에서 집 안을 직접 걸으며 마감재를 바꿔 보는 3D로도 만들 수 있습니다. 1인칭 걷기 · 지붕을 걷어 낸 3D 전체 · 2D 평면 세 가지 보기를 오가고, 바닥·벽을 누르면 마감과 예상 공사비가 바로 바뀝니다.',
          disclaimer: '아래 화면은 도피아가 자체 제작한 3D 공간 데모입니다. 우리의원이 아닌, 공개 기사의 규모만 참고해 새로 그린 가상의 주택입니다.',
          video: { src: 'atelier/tour-video.mp4', poster: 'atelier/tour-video-poster.jpg', w: 1280, h: 630, caption: '실제 데모 화면 녹화 — 거실을 걷다가 3D 전체 보기로 전환' },
          pair: { desktop: { src: 'atelier/tour-walk.jpg', w: 1600, h: 1000, alt: 'PC에서 1인칭으로 둘러보는 화면' }, mobile: { src: 'atelier/tour-mobile.jpg', w: 640, h: 1385, alt: '휴대폰에서 둘러보는 화면' }, caption: '같은 집을 PC와 휴대폰에서 둘러보는 화면' },
          urls: [
            { label: '3D 공간 직접 둘러보기', url: 'https://dev.doppia.ai/house3d/tour.html?h=cheongdam-duplex', note: '개발 서버 미리보기' },
          ],
        },
        { type: 'note', text: '디자인과 배치를 검토하기 위한 시안입니다. 층고 등 일부 치수는 현장 확인이 필요한 가정이며, 시공 도면이 아닙니다.' },
      ],
    },
  },
  {
    slug: 'mimi-pharm',
    brief: '동대문 미미라인 4층에 새로 연 약국을, 외국인 관광객과 온라인 고객에게 알리고 싶다. 오픈 파티를 연 그날도 영상으로 남기고 싶다.',
    featured: true,
    order: 3,
    layout: 'reels',
    client: '미미팜 (MIMI K-beauty Care Pharmacy)',
    title: '오픈 파티 영상 시리즈 · SNS 마케팅 기획',
    type: '영상 제작 · SNS 기획',
    services: ['media', 'plan'],
    summary: '동대문 미미라인 4층에 문을 연 K-뷰티케어 약국의 오픈 90일 SNS 기획서 4권을 쓰고, 10월 24일 DJ 오픈 파티 촬영분으로 세로 영상 시리즈와 영어·일본어·중국어판을 만들었습니다.',
    // 홈에는 앞 4편, 상세에는 전부. JP = 실제 전달한 일본어판(카카오톡 전달본, 2026-12-01 수령)
    reels: [
      { src: 'mimi/recap.mp4', poster: 'mimi/recap-poster.jpg', w: 720, h: 1280, label: '오픈 파티 리캡 · 영어 · 32초', alt: '오픈 파티 리캡 영상 (영어)' },
      { src: 'mimi/photodump-jp.mp4', poster: 'mimi/photodump-jp-poster.jpg', w: 720, h: 1280, label: '포토덤프 · 일본어 · 22초', alt: '폴라로이드 포토덤프 영상 (일본어)' },
      { src: 'mimi/live-dj-jp.mp4', poster: 'mimi/live-dj-jp-poster.jpg', w: 720, h: 1280, label: '약국 안 라이브 DJ · 일본어 · 15초', alt: '라이브 DJ 영상 (일본어)' },
      { src: 'mimi/next-4f-jp.mp4', poster: 'mimi/next-4f-jp-poster.jpg', w: 720, h: 1280, label: '4층 가는 길 · 일본어 · 16초', alt: '4층 안내 영상 (일본어)' },
      { src: 'mimi/roulette.mp4', poster: 'mimi/roulette-poster.jpg', w: 720, h: 1280, label: '입구 무료 룰렛 · 영어 · 14초', alt: '무료 룰렛 영상 (영어)' },
    ],
    docs: [
      { src: 'mimi/doc-01.jpg', w: 960, h: 720, alt: 'SNS 마케팅 처방전 표지', title: '처방전 · 전략편', note: '오픈 90일 SNS 전략과 초기 콘텐츠 12편' },
      { src: 'mimi/doc-02.jpg', w: 960, h: 720, alt: 'SNS 조제실 표지', title: '조제실 · 운영편', note: '주 5편 운영 체계와 4주 캘린더 20편' },
      { src: 'mimi/doc-03.jpg', w: 960, h: 720, alt: '콘텐츠 제형표 표지', title: '제형표 · 제작편', note: '릴스 · 캐러셀 · 샤오홍슈 제작 사양' },
      { src: 'mimi/doc-04.jpg', w: 960, h: 720, alt: '바이럴 약전 표지', title: '약전 · 바이럴편', note: '바이럴 전술 19종을 쓸지 말지 판정' },
    ],
    // 언론 보도 — 미미팜 단톡방(2026-10-02·11-05)에 공유된 링크. 본문 확인함. V3 상세에만 노출
    press: [
      { outlet: 'Asia Journal', date: '2026-10-02', lang: '영어', url: 'http://www.usasiajournal.com/5849193/',
        title: 'Among foreign tourists, Korea’s ‘large pharmacies’ are rapidly emerging as must-visit shopping destinations alongside stores like Olive Young.',
        summary: '외국인 관광객 사이에서 뜨는 대형 약국 쇼핑을 다루며, 지하철 접근성이 좋은 동대문 미미라인 4층의 미미팜을 소개했습니다.' },
      { outlet: 'Asia Journal', date: '2026-11-04', lang: '영어', url: 'http://www.usasiajournal.com/5881596/',
        title: 'Korea’s New Shopping Paradigm',
        summary: 'K-약국 쇼핑 트렌드 속에서, 다양한 이벤트와 아침부터 새벽까지 이어지는 영업시간으로 동대문 미미팜을 다른 지역 약국과 비교했습니다.' },
    ],
    detail: {
      background: '동대문 미미라인 4층에 새로 문을 연 K-뷰티케어 약국은 외국인 관광객과 국내 온라인 고객에게 약국을 알려야 했습니다. 약국이라 광고 표현에 제약이 있었고, 10월 24일에는 약국 안에서 DJ 오픈 파티를 열었습니다.',
      did: [
        '오픈 90일 SNS 기획을 약국 콘셉트에 맞춰 처방전·조제실·제형표·약전 4권으로 정리했습니다. 약사법·화장품법의 광고 경계 안에서 움직이도록 했습니다.',
        '파티 촬영분 116개를 한 기준으로 등급을 매기고, 가격·효능 표현·알아볼 수 있는 손님 얼굴이 나온 구간은 자동으로 걸러 냈습니다.',
        '그날 한 일을 편으로 나눠 리캡, 라이브 DJ, 무료 룰렛, 카운터 게임, 4층 안내 등 세로 영상 시리즈로 만들었습니다.',
        '외국인 관광객을 위해 영어·일본어·중국어판을 함께 만들었고, 일본어판 홍보 영상을 전달했습니다.',
      ],
      blocks: [
        { type: 'reels' },
        { type: 'docs' },
        { type: 'press', themes: ['doppia'] },
        { type: 'note', text: '영상은 행사 당일 촬영분을 편집한 것입니다. 가격과 효능 표현은 넣지 않았습니다.' },
      ],
    },
  },
  {
    slug: 'inu-album',
    brief: '다음 졸업생에게 건넬 앨범과 사진을, 완성본처럼 미리 보고 싶다.',
    featured: true,
    order: 4,
    layout: 'album',
    client: '인천대 동문회',
    title: '졸업앨범 서비스 제안',
    type: '디지털 앨범 프로토타입',
    services: ['plan'],
    summary: '동문회가 다음 졸업생에게 건넬 졸업앨범을, 휴대폰에서 넘겨 볼 수 있는 디지털 앨범 프로토타입으로 만들어 제안했습니다.',
    phones: [
      { src: 'inu/album-top.jpg', w: 640, h: 1385, alt: '앨범 표지', label: '표지' },
      { src: 'inu/album-letter.jpg', w: 640, h: 1385, alt: '동문회 축하 편지와 4년 숫자', label: '축하 편지' },
      { src: 'inu/album-timeline.jpg', w: 640, h: 1385, alt: '학년별 사진 타임라인', label: '학년별 타임라인' },
      { src: 'inu/album-gallery.jpg', w: 640, h: 1385, alt: '졸업 이후의 장', label: '다음 장' },
    ],
    // 개발 서버 주소라 공개 여부 확인 전까지 비워 둡니다 (https://dev.doppia.ai/inu/album/)
    links: { demo: null },
    urls: [
      { label: '디지털 졸업앨범 열어 보기', url: 'https://dev.doppia.ai/inu/album/', note: '개발 서버 미리보기 · 휴대폰에서 보기 좋음' },
    ],
    detail: {
      background: '동문회와 함께 졸업생과 동문을 위한 서비스를 검토했습니다. 전달한 기획안 가운데 관계자가 구체적으로 관심을 보인 것은 다음 졸업생을 위한 앨범과 사진이었습니다.',
      did: [
        '동문회 서비스 기획안을 정리하고, 그중 졸업앨범을 실제로 넘겨 볼 수 있는 디지털 앨범 예시로 만들었습니다.',
        '봉투를 열면 시작되는 표지, 동문회의 축하 편지, 학년별 사진 타임라인, 졸업 이후의 장으로 구성했습니다.',
        '완성본을 떠올릴 수 있도록 표지와 내지 구성을 보완하는 방향을 함께 논의했습니다.',
      ],
      blocks: [
        { type: 'phones' },
        { type: 'note', text: '앨범 속 인물과 사진은 예시를 위해 AI로 만든 가상 인물입니다.' },
      ],
    },
  },
  {
    slug: 'cheongna',
    featured: false,
    client: '청라상인연합회',
    title: '연합회 영상 제작',
    type: '영상 제작',
    services: ['media'],
    summary: '청라상인연합회 관련 영상을 제작해 2026년 9월에 전달했습니다.',
    detail: null,
  },
  {
    slug: 'crystal-ocean',
    featured: false,
    client: '크리스탈오션어린이집',
    title: '숲 현장체험 촬영 기획',
    type: '촬영 기획',
    services: ['media'],
    summary: '네 개 반이 여러 장소를 오가는 숲 현장체험을 1분 영상으로 담기 위해 촬영기획서와 반별 준비 자료, 현장 동선을 정리했습니다. 예정된 촬영은 비로 취소되었습니다.',
    detail: null,
  },
  {
    slug: 'coffee-studio',
    featured: false,
    client: 'Doppia Coffee Studio',
    title: '자체 매장 브랜드 기획',
    type: '브랜드·공간 기획 (자체 프로젝트)',
    services: ['plan'],
    summary: '도피아가 직접 준비하는 매장으로, 인테리어 무드보드와 간판 디자인 3종, 촬영 스튜디오·카운터·휴게 공간 배치를 검토했습니다.',
    detail: null,
  },
  {
    slug: 'adam-company',
    featured: false,
    client: '아담컴퍼니',
    title: '언더웨어 제품 유통 협업',
    type: '제품 유통 협업',
    services: [],
    summary: '국내에서 판매해 온 언더웨어 제품을 해외 바이어에게 소개하기 위해, 컬러별 샘플 발송을 함께 진행했습니다.',
    detail: null,
  },
];
