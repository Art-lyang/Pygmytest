const dentalSource = '는 필수예요. 설치류의 앞니는 계속 자라요. 이빨이 너무 길어지거나 먹기 어려워하면 특수동물 진료가 가능한 수의사에게 상담하세요.';
const dentalAdvice = {
  en: 'are essential. Rodents’ incisors grow continuously. If the teeth become overgrown or your dormouse has trouble eating, consult a veterinarian experienced with exotic pets.',
  ja: 'は欠かせません。げっ歯類の前歯は伸び続けます。歯が伸びすぎたり食べづらそうにしていたりする場合は、エキゾチックアニマルを診られる獣医師に相談してください。',
  'zh-cn': '是必需的。啮齿动物的门齿会不断生长。如果牙齿过长或进食困难，请咨询能诊治异宠的兽医。',
  'zh-tw': '是必需的。齧齒動物的門齒會持續生長。如果牙齒過長或進食困難，請諮詢能診治特殊寵物的獸醫。'
};

const firstDaySource = '— 바닥재 5cm 이상 · 은신처(개체 수+1) · 급수기 · 먹이그릇 · 쳇바퀴 · 놀이기구 · 온도계 · 난방용품';
const firstDaySupplies = {
  en: '— At least 5 cm of bedding · One hide per dormouse plus one extra · Water bottle · Food bowl · Exercise wheel · Play equipment · Thermometer · Heating equipment',
  ja: '— 床材5cm以上・隠れ家（飼育している個体数＋1個）・給水ボトル・餌入れ・回し車・遊具・温度計・保温器具',
  'zh-cn': '— 垫材至少5厘米 · 躲避屋（睡鼠数量加1个） · 饮水瓶 · 食盆 · 跑轮 · 玩具 · 温度计 · 保温设备',
  'zh-tw': '— 墊材至少5公分 · 躲避屋（睡鼠數量加1個） · 飲水瓶 · 食盆 · 跑輪 · 玩具 · 溫度計 · 保溫設備'
};

export const careTextTranslations = {
  [dentalSource]: dentalAdvice,
  [firstDaySource]: firstDaySupplies,
  '첫날 세팅': { en: 'First-day setup', ja: '初日のセッティング', 'zh-cn': '首日布置', 'zh-tw': '第一天的布置' },
  '이에요. 핸들링을 자제하고 눈으로만 지켜봐 주세요. 물과 먹이는 매일 챙겨야 합니다.': {
    en: '. Observe without handling, and provide food and water every day.',
    ja: 'です。ハンドリングは控え、そっと見守ってください。水と餌は毎日用意してください。',
    'zh-cn': '。先安静观察，暂时避免上手，每天提供食物和饮水。',
    'zh-tw': '。先安靜觀察，暫時避免上手，每天提供食物和飲水。'
  },
  '성체·아성체': { 'zh-cn': '成体及亚成体', 'zh-tw': '成體及亞成體' },
  '베이비(1개월 미만)': { 'zh-cn': '幼体（未满1个月）', 'zh-tw': '幼體（未滿1個月）' },
  '열판은 바닥이 아니라': { en: 'Mount the heat mat away from the cage floor,' },
  '에 붙여주세요. 바닥에 두면 아래만 덥고 위는 추워져 개체가 피할 곳이 없어집니다.': {
    en: 'of the cage. Heating only the floor leaves the upper area cold and gives the dormouse no suitable place to move to.',
    ja: 'に取り付けてください。底面だけが暖まると上部が冷え、ヤマネが移動して温度を調整しにくくなります。',
    'zh-cn': '。只加热底部会使笼子上方偏冷，睡鼠就难以移动到温度合适的位置。',
    'zh-tw': '。只加熱底部會使籠子上方偏冷，睡鼠就難以移動到溫度合適的位置。'
  },
  '겨울 새벽 기온 급강하에 주의하세요. 케이지에 이불을 덮어주면 보온에 효과적이에요.': {
    en: 'Watch for sudden drops in temperature before dawn in winter. A blanket over the cage helps retain warmth.',
    ja: '冬の明け方は急な冷え込みに注意してください。ケージに毛布をかけると保温に役立ちます。',
    'zh-cn': '冬季凌晨要留意气温骤降。在笼子上盖一条毯子有助于保温。',
    'zh-tw': '冬季凌晨要留意氣溫驟降。在籠子上蓋一條毯子有助於保溫。'
  },
  '잡식성이에요. 펠렛·곡물·과일·곤충을 골고루 섞어 급여합니다.': {
    ja: '雑食性です。ペレット、穀物、果物、昆虫をバランスよく与えてください。'
  },
  '특히 베이비가 저온으로 동면 상태에 빠지면 폐사로 이어질 확률이 매우 높아요.': {
    ja: '特に幼い個体が低温で冬眠状態になると、命を落とす危険が非常に高くなります。'
  },
  '배고픔을 잘 참지 못해요.': {
    en: 'African pygmy dormice do not tolerate going without food well.', ja: 'アフリカヤマネは空腹に弱い動物です。',
    'zh-cn': '非洲侏儒睡鼠不耐饥饿。', 'zh-tw': '非洲侏儒睡鼠不耐飢餓。'
  },
  '먹이그릇이 바닥을 보이지 않게': { ja: '餌入れの底が見えないように' },
  '채워두세요.': { ja: '餌を入れておいてください。' },
  '이갈이 사료(익스)': {
    en: 'pellets for tooth wear (extruded feed)', ja: '歯の摩耗を助けるエクストルージョンフード',
    'zh-cn': '磨牙饲料（膨化颗粒）', 'zh-tw': '磨牙飼料（膨化顆粒）'
  },
  '밀프로던트': { en: 'Meal 프로던트', ja: 'Meal 프로던트', 'zh-cn': 'Meal 프로던트', 'zh-tw': 'Meal 프로던트' },
  '과일은 바나나·블루베리·포도·사과·배 등 단 과일을 좋아해요. 냉동은 해동 후 급여하세요.': {
    en: 'African pygmy dormice like sweet fruits such as bananas, blueberries, grapes, apples, and pears. Thaw frozen fruit before feeding it.',
    ja: 'アフリカヤマネはバナナ、ブルーベリー、ぶどう、りんご、梨などの甘い果物を好みます。冷凍した果物は解凍してから与えてください。',
    'zh-cn': '非洲侏儒睡鼠喜欢香蕉、蓝莓、葡萄、苹果、梨等甜味水果。冷冻水果应先解冻再喂食。',
    'zh-tw': '非洲侏儒睡鼠喜歡香蕉、藍莓、葡萄、蘋果、梨等甜味水果。冷凍水果應先解凍再餵食。'
  },
  '영양제는 칼슘·비타민을 주 1회씩 번갈아 급여하되, 제품 설명서의 용량을 꼭 확인하세요.': {
    ja: 'カルシウムとビタミンのサプリメントは週1回、交互に与えてください。与える量は必ず製品の説明書で確認してください。'
  },
  '— 옥살산 성분이 건강에 좋지 않아요. 수분은 급수기로 충분합니다.': {
    en: '— Oxalic acid can be harmful to the dormouse. Provide drinking water in a water bottle.',
    'zh-cn': '— 草酸对睡鼠的健康不利。用饮水瓶供水即可。',
    'zh-tw': '— 草酸對睡鼠的健康不利。用飲水瓶供水即可。'
  },
  '핸들링 보상용': {
    en: 'as a reward for handling', ja: 'ハンドリングのごほうび',
    'zh-cn': '上手互动的奖励', 'zh-tw': '上手互動的獎勵'
  },
  '교목성': { en: 'arboreal', ja: '樹上性', 'zh-cn': '树栖', 'zh-tw': '樹棲' },
  '40×40×60cm 이상': { en: '40 × 40 × 60 cm or larger' },
  '바닥재': { en: 'Bedding', 'zh-cn': '垫材', 'zh-tw': '墊材' },
  '는 4~5cm 이상 두껍게. 향 첨가·분진 많은 제품은 피하세요.': {
    en: 'should be at least 4–5 cm deep. Avoid scented or dusty bedding.',
    ja: 'は4〜5cm以上敷いてください。香り付きや粉じんの多いものは避けてください。',
    'zh-cn': '要铺至少4至5厘米厚。避免使用加香或粉尘多的垫材。',
    'zh-tw': '要鋪至少4至5公分厚。避免使用加香或粉塵多的墊材。'
  },
  '은신처': { en: 'Hide', 'zh-cn': '躲避屋', 'zh-tw': '躲避屋' },
  '는 개체 수보다 1개 더. 빨간색을 어두운 공간으로 인식해 안정감을 느껴요.': {
    en: 'should be provided one per dormouse, plus one extra. Dormice perceive red as dark and feel safer.',
    ja: 'は飼育している個体数より1個多く用意してください。ヤマネは赤い場所を暗く感じ、安心します。',
    'zh-cn': '每只睡鼠准备一个，再多备一个。睡鼠会把红色的空间感知为较暗的地方，因此更有安全感。',
    'zh-tw': '每隻睡鼠準備一個，再多備一個。睡鼠會把紅色的空間感知為較暗的地方，因此更有安全感。'
  },
  '쳇바퀴': { en: 'Exercise wheel', ja: '回し車', 'zh-cn': '跑轮', 'zh-tw': '跑輪' },
  '는 아성체 12cm, 성체 22cm 이상. 낮은 위치에 달아 낙상을 예방하세요.': {
    en: 'diameter should be 12 cm for subadults and at least 22 cm for adults. Mount the wheel low to prevent falls.',
    ja: 'の直径は亜成体用が12cm、成体用が22cm以上です。落下を防ぐため低い位置に取り付けてください。',
    'zh-cn': '的直径，亚成体用12厘米，成体用至少22厘米。将跑轮装在较低的位置，防止跌落。',
    'zh-tw': '的直徑，亞成體用12公分，成體用至少22公分。將跑輪裝在較低的位置，防止跌落。'
  },
  '바닥재 (분진 적은 톱밥 계열, 5cm 이상)': {
    en: 'Bedding (low-dust wood-based bedding, at least 5 cm deep)',
    'zh-cn': '垫材（低粉尘木屑类，厚度至少5厘米）',
    'zh-tw': '墊材（低粉塵木屑類，厚度至少5公分）'
  },
  '은신처 — 개체 수 + 여유분 1개': {
    en: 'Hides — one per dormouse, plus one extra',
    ja: '隠れ家 — 飼育している個体数より1個多く',
    'zh-cn': '躲避屋 — 每只睡鼠一个，再多备一个',
    'zh-tw': '躲避屋 — 每隻睡鼠一個，再多備一個'
  },
  '쳇바퀴 (성체 22cm 이상)': {
    en: 'Exercise wheel (22 cm or larger for adults)', ja: '回し車（成体用は直径22cm以上）',
    'zh-cn': '跑轮（成体用，22 厘米以上）', 'zh-tw': '跑輪（成體用，22 公分以上）'
  },
  '급수기(물병 타입) · 먹이그릇 · 웜디쉬': {
    en: 'Water bottle · Food bowl · Mealworm dish', ja: '給水ボトル・餌入れ・ミルワーム用の餌皿',
    'zh-cn': '饮水瓶 · 食盆 · 面包虫喂食盘', 'zh-tw': '飲水瓶 · 食盆 · 麵包蟲餵食盤'
  },
  '사료 — 전용 사료 + 에그푸드 + 이갈이 사료': {
    en: 'Food — dormouse feed, egg food, and pellets for tooth wear',
    ja: '餌 — アフリカヤマネ用フード・エッグフード・歯の摩耗を助けるフード',
    'zh-cn': '饲料 — 睡鼠专用饲料、蛋食饲料、磨牙饲料',
    'zh-tw': '飼料 — 睡鼠專用飼料、蛋食飼料、磨牙飼料'
  },
  '영양제 — 칼슘 · 비타민': {
    en: 'Supplements — calcium and vitamins',
    'zh-cn': '营养补充剂 — 钙和维生素', 'zh-tw': '營養補充品 — 鈣和維生素'
  },
  '놀이기구 — 로프 · 횃대 · 양말목': {
    en: 'Play equipment — ropes, perches, and fabric loops made from sock offcuts',
    ja: '遊具 — ロープ・止まり木・靴下の端材でできた布の輪',
    'zh-cn': '玩具 — 绳索、栖木、袜子边角料制成的布环',
    'zh-tw': '玩具 — 繩索、棲木、襪子邊角料製成的布環'
  },
  '핸들링 — 손방석, 모기장 텐트': {
    en: 'Handling — a small hand-held cushion and a mosquito-net tent',
    ja: 'ハンドリング — 手にのせて使う小さなクッション・蚊帳テント',
    'zh-cn': '上手互动 — 手持小软垫、蚊帐式帐篷',
    'zh-tw': '上手互動 — 手持小軟墊、蚊帳式帳篷'
  },
  '데려온 직후 · 핸들링': {
    en: 'Bringing your dormouse home and handling it',
    'zh-cn': '刚接回家时的照护与上手互动', 'zh-tw': '剛接回家時的照護與上手互動'
  },
  '냄새로 사육자를 알아봐요. 핸들링 전후로 손을 씻고': {
    en: 'Dormice recognize their keepers by scent. Wash your hands before and after handling, and',
    ja: 'ヤマネはにおいで飼い主を覚えます。ハンドリングの前後には手を洗い、',
    'zh-cn': '睡鼠会通过气味认出饲主。上手互动前后请洗手，并',
    'zh-tw': '睡鼠會透過氣味認出飼主。上手互動前後請洗手，並'
  },
  '꼬리는 절대 잡지 마세요.': { ja: 'しっぽは絶対につかまないでください。' },
  '극도의 공포나 스트레스에 스스로 끊으며, 다시 자라지 않아요.': {
    ja: '強い恐怖やストレスを感じるとしっぽが切れることがあり、切れたしっぽは再生しません。'
  },
  '야행성이라 낮에 핸들링하는 편이 수월해요. 밤에는 매우 활발합니다.': {
    'zh-cn': '睡鼠是夜行性动物，白天较容易上手互动，夜间则非常活跃。',
    'zh-tw': '睡鼠是夜行性動物，白天較容易上手互動，夜間則非常活躍。'
  },
  '바닥재는 2~3주에 한 번, 늦어도 한 달에 한 번 전체 교체하세요.': {
    en: 'Replace all the bedding every 2–3 weeks and at least once a month.',
    'zh-cn': '每2至3周更换全部垫材，最迟每月更换一次。',
    'zh-tw': '每2至3週更換全部墊材，最遲每月更換一次。'
  },
  '먹이그릇·급수기는 주 1~2회 세척을 권합니다.': { ja: '餌入れと給水ボトルは週1〜2回洗ってください。' },
  '털뽑기·공중제비 같은': {
    en: 'such as pulling out fur or repeated somersaults', ja: '毛を抜く、宙返りを繰り返すといった',
    'zh-cn': '例如拔毛或反复翻筋斗等', 'zh-tw': '例如拔毛或反覆翻跟斗等'
  },
  '정형행동': { ja: '常同行動' },
  '이 보이면 스트레스 원인을 점검하고 은신처와 놀이기구를 보강해 주세요.': {
    ja: 'が見られたら、ストレスの原因を確認し、隠れ家や遊具を増やしてください。',
    'zh-cn': '出现时，请排查压力来源，并增设躲避屋和玩具。',
    'zh-tw': '出現時，請排查壓力來源，並增設躲避屋和玩具。'
  },
  '몸을 살짝 떠는 건 대사가 빠른 설치류의 흔한 행동이에요. 다만 눈에 띄게 심하면 환경을 점검해 주세요.': {
    ja: '代謝の速いげっ歯類では、体が小刻みに震えることがあります。震えが目立つほど強い場合は、飼育環境を確認してください。',
    'zh-cn': '代谢快的啮齿动物有时会轻微发抖。如果发抖明显或剧烈，请检查饲养环境。',
    'zh-tw': '代謝快的齧齒動物有時會輕微發抖。如果發抖明顯或劇烈，請檢查飼養環境。'
  }
};

export const careBlockTranslations = {
  [`<b>에그푸드(단백질)</b>와 <b>이갈이 사료(익스)</b>${dentalSource}`]: {
    en: `<b>Egg food (protein)</b> and <b>pellets for tooth wear (extruded feed)</b> ${dentalAdvice.en}`,
    ja: `<b>エッグフード（たんぱく質源）</b>と<b>歯の摩耗を助けるエクストルージョンフード</b>${dentalAdvice.ja}`,
    'zh-cn': `<b>蛋食饲料（蛋白质来源）</b>和<b>磨牙饲料（膨化颗粒）</b>${dentalAdvice['zh-cn']}`,
    'zh-tw': `<b>蛋食飼料（蛋白質來源）</b>和<b>磨牙飼料（膨化顆粒）</b>${dentalAdvice['zh-tw']}`
  },
  [`💡 <b>첫날 세팅</b> ${firstDaySource}`]: {
    en: `💡 <b>First-day setup</b> ${firstDaySupplies.en}`,
    ja: `💡 <b>初日のセッティング</b> ${firstDaySupplies.ja}`,
    'zh-cn': `💡 <b>首日布置</b> ${firstDaySupplies['zh-cn']}`,
    'zh-tw': `💡 <b>第一天的布置</b> ${firstDaySupplies['zh-tw']}`
  },
  '입양 후 <b>2~3일은 적응 기간</b>이에요. 핸들링을 자제하고 눈으로만 지켜봐 주세요. 물과 먹이는 매일 챙겨야 합니다.': {
    en: 'Give your dormouse <b>2–3 days to settle in</b> after bringing it home. Observe without handling it, and provide food and water every day.',
    ja: 'お迎え後の<b>2〜3日は環境に慣れる期間</b>です。ハンドリングは控え、そっと見守ってください。水と餌は毎日用意してください。',
    'zh-cn': '接回家后的<b>2至3天是适应期</b>。先安静观察，暂时避免上手，每天提供食物和饮水。',
    'zh-tw': '接回家後的<b>2至3天是適應期</b>。先安靜觀察，暫時避免上手，每天提供食物和飲水。'
  },
  '<b>동면은 위험합니다.</b> 특히 베이비가 저온으로 동면 상태에 빠지면 폐사로 이어질 확률이 매우 높아요.': {
    ja: '<b>冬眠は危険です。</b>特に幼い個体が低温で冬眠状態になると、命を落とす危険が非常に高くなります。'
  },
  '열판은 바닥이 아니라 <b>옆 벽면이나 뒷면</b>에 붙여주세요. 바닥에 두면 아래만 덥고 위는 추워져 개체가 피할 곳이 없어집니다.': {
    en: 'Mount the heat mat on the <b>side or back of the cage</b>, away from the floor. Heating only the floor leaves the upper area cold and gives the dormouse no suitable place to move to.',
    ja: 'ヒーターは床面を避け、ケージの<b>側面か背面</b>に取り付けてください。底面だけが暖まると上部が冷え、ヤマネが移動して温度を調整しにくくなります。',
    'zh-cn': '将加热垫固定在笼子的<b>侧面或背面</b>，避开笼底。只加热底部会使笼子上方偏冷，睡鼠就难以移动到温度合适的位置。',
    'zh-tw': '將加熱墊固定在籠子的<b>側面或背面</b>，避開籠底。只加熱底部會使籠子上方偏冷，睡鼠就難以移動到溫度合適的位置。'
  },
  '배고픔을 잘 참지 못해요. <b>먹이그릇이 바닥을 보이지 않게</b> 채워두세요.': {
    en: 'African pygmy dormice do not tolerate going without food well. <b>Keep enough food in the bowl to cover the bottom.</b>',
    ja: 'アフリカヤマネは空腹に弱い動物です。<b>餌入れの底が見えないように</b>餌を入れておいてください。',
    'zh-cn': '非洲侏儒睡鼠不耐饥饿。<b>食盆里要留有足够的食物盖住盆底。</b>',
    'zh-tw': '非洲侏儒睡鼠不耐飢餓。<b>食盆裡要留有足夠的食物蓋住盆底。</b>'
  },
  '피그미 전용 사료 <b>밀프로던트</b>를 기본 구성에 포함하면 영양 균형이 안정적이에요.': {
    en: 'Including a feed for African pygmy dormice such as <b>Meal 프로던트</b> in the regular diet helps keep it nutritionally balanced.',
    ja: 'アフリカヤマネ用のフードとして<b>Meal 프로던트</b>を普段の餌に取り入れると、栄養バランスを整えやすくなります。',
    'zh-cn': '在日常饮食中加入适合非洲侏儒睡鼠的饲料，例如<b>Meal 프로던트</b>，有助于保持营养均衡。',
    'zh-tw': '在日常飲食中加入適合非洲侏儒睡鼠的飼料，例如<b>Meal 프로던트</b>，有助於維持營養均衡。'
  },
  '<b>채소류 전반</b> — 옥살산 성분이 건강에 좋지 않아요. 수분은 급수기로 충분합니다.': {
    en: '<b>Vegetables in general</b> — Oxalic acid can be harmful to the dormouse. Provide drinking water in a water bottle.',
    'zh-cn': '<b>一般蔬菜</b> — 草酸对睡鼠的健康不利。用饮水瓶供水即可。',
    'zh-tw': '<b>一般蔬菜</b> — 草酸對睡鼠的健康不利。用飲水瓶供水即可。'
  },
  '💡 사료가 남은 상태에서 간식을 주면 편식으로 이어져요. 특식은 사료를 다 먹은 뒤나 <b>핸들링 보상용</b>으로 주면 교감에도 도움이 됩니다.': {
    en: '💡 Offering treats while regular food is still in the bowl can encourage picky eating. Treats can help build trust when offered after the regular food is eaten or <b>as a reward for handling</b>.',
    ja: '💡 餌が残っているうちにおやつを与えると、偏食につながります。普段の餌を食べた後や<b>ハンドリングのごほうび</b>におやつを与えると、信頼関係づくりにも役立ちます。',
    'zh-cn': '💡 饲料还没吃完就给零食，容易养成挑食的习惯。等睡鼠吃完饲料后再给，或把零食用作<b>上手互动的奖励</b>，有助于建立信任。',
    'zh-tw': '💡 飼料還沒吃完就給零食，容易養成挑食的習慣。等睡鼠吃完飼料後再給，或把零食用作<b>上手互動的獎勵</b>，有助於建立信任。'
  },
  '나무 위에서 사는 <b>교목성</b> 동물이라 가로보다 <b>세로가 높은</b> 케이지가 맞아요.': {
    en: 'African pygmy dormice are <b>arboreal</b>. Choose a cage that is <b>taller than it is wide</b>.',
    ja: 'アフリカヤマネは<b>樹上性</b>なので、横幅より<b>高さのある</b>ケージが適しています。',
    'zh-cn': '非洲侏儒睡鼠是<b>树栖</b>动物，适合住在<b>高度大于宽度</b>的笼子里。',
    'zh-tw': '非洲侏儒睡鼠是<b>樹棲</b>動物，適合住在<b>高度大於寬度</b>的籠子裡。'
  },
  '<b>바닥재</b>는 4~5cm 이상 두껍게. 향 첨가·분진 많은 제품은 피하세요.': {
    en: 'Use at least 4–5 cm of <b>bedding</b>. Avoid scented or dusty bedding.',
    ja: '<b>床材</b>は4〜5cm以上敷いてください。香り付きや粉じんの多いものは避けてください。',
    'zh-cn': '<b>垫材</b>要铺至少4至5厘米厚。避免使用加香或粉尘多的垫材。',
    'zh-tw': '<b>墊材</b>要鋪至少4至5公分厚。避免使用加香或粉塵多的墊材。'
  },
  '<b>은신처</b>는 개체 수보다 1개 더. 빨간색을 어두운 공간으로 인식해 안정감을 느껴요.': {
    en: 'Provide one <b>hide</b> per dormouse, plus one extra. Dormice perceive red as dark and feel safer.',
    ja: '<b>隠れ家</b>は飼育している個体数より1個多く用意してください。ヤマネは赤い場所を暗く感じ、安心します。',
    'zh-cn': '每只睡鼠准备一个<b>躲避屋</b>，再多备一个。睡鼠会把红色的空间感知为较暗的地方，因此更有安全感。',
    'zh-tw': '每隻睡鼠準備一個<b>躲避屋</b>，再多備一個。睡鼠會把紅色的空間感知為較暗的地方，因此更有安全感。'
  },
  '<b>쳇바퀴</b>는 아성체 12cm, 성체 22cm 이상. 낮은 위치에 달아 낙상을 예방하세요.': {
    en: 'Use an <b>exercise wheel</b> 12 cm in diameter for subadults and at least 22 cm in diameter for adults. Mount the wheel low to prevent falls.',
    ja: '<b>回し車</b>の直径は亜成体用が12cm、成体用が22cm以上です。落下を防ぐため低い位置に取り付けてください。',
    'zh-cn': '<b>跑轮</b>的直径，亚成体用12厘米，成体用至少22厘米。将跑轮装在较低的位置，防止跌落。',
    'zh-tw': '<b>跑輪</b>的直徑，亞成體用12公分，成體用至少22公分。將跑輪裝在較低的位置，防止跌落。'
  },
  '<span class="care-ico">🤝</span> 데려온 직후 · 핸들링': {
    en: '<span class="care-ico">🤝</span> Bringing your dormouse home and handling it',
    'zh-cn': '<span class="care-ico">🤝</span> 刚接回家时的照护与上手互动',
    'zh-tw': '<span class="care-ico">🤝</span> 剛接回家時的照護與上手互動'
  },
  '냄새로 사육자를 알아봐요. 핸들링 전후로 손을 씻고 <b>향수·핸드크림은 피해</b> 주세요.': {
    en: 'Dormice recognize their keepers by scent. Wash your hands before and after handling, and <b>avoid perfume and hand cream</b>.',
    ja: 'ヤマネはにおいで飼い主を覚えます。ハンドリングの前後には手を洗い、<b>香水やハンドクリームは控えてください。</b>',
    'zh-cn': '睡鼠会通过气味认出饲主。上手互动前后请洗手，并<b>避免使用香水和护手霜</b>。',
    'zh-tw': '睡鼠會透過氣味認出飼主。上手互動前後請洗手，並<b>避免使用香水和護手霜</b>。'
  },
  '<b>꼬리는 절대 잡지 마세요.</b> 극도의 공포나 스트레스에 스스로 끊으며, 다시 자라지 않아요.': {
    ja: '<b>しっぽは絶対につかまないでください。</b>強い恐怖やストレスを感じるとしっぽが切れることがあり、切れたしっぽは再生しません。'
  },
  '탈출 방지를 위해 <b>모기장 텐트 안에서</b> 하는 것을 권합니다. 낙상 예방을 위해 낮은 높이에서 해주세요.': {
    en: 'Handle your dormouse <b>inside a mosquito-net tent</b> to prevent escapes. Stay close to the floor to prevent falls.',
    ja: '脱走を防ぐため、<b>蚊帳テントの中で</b>ハンドリングすることをおすすめします。落下防止のため、低い位置で行ってください。',
    'zh-cn': '建议在<b>蚊帐式帐篷内</b>上手互动，以防睡鼠逃脱。尽量在靠近地面的位置进行，避免跌落。',
    'zh-tw': '建議在<b>蚊帳式帳篷內</b>上手互動，以防睡鼠逃脫。盡量在靠近地面的位置進行，避免跌落。'
  },
  '털뽑기·공중제비 같은 <b>정형행동</b>이 보이면 스트레스 원인을 점검하고 은신처와 놀이기구를 보강해 주세요.': {
    en: 'If you notice <b>repetitive behaviors</b> such as pulling out fur or repeated somersaults, look for sources of stress and add hides and play equipment.',
    ja: '毛を抜く、宙返りを繰り返すといった<b>常同行動</b>が見られたら、ストレスの原因を確認し、隠れ家や遊具を増やしてください。',
    'zh-cn': '如果出现拔毛或反复翻筋斗等<b>刻板行为</b>，请排查压力来源，并增设躲避屋和玩具。',
    'zh-tw': '如果出現拔毛或反覆翻跟斗等<b>刻板行為</b>，請排查壓力來源，並增設躲避屋和玩具。'
  },
  '💡 건강 이상이 의심되면 <b>전문 수의사와 상담</b>하세요. 입양 직후라면 분양처에도 함께 알리는 것이 초기 대응에 도움이 됩니다.': {
    en: '💡 If you suspect a health problem, <b>consult a veterinarian experienced with exotic pets</b>. If you just brought your dormouse home, also notify the person or organization you got it from.',
    ja: '💡 体調の異変が疑われるときは、<b>エキゾチックアニマルを診られる獣医師に相談</b>してください。お迎え直後であれば、譲り受けた相手にも連絡してください。',
    'zh-cn': '💡 如果怀疑睡鼠身体不适，请<b>咨询能诊治异宠的兽医</b>。如果刚把睡鼠接回家，也请告知原饲主或提供睡鼠的机构。',
    'zh-tw': '💡 如果懷疑睡鼠身體不適，請<b>諮詢能診治特殊寵物的獸醫</b>。如果剛把睡鼠接回家，也請告知原飼主或提供睡鼠的機構。'
  }
};
