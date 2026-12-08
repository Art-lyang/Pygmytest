import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { careBlockTranslations, careTextTranslations } from './care-translations.mjs';

const root = path.resolve(import.meta.dirname, '..');
const assetVersion = '20260921-1';
const sourceHtml = await readFile(path.join(root, 'index.html'), 'utf8');
const sourceScript = await readFile(path.join(root, 'script.js'), 'utf8');
const labHtml = await readFile(path.join(root, 'lab', 'index.html'), 'utf8');
const keeperHtml = await readFile(path.join(root, 'keeper', 'index.html'), 'utf8');
const keeperScripts = await Promise.all([
  'app.js', 'types.js', 'questions-a.js', 'questions-b.js', 'questions-c.js',
  'questions-d.js', 'questions-e.js', 'questions-f.js'
].map(file => readFile(path.join(root, 'keeper', file), 'utf8')));

const careLeadSource = '피그미다람쥐(아프리카난쟁이겨울잠쥐, <i>Graphiurus murinus</i>)는 <b>온도와 먹이만 잘 맞춰주면</b> 초보자도 충분히 키울 수 있어요. 사육 환경에서 평균 <b>6년</b> 정도 함께합니다.';
const keeperHeadingSource = '나는 어떤<br><em>피그미 집사</em>일까?';
const labHeroSource = '나와 피그미를<br><em>조금 더 알아보는 곳</em>';
const labMorphHeadingSource = '나는 어떤<br>피그미 모프일까?';
const labKeeperHeadingSource = '나는 어떤<br>피그미 집사일까?';
const labHeroLeadSource = '가볍게 즐기는 성향 테스트부터 실제 사육에 도움이 되는 준비도 점검까지.<br class="desktop-only"> 하나씩 새로운 피그미 테스트를 공개합니다.';

const locales = {
  en: {
    google: 'en', htmlLang: 'en', path: '/en/', label: 'English',
    title: 'African Pygmy Dormouse Morph Test (Micro Squirrel)',
    description: 'Discover your African Pygmy Dormouse morph in 10 questions. Also known as the Woodland Dormouse, African Dwarf Dormouse, or Micro Squirrel.',
    keywords: 'African Pygmy Dormouse, Woodland Dormouse, African Dwarf Dormouse, Micro Squirrel, Graphiurus murinus, dormouse morph, pygmy dormouse care',
    schemaName: 'African Pygmy Dormouse Morph Test',
    schemaDescription: 'A 10-question morph quiz and care guide for the African Pygmy Dormouse, also known as the Woodland Dormouse or Micro Squirrel.',
    pages: {
      lab: { title: 'African Pygmy Dormouse Test Lab', description: 'Explore morph, keeper-type, compatibility, personality and care-readiness quizzes for African pygmy dormice.' },
      keeper: { title: 'What Kind of African Pygmy Dormouse Keeper Are You?', description: 'Discover your African pygmy dormouse care style through 12 practical questions and six keeper types.' }
    },
    overrides: {
      '한국어': '한국어',
      '내가 피그미다람쥐라면': 'If I were an African pygmy dormouse,',
      '어떤 모프': 'which morph',
      '일까?': ' would I be?',
      '랜덤 10문항으로 알아보는 나의 모프': 'Discover your morph in 10 random questions',
      '다시 해도 매번 다른 질문이 나와요!': 'Every retake brings a different set of questions!',
      '명이 테스트했어요': ' people have taken the test',
      '✨ 10가지 결과 모프': '✨ 10 possible morph results',
      '테스트 시작하기': 'Start the test',
      '🐿 Pygmy Squirrel Morph Test': '🐿 African Pygmy Dormouse (Micro Squirrel)',
      '피그미 테스트랩': 'African Pygmy Dormouse Test Lab',
      '나는 어떤 피그미 집사일까?': 'What Kind of African Pygmy Dormouse Keeper Are You?',
      '피그미 집사 유형 테스트': 'African Pygmy Dormouse Keeper Type Test',
      '관찰형 연구자 집사': 'Observant Researcher',
      '환경설계형 집사': 'Habitat Designer',
      '다정한 교감형 집사': 'Gentle Companion',
      '기록형 데이터 집사': 'Care Recorder',
      '자연주의형 집사': 'Naturalistic Keeper',
      '든든한 계획형 집사': 'Reliable Care Planner',
      '피그미를 대하는 나만의 방식': 'My Own Way of Caring for Pygmy Dormice',
      '가볍게 즐기는 성향 테스트부터 실제 사육에 도움이 되는 준비도 점검까지. 하나씩 새로운 피그미 테스트를 공개합니다.': 'From lighthearted personality quizzes to practical care-readiness checks, discover a growing collection of African pygmy dormouse tests.',
      '공개된 테스트': 'Available Tests', '준비 중인 테스트': 'Coming Soon',
      '테스트 둘러보기': 'Explore the Tests', '나를 알아보기': 'Learn About Yourself',
      '피그미가 평소와 다르게 행동할 때 무엇부터 확인하나요? 12개의 생활형 질문으로 나의 관찰·환경·교감·기록 성향을 알아봅니다.': 'When an African pygmy dormouse behaves differently, what do you check first? Explore your observation, habitat, bonding, and record-keeping style through 12 practical questions.',
      '개 질문': ' questions', '가지 결과': ' results',
      '관찰형': 'Observant', '환경형': 'Habitat', '교감형': 'Companion',
      '기록형': 'Recorder', '자율형': 'Naturalist', '계획형': 'Planner',
      '다른 피그미 테스트 둘러보기': 'Explore other African pygmy dormouse tests',
      '다른 피그미 테스트도 해볼까요?': 'Try another African pygmy dormouse test',
      '모프 · 집사 유형 · 궁합 · 준비도 테스트를 한곳에서 확인하세요': 'Explore morph, keeper type, compatibility, and care-readiness tests in one place.'
    },
    blockOverrides: {
      [careLeadSource]: 'The African pygmy dormouse (<i>Graphiurus murinus</i>) is manageable even for first-time keepers when <b>temperature and diet are set correctly</b>. In captivity, its average lifespan is about <b>6 years</b>.',
      [keeperHeadingSource]: 'What Kind of<br><em>African Pygmy Dormouse Keeper</em> Are You?',
      [labHeroSource]: 'A Place to Learn More About<br><em>You and African Pygmy Dormice</em>',
      [labHeroLeadSource]: 'From lighthearted personality quizzes to practical care-readiness checks.<br class="desktop-only"> Explore a growing collection of African pygmy dormouse tests.',
      [labMorphHeadingSource]: 'Which African Pygmy Dormouse<br>Morph Are You?',
      [labKeeperHeadingSource]: 'What Kind of African Pygmy Dormouse<br>Keeper Are You?'
    }
  },
  ja: {
    google: 'ja', htmlLang: 'ja', path: '/ja/', label: '日本語',
    title: 'アフリカヤマネ（African Pygmy Dormouse）モルフ診断',
    description: 'アフリカヤマネ（African Pygmy Dormouse／Graphiurus murinus）のモルフを10問で診断。飼育の基本も確認できます。',
    keywords: 'アフリカヤマネ, African Pygmy Dormouse, Graphiurus murinus, モルフ, アフリカヤマネ 飼育, アフリカヤマネ 種類',
    schemaName: 'アフリカヤマネのモルフ診断',
    schemaDescription: 'アフリカヤマネ（African Pygmy Dormouse）のモルフを見つける10問の診断と飼育ガイドです。',
    pages: {
      lab: { title: 'アフリカヤマネ テストラボ', description: 'モルフ診断、飼育者タイプ、相性、性格、飼育準備度のテストをまとめて楽しめます。' },
      keeper: { title: 'あなたはどんなアフリカヤマネ飼育者？', description: '12の実践的な質問から、6タイプのアフリカヤマネ飼育スタイルを診断します。' }
    },
    overrides: {
      '한국어': '韓国語',
      '🐿 Pygmy Squirrel Morph Test': '🐿 アフリカヤマネ（African Pygmy Dormouse）',
      '피그미 테스트랩': 'アフリカヤマネ テストラボ',
      '나는 어떤 피그미 집사일까?': 'あなたはどんなアフリカヤマネ飼育者？',
      '피그미 집사 유형 테스트': 'アフリカヤマネ飼育者タイプ診断',
      '관찰형 연구자 집사': '観察型リサーチャー',
      '환경설계형 집사': '環境設計タイプ',
      '다정한 교감형 집사': 'ふれあい重視タイプ',
      '기록형 데이터 집사': '記録管理タイプ',
      '자연주의형 집사': 'ナチュラル飼育タイプ',
      '든든한 계획형 집사': 'しっかり計画タイプ',
      '피그미가 평소와 다르게 행동할 때 무엇부터 확인하나요? 12개의 생활형 질문으로 나의 관찰·환경·교감·기록 성향을 알아봅니다.': 'アフリカヤマネがいつもと違う行動をしたとき、最初に何を確認しますか？12の実践的な質問から、観察・環境・ふれあい・記録の傾向を確認します。',
      '관찰형': '観察', '환경형': '環境', '교감형': 'ふれあい',
      '기록형': '記録', '자율형': '自然', '계획형': '計画',
      '다른 피그미 테스트 둘러보기': 'ほかのアフリカヤマネテストを見る',
      '다른 피그미 테스트도 해볼까요?': 'ほかのアフリカヤマネテストも試しますか？',
      '모프 · 집사 유형 · 궁합 · 준비도 테스트를 한곳에서 확인하세요': 'モルフ・飼育者タイプ・相性・飼育準備度のテストをまとめて確認できます。'
    },
    blockOverrides: {
      [careLeadSource]: 'アフリカヤマネ（<i>Graphiurus murinus</i>）は、<b>温度と食事を適切に管理すれば</b>、初心者でも飼育できます。飼育下での平均寿命は約<b>6年</b>です。',
      [keeperHeadingSource]: 'あなたはどんな<br><em>アフリカヤマネ飼育者</em>？',
      [labHeroSource]: '自分とアフリカヤマネを<br><em>もっと知る場所</em>',
      [labHeroLeadSource]: '気軽に楽しめるタイプ診断から、実際の飼育に役立つ準備度チェックまで。<br class="desktop-only"> アフリカヤマネの新しいテストを順次公開します。',
      [labMorphHeadingSource]: 'あなたはどの<br>アフリカヤマネモルフ？',
      [labKeeperHeadingSource]: 'あなたはどんな<br>アフリカヤマネ飼育者？'
    }
  },
  'zh-cn': {
    google: 'zh-CN', htmlLang: 'zh-CN', path: '/zh-cn/', label: '简体中文',
    title: '非洲睡鼠（非洲侏儒睡鼠）花色测试',
    description: '通过10道题测试非洲睡鼠（非洲侏儒睡鼠／非洲林睡鼠，Graphiurus murinus）的花色，并查看实用饲养要点。',
    keywords: '非洲睡鼠, 非洲侏儒睡鼠, 非洲林睡鼠, Graphiurus murinus, 睡鼠花色, 非洲睡鼠饲养, 非洲睡鼠种类',
    schemaName: '非洲睡鼠花色测试',
    schemaDescription: '非洲睡鼠（非洲侏儒睡鼠、非洲林睡鼠）的10道花色测试与实用饲养指南。',
    pages: {
      lab: { title: '非洲侏儒睡鼠测试实验室', description: '集中体验花色、饲养者类型、性格、契合度和饲养准备度测试。' },
      keeper: { title: '你是哪种非洲侏儒睡鼠饲养者？', description: '通过12道生活化问题，了解你在6种非洲侏儒睡鼠照护类型中的倾向。' }
    },
    overrides: {
      '한국어': '韩语',
      '내가 피그미다람쥐라면': '如果我是非洲侏儒睡鼠，',
      '어떤 모프': '会是哪种花色',
      '일까?': '呢？',
      '랜덤 10문항으로 알아보는 나의 모프': '用10道随机题找到你的专属花色',
      '다시 해도 매번 다른 질문이 나와요!': '每次重测都会遇到不同的问题！',
      '명이 테스트했어요': ' 人已完成测试',
      '✨ 10가지 결과 모프': '✨ 10种花色结果',
      '테스트 시작하기': '开始测试',
      '🐿 Pygmy Squirrel Morph Test': '🐿 非洲睡鼠（非洲侏儒睡鼠）',
      '피그미 테스트랩': '非洲侏儒睡鼠测试实验室',
      '나는 어떤 피그미 집사일까?': '你是哪种非洲侏儒睡鼠饲养者？',
      '피그미 집사 유형 테스트': '非洲侏儒睡鼠饲养者类型测试',
      '관찰형 연구자 집사': '观察型研究者',
      '환경설계형 집사': '环境规划型',
      '다정한 교감형 집사': '互动陪伴型',
      '기록형 데이터 집사': '记录管理型',
      '자연주의형 집사': '自然照护型',
      '든든한 계획형 집사': '稳健规划型饲养者',
      '피그미가 평소와 다르게 행동할 때 무엇부터 확인하나요? 12개의 생활형 질문으로 나의 관찰·환경·교감·기록 성향을 알아봅니다.': '当非洲侏儒睡鼠的行为与平时不同时，你会先检查什么？通过12道生活化问题了解你的观察、环境、互动和记录倾向。',
      '관찰형': '观察', '환경형': '环境', '교감형': '互动',
      '기록형': '记录', '자율형': '自然', '계획형': '规划',
      '진행도': '进度', '개 질문': '道题', '가지 결과': '种结果',
      '테스트 둘러보기': '浏览测试', '어떤 테스트를 해볼까요?': '想做哪项测试？',
      '지금 가능': '立即体验', '준비 중': '即将推出', '준비 중이에요': '即将推出',
      '집사 유형 테스트': '饲养者类型测试',
      '피그미를 대하는 나만의 방식': '我照护非洲侏儒睡鼠的方式',
      '누군가 나의 첫인상을 묻는다면?': '如果有人问起对我的第一印象？',
      '모임에서 나의 포지션은?': '在聚会中，我通常扮演什么角色？',
      '나의 옷 스타일에 가깝다면?': '哪一种最接近我的穿衣风格？',
      '내가 선택한다면?': '如果要选一间房子，我会选？',
      '피그미다람쥐가 내 핸드폰을 훔쳐갔다. 나는?': '非洲侏儒睡鼠偷走了我的手机，我会怎么做？',
      '내 이불 속에서 다람쥐를 발견했다. 반응은?': '在被子里发现一只睡鼠，我的反应是？',
      '처음 키우는 사람에게 한 가지만 조언한다면?': '如果只能给第一次饲养的人一条建议？',
      '노말': '原色', '링테일': '环尾', '파이드': '花斑', '오레오': '奥利奥',
      '달마시안': '达尔马提亚斑点', '마스크': '面罩', '하이화이트': '高白',
      '루시스틱': '淡色型', '더스트': '尘灰', '블랙': '黑色',
      '다른 피그미 테스트 둘러보기': '浏览其他非洲侏儒睡鼠测试',
      '다른 피그미 테스트도 해볼까요?': '要再做一个非洲侏儒睡鼠测试吗？',
      '모프 · 집사 유형 · 궁합 · 준비도 테스트를 한곳에서 확인하세요': '在这里查看花色、饲养者类型、契合度和饲养准备度测试。'
    },
    blockOverrides: {
      [careLeadSource]: '非洲侏儒睡鼠（<i>Graphiurus murinus</i>）只要<b>妥善控制温度并合理喂食</b>，新手也可以饲养。人工饲养条件下的平均寿命约为<b>6年</b>。',
      [keeperHeadingSource]: '你是哪种<br><em>非洲侏儒睡鼠饲养者</em>？',
      [labHeroSource]: '进一步了解自己与非洲侏儒睡鼠的<br><em>测试空间</em>',
      [labHeroLeadSource]: '从轻松有趣的性格测试到实用的饲养准备度检查。<br class="desktop-only"> 我们将持续推出新的非洲侏儒睡鼠测试。',
      [labMorphHeadingSource]: '你是哪种<br>非洲侏儒睡鼠花色？',
      [labKeeperHeadingSource]: '你是哪种<br>非洲侏儒睡鼠饲养者？'
    }
  },
  'zh-tw': {
    google: 'zh-TW', htmlLang: 'zh-TW', path: '/zh-tw/', label: '繁體中文',
    title: '非洲侏儒睡鼠（Graphiurus murinus）花色測驗',
    description: '透過10道題目找出你對應的非洲侏儒睡鼠花色，並查看實用飼養重點。',
    keywords: '非洲侏儒睡鼠, 非洲睡鼠, 非洲林睡鼠, Graphiurus murinus, 睡鼠花色, 非洲睡鼠飼養, 睡鼠種類',
    schemaName: '非洲侏儒睡鼠花色測驗',
    schemaDescription: '非洲侏儒睡鼠（Graphiurus murinus）的10道花色測驗與實用飼養指南。',
    pages: {
      lab: { title: '非洲侏儒睡鼠測驗實驗室', description: '集中體驗花色、飼養者類型、個性、契合度和飼養準備度測驗。' },
      keeper: { title: '你是哪種非洲侏儒睡鼠飼養者？', description: '透過12道生活化題目，了解你在6種非洲侏儒睡鼠照護類型中的傾向。' }
    },
    overrides: {
      '한국어': '韓語',
      '내가 피그미다람쥐라면': '如果我是非洲侏儒睡鼠，',
      '어떤 모프': '會是哪種花色', '일까?': '呢？',
      '랜덤 10문항으로 알아보는 나의 모프': '用10道隨機題找出你的專屬花色',
      '다시 해도 매번 다른 질문이 나와요!': '每次重測都會遇到不同的題目！',
      '명이 테스트했어요': ' 人已完成測驗', '✨ 10가지 결과 모프': '✨ 10種花色結果',
      '테스트 시작하기': '開始測驗', '진행도': '進度',
      '🐿 Pygmy Squirrel Morph Test': '🐿 非洲侏儒睡鼠（Graphiurus murinus）',
      '피그미 테스트랩': '非洲侏儒睡鼠測驗實驗室',
      '나는 어떤 피그미 집사일까?': '你是哪種非洲侏儒睡鼠飼養者？',
      '피그미 집사 유형 테스트': '非洲侏儒睡鼠飼養者類型測驗',
      '관찰형 연구자 집사': '觀察研究型', '환경설계형 집사': '環境規劃型',
      '다정한 교감형 집사': '互動陪伴型', '기록형 데이터 집사': '紀錄管理型',
      '자연주의형 집사': '自然照護型', '든든한 계획형 집사': '穩健規劃型',
      '피그미가 평소와 다르게 행동할 때 무엇부터 확인하나요? 12개의 생활형 질문으로 나의 관찰·환경·교감·기록 성향을 알아봅니다.': '當非洲侏儒睡鼠的行為和平常不一樣時，你會先檢查什麼？透過12道生活化題目了解你的觀察、環境、互動和紀錄傾向。',
      '관찰형': '觀察', '환경형': '環境', '교감형': '互動',
      '기록형': '紀錄', '자율형': '自然', '계획형': '規劃',
      '개 질문': '道題', '가지 결과': '種結果',
      '테스트 둘러보기': '瀏覽測驗', '어떤 테스트를 해볼까요?': '想做哪項測驗？',
      '지금 가능': '立即體驗', '준비 중': '即將推出', '준비 중이에요': '即將推出',
      '집사 유형 테스트': '飼養者類型測驗',
      '피그미를 대하는 나만의 방식': '我照護非洲侏儒睡鼠的方式',
      '누군가 나의 첫인상을 묻는다면?': '如果有人問起對我的第一印象？',
      '모임에서 나의 포지션은?': '在聚會中，我通常扮演什麼角色？',
      '나의 옷 스타일에 가깝다면?': '哪一種最接近我的穿衣風格？',
      '내가 선택한다면?': '如果要選一間房子，我會選？',
      '피그미다람쥐가 내 핸드폰을 훔쳐갔다. 나는?': '非洲侏儒睡鼠偷走了我的手機，我會怎麼做？',
      '내 이불 속에서 다람쥐를 발견했다. 반응은?': '在被子裡發現一隻睡鼠，我的反應是？',
      '처음 키우는 사람에게 한 가지만 조언한다면?': '如果只能給第一次飼養的人一條建議？',
      '노말': '原色', '링테일': '環尾', '파이드': '花斑', '오레오': '奧利奧',
      '달마시안': '達爾馬提亞斑點', '마스크': '面罩', '하이화이트': '高白',
      '루시스틱': '淡色型', '더스트': '塵灰', '블랙': '黑色',
      '다른 피그미 테스트 둘러보기': '瀏覽其他非洲侏儒睡鼠測驗',
      '다른 피그미 테스트도 해볼까요?': '要再做一個非洲侏儒睡鼠測驗嗎？',
      '모프 · 집사 유형 · 궁합 · 준비도 테스트를 한곳에서 확인하세요': '在這裡查看花色、飼養者類型、契合度和飼養準備度測驗。'
    },
    blockOverrides: {
      [careLeadSource]: '非洲侏儒睡鼠（<i>Graphiurus murinus</i>）只要<b>妥善控制溫度並提供均衡飲食</b>，新手也可以飼養。人工飼養下的平均壽命約為<b>6年</b>。',
      [keeperHeadingSource]: '你是哪種<br><em>非洲侏儒睡鼠飼養者</em>？',
      [labHeroSource]: '更了解自己與非洲侏儒睡鼠的<br><em>測驗空間</em>',
      [labHeroLeadSource]: '從輕鬆有趣的個性測驗到實用的飼養準備度檢查。<br class="desktop-only"> 我們會持續推出新的非洲侏儒睡鼠測驗。',
      [labMorphHeadingSource]: '你是哪種<br>非洲侏儒睡鼠花色？',
      [labKeeperHeadingSource]: '你是哪種<br>非洲侏儒睡鼠飼養者？'
    }
  }
};

function extractHtmlText(html) {
  const values = [];
  const body = html.match(/<body[\s\S]*?<\/body>/i)?.[0] || html;
  for (const match of body.matchAll(/>([^<>]*[가-힣][^<>]*)</g)) {
    const value = match[1].replace(/\s+/g, ' ').trim();
    if (value && !/[{};]/.test(value)) values.push(value);
  }
  return values;
}

function normalizeHtml(value) {
  return value.replace(/\s+/g, ' ').trim();
}

function extractCareBlocks(html, sourceOnly = true) {
  const section = html.match(/<section class="care-guide">[\s\S]*?<\/section>/i)?.[0] || '';
  return [...section.matchAll(/<(h1|h2|h3|p|summary|li)\b[^>]*>([\s\S]*?)<\/\1>/gi)]
    .map(match => normalizeHtml(match[2]))
    .filter(value => !sourceOnly || /[가-힣]/.test(value));
}

function extractScriptStrings(script) {
  const values = [];
  const stringPattern = /(["'`])((?:\\.|(?!\1)[\s\S])*?)\1/g;
  for (const match of script.matchAll(stringPattern)) {
    if (!/[가-힣]/.test(match[2]) || (match[1] === '`' && match[2].includes('${'))) continue;
    try {
      const value = Function(`"use strict"; return (${match[0]});`)();
      if (typeof value === 'string') values.push(value);
    } catch {}
  }
  return values;
}

async function translate(text, target) {
  const endpoint = new URL('https://translate.googleapis.com/translate_a/single');
  endpoint.search = new URLSearchParams({ client: 'gtx', sl: 'ko', tl: target, dt: 't', q: text });
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Translation failed: ${response.status}`);
  const payload = await response.json();
  return payload[0].map(part => part[0]).join('');
}

async function translateAll(values, target, existing) {
  const entries = [];
  let cursor = 0;
  const workers = Array.from({ length: 8 }, async () => {
    while (cursor < values.length) {
      const index = cursor++;
      const source = values[index];
      let translated = existing[source];
      if (translated) {
        entries[index] = [source, translated];
        continue;
      }
      for (let attempt = 1; attempt <= 3; attempt++) {
        try {
          translated = await translate(source, target);
          break;
        } catch (error) {
          if (attempt === 3) throw error;
        }
      }
      entries[index] = [source, translated];
      if ((index + 1) % 50 === 0) process.stdout.write(`${target}: ${index + 1}/${values.length}\n`);
    }
  });
  await Promise.all(workers);
  return Object.fromEntries(entries);
}

function replaceTextNodes(html, messages) {
  return html.replace(/>([^<>]+)</g, (whole, raw) => {
    const trimmed = raw.replace(/\s+/g, ' ').trim();
    const translated = messages[trimmed];
    if (!translated) return whole;
    const leading = raw.match(/^\s*/)?.[0] || '';
    const trailing = raw.match(/\s*$/)?.[0] || '';
    return `>${leading}${translated}${trailing}<`;
  });
}

function replaceCareBlocks(html, blocks) {
  return html.replace(/(<(h1|h2|h3|p|summary|li)\b[^>]*>)([\s\S]*?)(<\/\2>)/gi, (whole, open, tag, inner, close) => {
    const translated = blocks[normalizeHtml(inner)];
    return translated ? `${open}${translated}${close}` : whole;
  });
}

function replaceQuotedStrings(html, messages) {
  return Object.entries(messages).reduce(
    (localized, [source, translated]) => localized.replaceAll(`"${source}"`, `"${translated}"`),
    html
  );
}

async function readExistingPack(locale) {
  try {
    const source = await readFile(path.join(root, 'locales', `${locale}.js`), 'utf8');
    return JSON.parse(source.replace(/^window\.PYGMY_LOCALE=/, '').replace(/;\s*$/, '')).messages;
  } catch {
    return {};
  }
}

async function readExistingCareBlocks(locale, sourceBlocks) {
  try {
    const html = await readFile(path.join(root, locale, 'index.html'), 'utf8');
    const localizedBlocks = extractCareBlocks(html, false);
    if (localizedBlocks.length !== sourceBlocks.length) return {};
    return Object.fromEntries(sourceBlocks.map((source, index) => [source, localizedBlocks[index]]));
  } catch {
    return {};
  }
}

function localizeMetadata(html, locale, config) {
  const canonical = `https://pygmytest.com${config.path}`;
  return html
    .replace('<html lang="ko">', `<html lang="${config.htmlLang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${config.title}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${config.description}">`)
    .replace(/<meta name="keywords"\s+content="[^"]*">/, `<meta name="keywords" content="${config.keywords}">`)
    .replace(/<meta property="og:title"\s+content="[^"]*">/, `<meta property="og:title" content="${config.title}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${config.description}">`)
    .replace(/<meta property="og:url"\s+content="[^"]*">/, `<meta property="og:url" content="${canonical}">`)
    .replace(/<meta name="twitter:title"\s+content="[^"]*">/, `<meta name="twitter:title" content="${config.title}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${config.description}">`)
    .replace(/<link rel="canonical"\s+href="[^"]*">/, `<link rel="canonical" href="${canonical}">`)
    .replace(/"name": "[^"]*",/, `"name": "${config.schemaName}",`)
    .replace(/"description": "[^"]*",/, `"description": "${config.schemaDescription}",`)
    .replace('"inLanguage": "ko-KR"', `"inLanguage": "${config.htmlLang}"`)
    .replace(/ aria-current="page"/g, '')
    .replace(`href="${config.path}"`, `href="${config.path}" aria-current="page"`)
    .replace(/<script src="\/i18n\.js\?v=[^"]+"><\/script>/, `<script src="/locales/${locale}.js?v=${assetVersion}"></script>\n<script src="/i18n.js?v=${assetVersion}"></script>`);
}

function routeAlternates(route) {
  return [
    ['ko-KR', `/${route}/`], ['en', `/en/${route}/`], ['ja', `/ja/${route}/`],
    ['zh-CN', `/zh-cn/${route}/`], ['zh-TW', `/zh-tw/${route}/`], ['x-default', `/${route}/`]
  ].map(([lang, url]) => `<link rel="alternate" hreflang="${lang}" href="https://pygmytest.com${url}">`).join('\n  ');
}

function localizeExtraPage(html, locale, config, messages, route) {
  const prefix = `/${locale}`;
  const canonical = `https://pygmytest.com${prefix}/${route}/`;
  const contextualHtml = replaceCareBlocks(html, config.blockOverrides);
  let localized = replaceQuotedStrings(replaceTextNodes(contextualHtml, messages), messages)
    .replace(/\s*<link rel="alternate" hreflang="[^"]+" href="[^"]+">/g, '')
    .replace('<html lang="ko">', `<html lang="${config.htmlLang}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${config.pages[route].title}</title>`)
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${config.pages[route].description}">`)
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canonical}">\n  ${routeAlternates(route)}`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${config.pages[route].title}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${config.pages[route].description}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${canonical}">`)
    .replace(/"inLanguage": "ko-KR"/, `"inLanguage": "${config.htmlLang}"`)
    .replaceAll('href="/lab/"', `href="${prefix}/lab/"`)
    .replaceAll('href="/keeper/"', `href="${prefix}/keeper/"`)
    .replaceAll('href="/"', `href="${prefix}/"`)
    .replace(/ aria-current="page"/g, '')
    .replace(/<a href="[^"]*" lang="ko"/, `<a href="/${route}/" lang="ko"`)
    .replace(/<a href="[^"]*" lang="en"/, `<a href="/en/${route}/" lang="en"`)
    .replace(/<a href="[^"]*" lang="ja"/, `<a href="/ja/${route}/" lang="ja"`)
    .replace(/<a href="[^"]*" lang="zh-CN"/, `<a href="/zh-cn/${route}/" lang="zh-CN"`)
    .replace(/<a href="[^"]*" lang="zh-TW"/, `<a href="/zh-tw/${route}/" lang="zh-TW"`)
    .replace(new RegExp(`(<a href="[^"]*" lang="${config.htmlLang}"[^>]*)(>)`), '$1 aria-current="page"$2');
  const localeScripts = `<script src="/locales/${locale}.js?v=${assetVersion}"></script>\n  <script src="/i18n.js?v=${assetVersion}"></script>`;
  if (route === 'keeper') {
    localized = localized.replace('<script src="/keeper/script.js?v=20260820-1"></script>', `${localeScripts}\n  <script src="/keeper/script.js?v=20260820-1"></script>`);
  } else {
    localized = localized.replace('</body>', `  ${localeScripts}\n</body>`);
  }
  return localized;
}

const runtimeKeys = [
  '{morph} 모프 이미지',
  '피그미다람쥐 모프 테스트에서 결과 확인 👉',
  '나도 테스트하기',
  '너도 테스트해봐 👉',
  '피그미다람쥐 모프 테스트',
  '결과 일러스트',
  '나는',
  '나는 어떤 피그미 집사일까?',
  '피그미 집사 유형 테스트',
  '피그미 집사 유형 테스트에서 확인해 보세요.',
  '결과 링크가 복사됐어요.',
  '다른 피그미 테스트 둘러보기',
  '다른 피그미 테스트도 해볼까요?',
  '모프 · 집사 유형 · 궁합 · 준비도 테스트를 한곳에서 확인하세요'
];

const uniqueValues = [...new Set([
  ...extractHtmlText(sourceHtml),
  ...extractHtmlText(labHtml),
  ...extractHtmlText(keeperHtml),
  ...extractScriptStrings(sourceHtml),
  ...extractScriptStrings(labHtml),
  ...extractScriptStrings(keeperHtml),
  ...extractScriptStrings(sourceScript),
  ...keeperScripts.flatMap(extractScriptStrings),
  ...runtimeKeys
])];
const careBlocks = [...new Set(extractCareBlocks(sourceHtml))];
process.stdout.write(`Found ${uniqueValues.length} translatable strings.\n`);

function translationsFor(translations, locale) {
  return Object.fromEntries(Object.entries(translations)
    .filter(([, text]) => Object.hasOwn(text, locale))
    .map(([source, text]) => [source, text[locale]]));
}

await mkdir(path.join(root, 'locales'), { recursive: true });
for (const [locale, config] of Object.entries(locales)) {
  const overrides = { ...config.overrides, ...translationsFor(careTextTranslations, locale) };
  const existing = { ...(await readExistingPack(locale)), ...overrides };
  const messages = await translateAll(uniqueValues, config.google, existing);
  const existingCareBlocks = await readExistingCareBlocks(locale, careBlocks);
  const translatedBlocks = await translateAll(careBlocks, config.google, {
    ...existingCareBlocks,
    ...overrides,
    ...config.blockOverrides,
    ...translationsFor(careBlockTranslations, locale)
  });
  if (locale === 'en') {
    for (const source of Object.keys(messages)) messages[source] = messages[source].replaceAll('Butler', 'Keeper').replaceAll('butler', 'keeper');
  }
  if (locale === 'ja') {
    for (const source of Object.keys(messages)) messages[source] = messages[source].replaceAll('執事', '飼育者');
  }
  if (locale === 'zh-cn' || locale === 'zh-tw') {
    const traditional = locale === 'zh-tw';
    const animal = traditional ? '非洲侏儒睡鼠' : '非洲侏儒睡鼠';
    const keeper = traditional ? '飼養者' : '饲养者';
    const morph = traditional ? '花色' : '花色';
    const glossary = [
      ['노말', traditional ? '原色' : '原色', ['普通狗', '普通的']],
      ['파이드', traditional ? '花斑' : '花斑', ['花哨的']],
      ['달마시안', traditional ? '達爾馬提亞斑點' : '达尔马提亚斑点', ['斑點狗', '斑点狗']],
      ['루시스틱', traditional ? '淡色型' : '淡色型', ['白種人的', '白种人的', '白種人', '白种人', '白種', '白种']],
      ['더스트', traditional ? '塵灰' : '尘灰', ['灰塵', '灰尘']],
      ['블랙', traditional ? '黑色' : '黑色', ['黑色的']]
    ];
    for (const source of Object.keys(messages)) {
      let value = messages[source]
        .replaceAll('俾格米人', animal)
        .replaceAll('俾格米', animal)
        .replaceAll('管家', keeper)
        .replaceAll('執事', keeper)
        .replaceAll('执事', keeper)
        .replaceAll('巴特勒', keeper)
        .replaceAll('变形', morph)
        .replaceAll('變形', morph);
      const qualityFixes = traditional ? [
        ['養鳥用品', '飼養用品'], ['育種信息', '飼養資訊'], ['育種信息', '飼養資訊'],
        ['工資單', '餵食計畫'], ['聖餐法', '互動方式'], ['養育嬰兒', '初次飼養'],
        ['物體', '個體'], ['實體', '個體']
      ] : [
        ['养鸟用品', '饲养用品'], ['育种信息', '饲养信息'], ['育種信息', '饲养信息'],
        ['工资单', '喂食计划'], ['圣餐法', '互动方式'], ['养育婴儿', '初次饲养'],
        ['物体', '个体'], ['实体', '个体']
      ];
      for (const [from, to] of qualityFixes) value = value.replaceAll(from, to);
      for (const [term, preferred, aliases] of glossary) {
        if (!source.includes(term)) continue;
        for (const alias of aliases) value = value.replaceAll(alias, preferred);
      }
      messages[source] = value;
    }
  }
  Object.assign(messages, overrides);
  const pack = `window.PYGMY_LOCALE=${JSON.stringify({ locale, messages }, null, 2)};\n`;
  await writeFile(path.join(root, 'locales', `${locale}.js`), pack, 'utf8');

  const contextualHtml = replaceCareBlocks(sourceHtml, translatedBlocks);
  const translatedHtml = replaceQuotedStrings(replaceTextNodes(contextualHtml, messages), messages);
  const localized = localizeMetadata(translatedHtml, locale, config);
  await mkdir(path.join(root, locale), { recursive: true });
  await writeFile(path.join(root, locale, 'index.html'), localized, 'utf8');

  for (const [route, html] of [['lab', labHtml], ['keeper', keeperHtml]]) {
    const routeDir = path.join(root, locale, route);
    await mkdir(routeDir, { recursive: true });
    await writeFile(path.join(routeDir, 'index.html'), localizeExtraPage(html, locale, config, messages, route), 'utf8');
  }
}
