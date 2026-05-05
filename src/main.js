import './style.css'

const cinemas = [
  {
    id: 1,
    name: '아트나인',
    region: '서울',
    address: '서울 동작구 동작대로 89 골든시네마타워 12층',
    hours: '상영시간표 기준 운영',
    bookingText: '사이트 바로가기',
    bookingUrl:
      'https://www.dtryx.com/cinema/main.do?cgid=FE8EF4D2-F22D-4802-A39A-D58F23A29C1E&BrandCd=etc&CinemaCd=000162',
    instagram: '@artninecinema',
    instagramUrl: 'https://www.instagram.com/artninecinema/',
    cardColor: '#fffffe',
  },
  {
    id: 2,
    name: '무비랜드',
    region: '서울',
    address: '서울 성동구 연무장길 5-5',
    hours: '목·금·토·일 13:30-21:00',
    bookingText: '사이트 바로가기',
    bookingUrl:
      'https://movieland.co/category/now-showing/24/?srsltid=AfmBOopUlKOgzrA6jcoaMe7YQg4lTpFLxkdjcRRE0hg5zT2HcRQcGdjR',
    instagram: '@movieland.archive',
    instagramUrl: 'https://www.instagram.com/movieland.archive/',
    cardColor: '#fffffe',
  },
  {
    id: 3,
    name: '필름포럼',
    region: '서울',
    address: '서울 서대문구 성산로 527 A동 지하1층',
    hours: '영화관 09:30-22:00 / 카페 09:30-21:00',
    bookingText: '사이트 바로가기',
    bookingUrl: 'http://www.filmforum.kr/',
    instagram: '@filmforum_cinema',
    instagramUrl: 'https://www.instagram.com/filmforum_cinema/',
    cardColor: '#fffffe',
  },
  {
    id: 4,
    name: '헤이리시네마',
    region: '경기',
    address: '경기도 파주시 탄현면 헤이리마을길 93-119, 지상3층',
    hours: '상영시간표 기준 운영',
    bookingText: '사이트 바로가기',
    bookingUrl:
      'https://www.dtryx.com/cinema/main.do?cgid=FE8EF4D2-F22D-4802-A39A-D58F23A29C1E&BrandCd=indieart&CinemaCd=000071',
    instagram: '@heyri_cinema',
    instagramUrl: 'https://www.instagram.com/heyri_cinema/',
    cardColor: '#fffffe',
  },
  {
    id: 5,
    name: '강릉독립예술극장 신영',
    region: '강원',
    address: '강원 강릉시 경강로 2100 신영2빌딩 4층',
    hours: '10:00-22:00. 휴관일 별도 확인 필요',
    bookingText: '사이트 바로가기',
    bookingUrl: 'https://www.gncine.kr/',
    instagram: '@indiesy',
    instagramUrl: 'https://www.instagram.com/indiesy/',
    cardColor: '#fffffe',
  },
  {
    id: 6,
    name: '인디플러스천안',
    region: '충남',
    address: '충남 천안시 동남구 중앙로 111',
    hours:
      '수-토 12:00-18:00, 격주 금·토 야간상영 시 12:00-22:00. 매주 일·월·화 및 법정공휴일 휴관. 현재 임시휴관 공지 있음',
    bookingText: '사이트 바로가기',
    bookingUrl:
      'https://www.dtryx.com/cinema/main.do?cgid=FE8EF4D2-F22D-4802-A39A-D58F23A29C1E&BrandCd=indieart&CinemaCd=000068',
    instagram: '@cheonan_mediacenter',
    instagramUrl: 'https://www.instagram.com/cheonan_mediacenter/',
    cardColor: '#fffffe',
  },
  {
    id: 7,
    name: '대구 오오극장',
    region: '대구',
    address: '대구 중구 국채보상로 537',
    hours: '상영시간표 기준 운영',
    bookingText: '사이트 바로가기',
    bookingUrl: 'http://55cine.com/',
    instagram: '@55cine',
    instagramUrl: 'https://www.instagram.com/55cine/',
    cardColor: '#fffffe',
  },
  {
    id: 8,
    name: '안동 중앙시네마',
    region: '경북',
    address: '경북 안동시 문화광장길 45, 3층',
    hours: '상영시간표 기준 운영',
    bookingText: '웹사이트 점검중',
    bookingUrl: '',
    instagram: '@joongangcinema',
    instagramUrl: 'https://www.instagram.com/joongangcinema/',
    cardColor: '#fffffe',
  },
  {
    id: 9,
    name: '무사이 독립영화관',
    region: '부산',
    address: '부산 북구 산성로12번길 21 우신아파트 상가 B1층',
    hours: '화-토 10:30-22:00, 매주 일·월 휴무',
    bookingText: '사이트 바로가기',
    bookingUrl:
      'https://mousai.co.kr/category/%EB%8F%85%EB%A6%BD%EC%98%81%ED%99%94%EA%B4%80/61/',
    instagram: '@mousai.official',
    instagramUrl: 'https://www.instagram.com/mousai.official/',
    cardColor: '#fffffe',
  },
  {
    id: 10,
    name: '광주독립영화관',
    region: '광주',
    address: '광주 동구 제봉로 96 광주영상복합문화관 6층',
    hours: '상영시간표 기준 운영',
    bookingText: '사이트 바로가기',
    bookingUrl: 'http://gift4u.or.kr/',
    instagram: '@gjcinema',
    instagramUrl: 'https://www.instagram.com/gjcinema/',
    cardColor: '#fffffe',
  },
]

const regionOrder = ['서울', '경기', '강원', '충남', '대구', '경북', '부산', '광주']

const cinemasByRegion = regionOrder.map((region) => ({
  region,
  cinemas: cinemas.filter((cinema) => cinema.region === region),
}))

const escapeHtml = (value) =>
  value.replace(/[&<>"']/g, (char) => {
    const entities = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    }

    return entities[char]
  })

const renderMetaRow = (label, value) => `
  <div class="meta-row">
    <dt>${label}</dt>
    <dd>${escapeHtml(value)}</dd>
  </div>
`

const renderBookingRow = ({ bookingText, bookingUrl }) => {
  const label = escapeHtml(bookingText)

  return `
    <div class="meta-row">
      <dt>예매</dt>
      <dd>
        ${bookingUrl
      ? `<a class="text-link" href="${escapeHtml(bookingUrl)}" target="_blank" rel="noreferrer">${label}</a>`
      : label
    }
      </dd>
    </div>
  `
}

const renderInstagramRow = ({ instagram, instagramUrl }) => {
  const label = escapeHtml(instagram)

  return `
    <div class="meta-row">
      <dt>인스타그램</dt>
      <dd>
        ${instagramUrl
      ? `<a class="text-link" href="${escapeHtml(instagramUrl)}" target="_blank" rel="noreferrer">${label}</a>`
      : label
    }
      </dd>
    </div>
  `
}

const renderCinemaCard = (cinema) => `
  <article class="cinema-card" style="--card-bg: ${cinema.cardColor}">
    <div class="card-body">
      <div class="card-heading">
        <h3>${escapeHtml(cinema.name)}</h3>
      </div>
      <dl>
        ${renderMetaRow('주소', cinema.address)}
        ${renderMetaRow('운영', cinema.hours)}
        ${renderBookingRow(cinema)}
        ${renderInstagramRow(cinema)}
      </dl>
    </div>
  </article>
`

const renderRegion = ({ region, cinemas: regionCinemas }) => `
  <section class="region-section" id="region-${region}">
    <div class="section-title">
      <h2>${region}</h2>
    </div>
    <div class="cinema-list">
      ${regionCinemas.map(renderCinemaCard).join('')}
    </div>
  </section>
`

document.querySelector('#app').innerHTML = `
  <main class="archive">
    <header class="site-header">
      <h1>전국 독립영화관 10선</h1>
    </header>

    <nav class="region-tabs" aria-label="지역별 영화관 바로가기">
      ${cinemasByRegion
    .map(
      ({ region }) => `<a href="#region-${region}">${region}</a>`,
    )
    .join('')}
    </nav>

    ${cinemasByRegion.map(renderRegion).join('')}
  </main>
`
