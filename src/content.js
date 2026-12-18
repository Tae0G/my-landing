export const siteContent = {
  brand: 'B:Scene',
  header: [
    { label: '참여 대상', href: '#audience' },
    { label: '주요 기능', href: '#features' },
    { label: '이용 흐름', href: '#flow' },
    { label: '자주 묻는 질문', href: '#faq' },
  ],
  hero: {
    eyebrow: 'INDIE MUSIC CONNECTED',
    title: 'Be the Scene!\n당신이 무대가 되는 순간',
    description:
      '밴드는 세션을 모집하고 공연 소식을 알리고,\n팬은 관심 장르와 지역에 맞는 공연을 찾아보세요.',
    cta: '대기자 등록하기',
  },
  audience: {
    title: '인디 음악을 만드는 사람과\n즐기는 사람을 잇습니다.',
    cards: [
      {
        label: '인디 밴드',
        title: '함께할 세션을 찾고, 공연 소식을 알리세요.',
        description:
          '밴드 프로필과 공연 소식으로 활동을 소개하고,\n함께할 세션을 찾아보세요.',
        accent: '01',
        image: 'audience-band.jpg',
        imageAlt: '따뜻한 조명 아래 소규모 무대에서 연주하는 인디 밴드',
      },
      {
        label: '인디 음악 팬',
        title: '내 취향의 무대를\n발견하세요.',
        description:
          '관심 장르와 지역을 바탕으로 공연을 발견하고,\n좋아하는 밴드의 소식과 라이브를 만나보세요.',
        accent: '02',
        image: 'audience-fan.jpg',
        imageAlt: '핑크빛 조명 아래 공연을 즐기는 관객들',
      },
    ],
  },
  features: {
    title: '인디 음악 씬을 더 쉽게\n발견하고 연결하도록.',
    cards: [
      {
        label: '세션 모집',
        title: '함께할 연주자를 찾아보세요.',
        description:
          '장르, 지역, 모집 파트와 일정 등 조건을 등록하고, 연주자를 모집할 수 있습니다.',
        image: 'feature-session.png',
        imageAlt: '세션 모집 글과 연주자 찾기를 보여주는 B:Scene 앱 화면',
      },
      {
        label: '밴드와 공연 발견',
        title: '새로운 무대를 찾아보세요.',
        description:
          '밴드의 활동과 공연 정보를 살펴보고, 관심 장르와 지역에 맞는 공연을 발견합니다.',
        image: 'feature-concert.png',
        imageAlt: '인디 밴드 공연 포스터와 예매 정보를 보여주는 B:Scene 앱 화면',
      },
      {
        label: '밴드와 소통',
        title: '밴드의 이야기를 가까이 들어보세요.',
        description:
          '오디오 라이브와 실시간 채팅으로 밴드의 연주와 이야기를, 가까이 만나고 소통할 수 있습니다.',
        image: 'feature-live.png',
        imageAlt: '오디오 라이브와 실시간 채팅을 보여주는 B:Scene 앱 화면',
      },
    ],
  },
  flow: {
    title: '모집에서 공연과 소통까지,\n자연스럽게 이어집니다.',
    steps: [
      {
        title: '밴드가 알립니다',
        description: '세션 모집 글과\n밴드 프로필을 등록합니다.',
      },
      {
        title: '연주자와 팬이 발견합니다',
        description: '연주자는 모집에 지원하고,\n팬은 공연과 밴드를 찾아봅니다.',
      },
      {
        title: '함께 소통합니다',
        description: '밴드와 팬이 오디오 라이브와\n채팅으로 만납니다.',
      },
    ],
  },
  faq: {
    title: '자주 묻는 질문',
    items: [
      {
        question: 'B:Scene은 어떤 서비스인가요?',
        answer:
          '세션을 찾는 밴드와 연주자, 그리고 취향에 맞는 공연을 찾는 팬을 한곳에서 연결하는 인디 음악 플랫폼입니다.',
      },
      {
        question: '밴드와 팬 모두 이용할 수 있나요?',
        answer:
          '네, 밴드는 세션 모집과 공연 소식을 등록할 수 있고, 팬은 관심 장르와 지역에 맞는 밴드와 공연을 발견할 수 있습니다.',
      },
      {
        question: '언제 정식으로 이용할 수 있나요?',
        answer:
          '정식 오픈 일정은 사전 등록자에게 가장 먼저 이메일로 안내됩니다.',
      },
    ],
  },
  waitlist: {
    title: 'B:Scene 소식을\n가장 먼저 받아보세요.',
    description:
      '밴드인지 팬인지 알려주시고 이메일을 남겨주세요.\n사전 오픈 소식을 보내드립니다.',
    emailLabel: '이메일 주소',
    emailPlaceholder: 'example@email.com',
    button: '등록하기',
    error: '올바른 이메일 주소를 입력해주세요.',
    done: '대기자 등록이 완료되었습니다.',
    countPrefix: '이 브라우저에서 등록된 대기자:',
    countSuffix: '명',
  },
  footer: 'B:Scene — 인디 음악 씬을 잇다.',
}
