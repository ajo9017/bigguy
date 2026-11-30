// 게임 콘텐츠/밸런스 데이터. 새 적·웨이브·능력 추가나 수치 조정은 여기서 한다.
// 거리 단위: 기둥 반지름(arena.radius) 기준 월드 좌표. 시간 단위: 초.
// 넉백은 (knockback * (1 + 피해% / 80) / mass) 로 계산된다. 처치는 오직 낙하로만.
window.GAME_DATA = {
  arena: { radius: 320 },

  // 게임 안 '개선 요청' 채팅이 이슈를 만드는 GitHub 저장소
  // fn: 요청을 GitHub 이슈로 만들어 주는 Supabase Edge Function (supabase/functions/request)
  feedback: { repo: 'ajo9017/bigguy', fn: 'https://dpogvzcepzgjixfitcjm.supabase.co/functions/v1/clever-api' },

  // 전체 랭킹 저장소(Supabase). publishable 키는 공개용이고, 표는 읽기/추가만 허용된다(RLS)
  ranking: { url: 'https://dpogvzcepzgjixfitcjm.supabase.co', key: 'sb_publishable_A83NtpfCdZGCbVG8Q5DOHQ_Et4zovtQ', top: 30 },

  // 모든 적 공격(피해%와 넉백)에 곱해지는 배율
  enemyAttackMul: 1.5,

  player: {
    radius: 34,
    mass: 1.6,
    speed: 230,
    // 공격 하나뿐. 연속 3타째가 강타(finisher)
    attack: { range: 78, arc: 110, damage: 6, knockback: 420, duration: 0.24, active: [0.05, 0.14], comboWindow: 0.45, finisherMul: 2.0, lunge: 70 },
    // 대시 버튼(PC: L / Shift): cooldown초마다 time초 동안 speed로 돌진하고 그동안 무적. 대시 능력(dash_*)이 수치를 바꾼다
    dash: { cooldown: 5, time: 0.18, speed: 1100, inv: 0.1 },
  },

  // behavior: 'walker' = 다가와서 휘두르기, 'charger' = 멀리서 조준 후 돌진
  // 그리기 옵션: horn(뿔), teeth(송곳니), spikes(가시), crown(왕관), square(네모 몸통)
  enemies: {
    grunt: {
      name: '졸개', color: '#e0453a', square: true, radius: 20, mass: 1, speed: 110, behavior: 'walker', score: 100,
      attack: { range: 44, windup: 0.45, recover: 0.6, damage: 8, force: 520 },
    },
    charger: {
      name: '돌격병', color: '#f2a33a', radius: 22, mass: 1.1, speed: 90, behavior: 'charger', score: 150, horn: true,
      attack: { range: 230, windup: 0.7, dashSpeed: 620, dashTime: 0.5, recover: 0.9, damage: 12, force: 760 },
    },
    brute: {
      name: '덩치', color: '#9a6bd6', radius: 32, mass: 3, speed: 65, behavior: 'walker', score: 300, teeth: true,
      attack: { range: 62, windup: 0.8, recover: 1.0, damage: 18, force: 900 },
    },

    // 새 몬스터: 웨이브가 진행되면서 차례로 등장한다 (waves 참고)
    runner: {
      name: '날쌘이', color: '#6fd6c9', radius: 16, mass: 0.7, speed: 190, behavior: 'walker', score: 120,
      attack: { range: 38, windup: 0.3, recover: 0.5, damage: 6, force: 440 },
    },
    tank: {
      name: '철갑병', color: '#8a96a8', radius: 27, mass: 4, speed: 55, behavior: 'walker', score: 350,
      attack: { range: 56, windup: 0.9, recover: 1.1, damage: 14, force: 800 },
    },
    rusher: {
      name: '번개 돌격병', color: '#f2d23a', radius: 20, mass: 0.9, speed: 100, behavior: 'charger', score: 200, horn: true,
      attack: { range: 260, windup: 0.45, dashSpeed: 860, dashTime: 0.45, recover: 0.8, damage: 10, force: 700 },
    },
    spiky: {
      name: '가시돌이', color: '#d6556b', radius: 24, mass: 1.6, speed: 85, behavior: 'walker', score: 260, spikes: true,
      attack: { range: 48, windup: 0.5, recover: 0.7, damage: 11, force: 640 },
    },
    rhino: {
      name: '코뿔소', color: '#9b8f7a', radius: 30, mass: 3.4, speed: 80, behavior: 'charger', score: 400, horn: true,
      attack: { range: 280, windup: 0.9, dashSpeed: 700, dashTime: 0.6, recover: 1.1, damage: 16, force: 1000 },
    },
    ninja: {
      name: '닌자', color: '#4a4a66', radius: 17, mass: 0.8, speed: 150, behavior: 'charger', score: 280,
      attack: { range: 240, windup: 0.4, dashSpeed: 780, dashTime: 0.4, recover: 0.6, damage: 9, force: 640 },
    },
    golem: {
      name: '골렘', color: '#b08a5a', radius: 38, mass: 6, speed: 45, behavior: 'walker', score: 600, teeth: true,
      attack: { range: 70, windup: 1.0, recover: 1.2, damage: 22, force: 1100 },
    },
    hornet: {
      name: '말벌', color: '#ffc21f', radius: 13, mass: 0.5, speed: 220, behavior: 'walker', score: 150,
      attack: { range: 34, windup: 0.25, recover: 0.4, damage: 5, force: 400 },
    },
    ogre: {
      name: '오우거', color: '#5f9c4a', radius: 34, mass: 3.6, speed: 75, behavior: 'walker', score: 650, teeth: true,
      attack: { range: 66, windup: 0.7, recover: 0.9, damage: 20, force: 1000 },
    },
    reaper: {
      name: '저승사자', color: '#7a4fa8', radius: 22, mass: 1.3, speed: 110, behavior: 'charger', score: 700, horn: true,
      attack: { range: 320, windup: 0.5, dashSpeed: 900, dashTime: 0.55, recover: 0.7, damage: 18, force: 950 },
    },

    // 원거리 적 (16웨이브부터). behavior 'shooter' = 거리를 두고 shoot 발사체를 쏜다. zone = 일정 시간마다 플레이어 발밑에 장판(잠시 뒤 폭발)
    mage: {
      name: '마법사', color: '#5a7fd6', radius: 19, mass: 0.9, speed: 85, behavior: 'shooter', score: 450,
      attack: { range: 280, windup: 0.6, recover: 1.3, damage: 9, force: 620 },
      shoot: { speed: 330, radius: 11, color: '#7fb0ff', life: 700 },
    },
    witch: {
      name: '장판 마녀', color: '#b04fa8', radius: 21, mass: 1.1, speed: 70, behavior: 'shooter', score: 650,
      attack: { range: 300, windup: 0.7, recover: 1.5, damage: 9, force: 620 },
      shoot: { speed: 300, radius: 11, color: '#ff7fe0', life: 700 },
      zone: { every: 4.5, radius: 85, windup: 1.1, damage: 14, force: 900, count: 1 },
    },

    // 30웨이브 이후(무한 웨이브)에 섞여 나오는 공격 패턴이 다른 적
    // jumper = 멀리서 점프해 플레이어 자리에 내려찍기(attack.radius 범위), guard = 앞에서 맞으면 넉백·피해 x guard(옆·뒤나 연타로 뚫는다)
    // blink = every초마다 플레이어 등 뒤로 순간이동해서 바로 공격, ghost = 반투명하게 그린다
    frog: {
      name: '점프 개구리', color: '#3fbf6a', radius: 24, mass: 1.6, speed: 70, behavior: 'jumper', score: 500,
      attack: { range: 300, windup: 0.6, jumpTime: 0.7, recover: 0.9, radius: 75, damage: 14, force: 950 },
    },
    guard: {
      name: '방패병', color: '#6b7fa8', radius: 26, mass: 2.4, speed: 70, behavior: 'walker', score: 550, guard: 0.25,
      attack: { range: 56, windup: 0.6, recover: 0.8, damage: 16, force: 900 },
    },
    ghost: {
      name: '유령', color: '#c9d6ff', radius: 20, mass: 1.0, speed: 90, behavior: 'walker', score: 500, ghost: true,
      blink: { every: 4.5, dist: 75 },
      attack: { range: 50, windup: 0.45, recover: 0.7, damage: 14, force: 900 },
    },
    stomper: {
      name: '쿵쿵이', color: '#a85f3a', radius: 30, mass: 3.2, speed: 60, behavior: 'walker', score: 550, teeth: true,
      slam: { every: 3.5, radius: 120, windup: 0.75, damage: 13, force: 900 },
      attack: { range: 60, windup: 0.8, recover: 1.0, damage: 16, force: 900 },
    },

    // 특별한 적 10종 (요청 #64). 18웨이브부터 섞여 나오고 무한 웨이브 pool에도 들어간다
    // web = every초마다 플레이어 쪽 바닥에 거미줄 count개(밟으면 이동속도 x slow, life초 유지), phase = every초마다 time초 무적(맞아도 피해·넉백 없음)
    // anchor = 피해 200%(체력 0)가 되기 전에는 절대 밀리지 않음, fan = 쓰러질 때 부채꼴(spread 라디안)로 투사체 count개
    // pull = every초마다 플레이어를 force로 끌어당김, rage = 피해%가 높을수록 이동속도가 최대 1+rage배, split = 쓰러질 때 그 종류 count마리로 갈라짐
    // shoot.slow = 맞으면 time초간 이동속도 x mul, legs = 거미 다리 그리기
    spider: {
      name: '거미줄 거미', color: '#5b4a6e', radius: 19, mass: 1.0, speed: 95, behavior: 'walker', score: 420, legs: true,
      web: { every: 3.5, radius: 72, life: 9, slow: 0.4, count: 2 },
      attack: { range: 46, windup: 0.5, recover: 0.7, damage: 10, force: 650 },
    },
    phantom: {
      name: '위상술사', color: '#6fa8b8', radius: 21, mass: 1.2, speed: 100, behavior: 'walker', score: 520, ghost: true,
      phase: { every: 10, time: 5 },
      attack: { range: 48, windup: 0.5, recover: 0.8, damage: 12, force: 800 },
    },
    anvil: {
      name: '철옹성', color: '#5d6270', radius: 29, mass: 30, speed: 50, behavior: 'walker', score: 800, anchor: true,
      attack: { range: 60, windup: 0.9, recover: 1.1, damage: 18, force: 950 },
    },
    clown: {
      name: '폭죽 광대', color: '#ff7ab8', radius: 21, mass: 1.0, speed: 105, behavior: 'walker', score: 600,
      fan: { count: 5, spread: 1.0, speed: 340, radius: 11, life: 800, color: '#ffd84a' },
      attack: { range: 46, windup: 0.5, recover: 0.7, damage: 9, force: 620 },
    },
    broodmother: {
      name: '어미 벌레', color: '#8a9a3a', radius: 28, mass: 2.4, speed: 60, behavior: 'walker', score: 700, teeth: true,
      summon: { every: 7, type: 'runner', count: 2 },
      attack: { range: 56, windup: 0.8, recover: 1.0, damage: 14, force: 850 },
    },
    frostmage: {
      name: '서리 마법사', color: '#7fc8e8', radius: 19, mass: 0.9, speed: 85, behavior: 'shooter', score: 600,
      attack: { range: 290, windup: 0.6, recover: 1.3, damage: 7, force: 520 },
      shoot: { speed: 320, radius: 12, color: '#bfe9ff', life: 750, slow: { time: 2.5, mul: 0.45 } },
    },
    magnet: {
      name: '자석 괴물', color: '#c0392b', radius: 25, mass: 2.0, speed: 70, behavior: 'walker', score: 650, horn: true,
      pull: { every: 6, force: 650 },
      attack: { range: 54, windup: 0.7, recover: 0.9, damage: 14, force: 900 },
    },
    enraged: {
      name: '분노 곰', color: '#a0522d', radius: 27, mass: 2.2, speed: 70, behavior: 'walker', score: 650, teeth: true, rage: 1.6,
      attack: { range: 54, windup: 0.6, recover: 0.8, damage: 14, force: 900 },
    },
    splitter: {
      name: '분열 슬라임', color: '#58c46a', radius: 26, mass: 1.8, speed: 80, behavior: 'walker', score: 550, split: { type: 'splitling', count: 2 },
      attack: { range: 50, windup: 0.5, recover: 0.8, damage: 12, force: 750 },
    },
    splitling: {
      name: '꼬마 슬라임', color: '#8be09a', radius: 15, mass: 0.7, speed: 150, behavior: 'walker', score: 100,
      attack: { range: 36, windup: 0.3, recover: 0.5, damage: 6, force: 450 },
    },
    bomber: {
      name: '장판 폭격병', color: '#e0833a', radius: 20, mass: 1.1, speed: 90, behavior: 'walker', score: 650,
      zone: { every: 2.6, radius: 62, windup: 1.0, damage: 13, force: 850, count: 3 },
      attack: { range: 46, windup: 0.5, recover: 0.8, damage: 11, force: 700 },
    },

    // 보스: 5웨이브마다 하나씩, 스테이지별로 고정된 순서(stages[].bosses)로 나온다. boss: true. (stages 값은 예전 무작위 보스용으로 지금은 쓰지 않는다)
    // slam = 일정 시간마다 내려찍기(범위 안 땅 위의 플레이어를 날림), summon = 일정 시간마다 부하 소환
    boss_king: {
      stages: [5, 15],
      name: '왕졸개', color: '#4fae3f', radius: 46, mass: 8, speed: 70, behavior: 'walker', score: 2000, boss: true, crown: true,
      attack: { range: 80, windup: 0.8, recover: 0.9, damage: 22, force: 1120 },
      summon: { every: 6, type: 'grunt', count: 2 },
    },
    boss_rhino: {
      stages: [5, 20],
      name: '철벽 대왕 코뿔소', color: '#7d7d8c', radius: 50, mass: 11, speed: 70, behavior: 'charger', score: 3000, boss: true, horn: true,
      attack: { range: 340, windup: 0.9, dashSpeed: 820, dashTime: 0.8, recover: 1.0, damage: 26, force: 1400 },
    },
    boss_quake: {
      stages: [10, 25],
      name: '지진 거인', color: '#b5733a', radius: 54, mass: 12, speed: 55, behavior: 'walker', score: 4000, boss: true, teeth: true,
      attack: { range: 88, windup: 0.9, recover: 1.0, damage: 26, force: 1344 },
      slam: { every: 5, radius: 190, windup: 1.0, damage: 24, force: 1232 },
    },
    boss_storm: {
      stages: [15, 30],
      name: '질풍 닌자왕', color: '#33334f', radius: 36, mass: 6, speed: 130, behavior: 'charger', score: 5000, boss: true, crown: true,
      attack: { range: 300, windup: 0.5, dashSpeed: 1000, dashTime: 0.6, recover: 0.5, damage: 19, force: 1232 },
      summon: { every: 6, type: 'ninja', count: 2 },
      zone: { every: 4, radius: 95, windup: 1.0, damage: 19, force: 1120, count: 2 },
    },
    boss_ogre: {
      stages: [20, 30],
      name: '대왕 오우거', color: '#3f8a3a', radius: 56, mass: 13, speed: 70, behavior: 'walker', score: 6000, boss: true, teeth: true, crown: true,
      attack: { range: 92, windup: 0.7, recover: 0.8, damage: 30, force: 1456 },
      slam: { every: 4, radius: 210, windup: 0.9, damage: 26, force: 1344 },
      summon: { every: 8, type: 'ogre', count: 1 },
    },
    boss_reaper: {
      stages: [25, 30],
      name: '기둥의 파괴신', color: '#8a2fb0', radius: 52, mass: 14, speed: 90, behavior: 'charger', score: 9000, boss: true, horn: true, crown: true, spikes: true,
      attack: { range: 360, windup: 0.6, dashSpeed: 1050, dashTime: 0.7, recover: 0.7, damage: 34, force: 1624 },
      slam: { every: 4, radius: 230, windup: 0.8, damage: 30, force: 1456 },
      summon: { every: 7, type: 'reaper', count: 1 },
      zone: { every: 3, radius: 105, windup: 0.9, damage: 22, force: 1232, count: 3 },
    },
    // 장판형 보스: zone = 플레이어 발밑에 장판을 여러 개 깐다
    boss_witch: {
      stages: [5, 20],
      name: '장판 마녀왕', color: '#a03a98', radius: 40, mass: 7, speed: 75, behavior: 'walker', score: 2500, boss: true, crown: true,
      attack: { range: 76, windup: 0.8, recover: 0.9, damage: 20, force: 1050 },
      zone: { every: 1.75, radius: 90, windup: 1.1, damage: 17, force: 1000, count: 2 },
      summon: { every: 8, type: 'runner', count: 2 },
    },
    boss_inferno: {
      stages: [15, 30],
      name: '불바다 군주', color: '#d9532a', radius: 48, mass: 10, speed: 80, behavior: 'charger', score: 5500, boss: true, horn: true, spikes: true,
      attack: { range: 330, windup: 0.7, dashSpeed: 900, dashTime: 0.7, recover: 0.8, damage: 26, force: 1300 },
      zone: { every: 1.4, radius: 100, windup: 1.0, damage: 20, force: 1150, count: 3 },
    },
    // 상급 보스: 후반 웨이브에 나오는 더 어려운 보스
    boss_titan: {
      stages: [20, 30],
      name: '강철 거신', color: '#5d6b7a', radius: 60, mass: 16, speed: 75, behavior: 'walker', score: 8000, boss: true, teeth: true, crown: true,
      attack: { range: 100, windup: 0.6, recover: 0.7, damage: 34, force: 1680 },
      slam: { every: 3.2, radius: 240, windup: 0.8, damage: 30, force: 1500 },
      summon: { every: 7, type: 'golem', count: 2 },
    },
    boss_blade: {
      stages: [20, 30],
      name: '칼날 폭풍왕', color: '#2f6f8f', radius: 38, mass: 8, speed: 150, behavior: 'charger', score: 8500, boss: true, crown: true, spikes: true,
      attack: { range: 340, windup: 0.4, dashSpeed: 1150, dashTime: 0.6, recover: 0.4, damage: 24, force: 1450 },
      summon: { every: 5, type: 'ninja', count: 3 },
      zone: { every: 2.2, radius: 100, windup: 0.9, damage: 22, force: 1250, count: 3 },
    },
    boss_volcano: {
      stages: [25, 30],
      name: '화산 폭군', color: '#b8321a', radius: 56, mass: 15, speed: 85, behavior: 'charger', score: 9500, boss: true, horn: true, spikes: true,
      attack: { range: 360, windup: 0.55, dashSpeed: 1100, dashTime: 0.7, recover: 0.6, damage: 34, force: 1700 },
      slam: { every: 3.5, radius: 240, windup: 0.8, damage: 30, force: 1500 },
      zone: { every: 1.6, radius: 110, windup: 0.9, damage: 24, force: 1300, count: 4 },
    },
    boss_void: {
      stages: [25, 30],
      name: '심연의 군주', color: '#3b2a6b', radius: 48, mass: 12, speed: 100, behavior: 'walker', score: 10000, boss: true, crown: true, spikes: true,
      attack: { range: 90, windup: 0.5, recover: 0.6, damage: 30, force: 1600 },
      zone: { every: 1.3, radius: 105, windup: 0.9, damage: 24, force: 1300, count: 4 },
      summon: { every: 6, type: 'mage', count: 2 },
    },
    boss_doom: {
      stages: [30, 30],
      name: '종말의 대왕', color: '#1c1c24', radius: 62, mass: 18, speed: 100, behavior: 'charger', score: 14000, boss: true, horn: true, crown: true, teeth: true, spikes: true,
      attack: { range: 380, windup: 0.5, dashSpeed: 1200, dashTime: 0.7, recover: 0.5, damage: 38, force: 1850 },
      slam: { every: 3, radius: 260, windup: 0.75, damage: 34, force: 1650 },
      summon: { every: 6, type: 'reaper', count: 1 },
      zone: { every: 1.8, radius: 115, windup: 0.85, damage: 26, force: 1400, count: 4 },
    },
  },

  // 웨이브 클리어 때 3개 중 하나를 고르는 특수능력. 최대 레벨은 abilityMaxLevel(능력별 max로 덮어쓸 수 있음).
  // lv[n]은 레벨 n+1일 때의 값이고, desc는 그 값을 받아 설명을 만든다. 효과 구현은 game.js에서 id로 찾는다.
  // lv 배열 다음 레벨부터는 마지막 한 단계 변화량 x abilityGrow(능력별 grow)씩 계속 변하고, cap에서 멈춘다(넘으면 안 되는 한계값)
  // melee: true = 근접 공격에서만 효과가 있는 능력(원거리 캐릭터 선택지에서 제외)
  abilityMaxLevel: 20,
  abilityGrow: 0.5,
  // 전용 능력(only)이 선택지에 뜰 확률 배율, 전용 능력 레벨 합이 from을 넘으면 레벨마다 공격 넉백 +pct% (시너지)
  onlyWeight: 1.5,
  onlySynergy: { from: 4, pct: 2 },
  abilities: [
    { id: 'iron_fist',   icon: '👊', name: '강철 주먹',   lv: [1.2, 1.4, 1.65],  desc: v => `공격 넉백 x${v}` },
    { id: 'pump',        icon: '💪', name: '근육 펌핑',   lv: [1.3, 1.6, 2.0],   desc: v => `공격으로 올리는 피해% x${v}` },
    { id: 'heavy',       icon: '🪨', name: '묵직한 몸',   lv: [1.25, 1.5, 1.8],  desc: v => `몸무게 x${v} (덜 날아감)` },
    { id: 'quick_feet',  icon: '👟', name: '날쌘 발',     cap: 2.2, lv: [1.12, 1.24, 1.36], desc: v => `이동 속도 x${v}` },
    { id: 'long_reach',  icon: '🦍', name: '긴 팔',       cap: 2.5, lv: [1.15, 1.3, 1.45], desc: v => `공격 사거리 x${v}` },
    { id: 'wide_swing', melee: true,  icon: '🌀', name: '넓은 스윙',   cap: 250, lv: [30, 60, 90],      desc: v => `공격 범위 각도 +${v}°` },
    { id: 'rapid',       icon: '⚡', name: '연타',        cap: 2.5, lv: [1.15, 1.3, 1.45], desc: v => `공격 속도 x${v}` },
    { id: 'tough',       icon: '🛡️', name: '맷집',        cap: 0.3, lv: [0.85, 0.72, 0.6], desc: v => `받는 피해% x${v}` },
    { id: 'grip',        icon: '🦶', name: '발끝 버티기', cap: 0.25, lv: [0.8, 0.65, 0.5],  desc: v => `가장자리 근처에서 받는 넉백 x${v}` },
    { id: 'recovery',    icon: '🍙', name: '주먹밥',      cap: 45, lv: [7, 12, 17],       desc: v => `웨이브 클리어 때마다 피해% -${v} (선택 즉시도 회복)` },
    { id: 'cyclone', melee: true, not: ['general'],     icon: '🌪️', name: '회오리 펀치', cap: 2, lv: [1, 1.15, 1.3],    desc: v => v > 1 ? `3타째가 360° 회전 공격 (범위 x${v})` : '3타째가 360° 회전 공격' },
    { id: 'shockwave', melee: true,   icon: '💥', name: '충격파',      cap: 320, lv: [120, 150, 185],   desc: v => `3타째 끝에 반경 ${v} 충격파` },
    { id: 'counter',     icon: '🔥', name: '분노 반격',   lv: [500, 700, 900],   desc: v => `맞으면 주변 적을 날려버림 (힘 ${v})` },
    { id: 'thorns',      icon: '🌵', name: '가시 근육',   lv: [8, 14, 20],       desc: v => `나를 때린 적 피해% +${v}, 튕겨냄` },
    { id: 'bowling',     icon: '🎳', name: '볼링',        lv: [1.4, 1.8, 2.2],   desc: v => `날아간 적끼리 부딪힐 때 충격 x${v}` },
    { id: 'bounty',      icon: '💰', name: '현상금',      lv: [1.25, 1.5, 2.0],  desc: v => `낙하 처치 점수 x${v}` },
    { id: 'intimidate',  icon: '😠', name: '위압감',      cap: 2.5, lv: [1.2, 1.4, 1.6],   desc: v => `적의 공격 준비 시간 x${v}` },
    { id: 'roar',        icon: '📣', name: '기합',        cap: 2, lv: [8, 6, 4.5],       desc: v => `${v}초마다 기합으로 주변 적을 밀어냄` },
    { id: 'adrenaline',  icon: '❤️‍🔥', name: '아드레날린', cap: 25, lv: [2, 6, 10],        desc: v => `적이 떨어질 때마다 체력회복 +${v}%` },
    { id: 'second_wind', icon: '🪽', name: '낙법',        max: 6, grow: 1, lv: [1, 2, 3],         desc: v => `떨어져도 기둥으로 복귀 (총 ${v}회)` },
    // every초마다 lv초 동안 몸집이 scale배: 사거리, 넉백, 몸무게도 같은 배율로 커진다
    { id: 'giant',       icon: '🗿', name: '거대화',      max: 5, cap: 13, lv: [4, 6, 8], every: 15, scale: 1.6, desc: v => `15초마다 ${v}초간 거대화 (크기·힘·무게 x1.6)` },
    // 특별 능력: 효과는 game.js에서 id로 읽는다
    { id: 'vampire',     icon: '🧛', name: '흡혈',        cap: 0.5, lv: [0.1, 0.2, 0.3],         desc: v => `공격이 적중할 때마다 체력 회복 +${v}%` },
    { id: 'execute',     icon: '🎯', name: '마무리 일격', lv: [1.3, 1.6, 2.0],   desc: v => `피해% 100 이상인 적에게 넉백 x${v}` },
    { id: 'lunge', melee: true,       icon: '🚀', name: '돌격 펀치',   cap: 6, lv: [1.8, 2.6, 3.4],   desc: v => `공격할 때 앞으로 나가는 거리 x${v}` },
    { id: 'berserk',     icon: '🩸', name: '광전사',      lv: [0.3, 0.5, 0.8],   desc: v => `내 피해%가 높을수록 넉백 증가 (100%당 +${Math.round(v * 100)}%)` },
    { id: 'dodge',       icon: '🥷', name: '회피 본능',   cap: 2.5, lv: [0.8, 1.1, 1.5],   desc: v => `맞은 뒤 무적 시간 ${v}초` },
    { id: 'meat_lover',  icon: '🍖', name: '고기 사랑',   lv: [1.5, 2, 2.5],     desc: v => `회복 고기 효과 x${v}` },
    { id: 'stun',        icon: '💫', name: '기절 타격',   cap: 4, lv: [1.4, 1.8, 2.2],   desc: v => `맞은 적의 경직 시간 x${v}` },
    { id: 'chain',       icon: '🔗', name: '연쇄 유지',   cap: 6, lv: [1.6, 2.2, 3],     desc: v => `낙하 연쇄 점수 유지 시간 ${v}초` },
    { id: 'last_stand',  icon: '🧗', name: '배수진',      lv: [1.3, 1.6, 2.0],   desc: v => `기둥 가장자리 근처에서 공격 넉백 x${v}` },
    { id: 'shield',      icon: '🔮', name: '방패막',      cap: 2.5, lv: [14, 10, 7],       desc: v => `${v}초마다 첫 공격 한 번을 막아줌` },
    // 대시 능력: 대시 버튼은 처음부터 있고, 이 능력들이 대시를 강화한다
    { id: 'dash_cool',   icon: '⏱️', name: '대시 재충전', cap: 0.35, lv: [0.8, 0.65, 0.5], desc: v => `대시 쿨타임 x${v}` },
    { id: 'dash_far',    icon: '🏃', name: '멀리 대시',   cap: 2.6, lv: [1.25, 1.5, 1.8], desc: v => `대시 거리 x${v}` },
    { id: 'dash_ghost',  icon: '👻', name: '잔상 대시',   cap: 1.6, lv: [0.4, 0.7, 1.0],  desc: v => `대시 후 무적 시간 +${v}초` },
    { id: 'dash_ram',    icon: '🐗', name: '돌진 박치기', cap: 1400, lv: [450, 600, 780], desc: v => `대시로 부딪힌 적을 날려버림 (힘 ${v})` },
    { id: 'dash_quake',  icon: '🌋', name: '착지 충격',   cap: 300, lv: [100, 130, 165], desc: v => `대시가 끝나면 반경 ${v} 충격파` },
    // 속성 공격: 내 공격이 적중할 때 붙는 추가 효과
    { id: 'fire_fist',   icon: '🔥', name: '불꽃 주먹',   cap: 30, lv: [4, 7, 10],        desc: v => `공격에 맞은 적이 3초간 불타 초당 피해% +${v}` },
    { id: 'frost',       icon: '❄️', name: '얼음 타격',   cap: 2.5, lv: [0.5, 0.8, 1.1],   desc: v => `공격에 맞은 적이 ${v}초간 얼어붙음 (보스는 절반)` },
    { id: 'spark',       icon: '⚡', name: '번개 타격',   cap: 40, lv: [8, 13, 18],       desc: v => `공격 적중 시 주변 적 둘에게 번개가 튀어 피해% +${v}` },
    // 특별 스킬 10종: every초마다 저절로 발동하거나(바위, 분신, 유령화, 운석, 시간 정지, 지진, 대포) 공격에 붙는다(배쉬, 치명타, 복수)
    { id: 'rock_roll',   icon: '🪨', name: '바위 굴리기', cap: 2400, every: 8, lv: [700, 900, 1150], desc: v => `8초마다 앞으로 큰 바위를 굴려 적을 날림 (힘 ${v})` },
    { id: 'clone',       icon: '👥', name: '분신술',      cap: 42, every: 14, lv: [12, 18, 24], desc: v => `14초마다 ${v}초간 분신이 나타나 내 움직임과 공격을 1초 늦게 따라 함` },
    { id: 'ghost',       icon: '🫥', name: '유령화',      cap: 6, every: 12, lv: [1.5, 2.2, 3], desc: v => `12초마다 ${v}초간 유령이 되어 공격을 받지 않고 적을 통과함` },
    { id: 'bash',        icon: '🔨', name: '배쉬',        cap: 0.6, lv: [0.12, 0.18, 0.25], desc: v => `공격이 ${Math.round(v * 100)}% 확률로 강한 범위 밀치기가 됨` },
    { id: 'meteor',      icon: '☄️', name: '운석 소환',   cap: 10, every: 10, lv: [2, 3, 4], desc: v => `10초마다 운석 ${v}개가 적 위로 떨어짐` },
    { id: 'time_stop',   icon: '⏳', name: '시간 정지',   cap: 5, every: 16, lv: [1.5, 2, 2.5], desc: v => `16초마다 모든 적이 ${v}초간 멈춤 (보스는 절반)` },
    { id: 'crit',        icon: '🎲', name: '치명타',      cap: 0.6, lv: [0.15, 0.22, 0.3], desc: v => `공격이 ${Math.round(v * 100)}% 확률로 넉백 x2.5` },
    { id: 'stomp',       icon: '🦶', name: '대지진',      cap: 450, every: 22, lv: [200, 250, 300], desc: v => `22초마다 발을 굴러 반경 ${v} 안의 적을 날림` },
    { id: 'cannon',      icon: '💣', name: '대포',        cap: 220, every: 7, lv: [90, 115, 140], desc: v => `7초마다 가까운 적에게 폭탄을 쏨 (폭발 반경 ${v})` },
    { id: 'skill_cool', icon: '🕒', name: '쿨타임 감소', cap: 0.4, lv: [0.85, 0.72, 0.6], desc: v => `몇 초마다 발동하는 능력(기합, 방패막, 거대화, 재생, 특별 스킬)의 쿨타임 x${v}` },
    { id: 'revenge',     icon: '⚔️', name: '복수',        cap: 5, lv: [1.5, 2, 2.6], desc: v => `맞은 뒤 4초간 공격 넉백 x${v}` },
    { id: 'regen',       icon: '🌿', name: '재생',       cap: 1.2, lv: [0.1, 0.2, 0.3],     desc: v => `5초마다 체력회복 +${+(v * 5).toFixed(2)}%` },

    // 캐릭터 전용 능력(only = 캐릭터 id): 그 캐릭터를 고른 판에서만 선택지에 나온다. 캐릭터마다 5종, 최대 Lv6
    // 빅가이
    { only: 'bigguy', id: 'b_fireworks', max: 6, cap: 220, icon: '🎆', name: '축제 폭죽',   lv: [70, 90, 110],     desc: v => `3타째가 적중하면 그 자리에서 폭죽이 터져 반경 ${v} 안을 밀어냄` },
    { only: 'bigguy', id: 'b_belly',     max: 6, cap: 0.4, icon: '🍺', name: '든든한 뱃살', lv: [0.9, 0.8, 0.7],   desc: v => `받는 넉백 x${v}` },
    { only: 'bigguy', id: 'b_headband',  max: 6, cap: 2, icon: '🎌', name: '필승 머리띠', lv: [1.2, 1.4, 1.6],   desc: v => `내 피해%가 50 이상이면 공격 속도 x${v}` },
    { only: 'bigguy', id: 'b_festival',  max: 6, cap: 20, icon: '🎉', name: '축제 열기',   lv: [4, 7, 10],        desc: v => `낙하 연쇄 1회마다 공격 넉백 +${v}% (최대 10연쇄)` },
    { only: 'bigguy', id: 'b_cheer',     max: 6, cap: 12, icon: '👏', name: '관중 환호',   lv: [2, 4, 6],         desc: v => `3연쇄 이상일 때 적이 떨어지면 체력회복 +${v}%` },
    // 쾌속 닌자
    { only: 'ninja', id: 'n_shuriken', max: 6, cap: 7, icon: '🌟', name: '수리검',     lv: [2, 3, 4],         desc: v => `3타째에 수리검 ${v}개를 부채꼴로 던짐` },
    { only: 'ninja', id: 'n_smoke',    max: 6, cap: 2.2, icon: '💨', name: '연막탄',     lv: [0.8, 1.1, 1.4],   desc: v => `대시를 시작하면 주변 적이 ${v}초간 멈춤 (보스는 절반)` },
    { only: 'ninja', id: 'n_shadow',   max: 6, cap: 45, icon: '🌑', name: '그림자 베기', lv: [8, 13, 18],       desc: v => `대시로 스친 적 피해% +${v}` },
    { only: 'ninja', id: 'n_backstab', max: 6, cap: 3.5, icon: '🗡️', name: '암습',       lv: [1.4, 1.8, 2.2],   desc: v => `등을 돌린 적을 때리면 넉백 x${v}` },
    { only: 'ninja', id: 'n_swift',    max: 6, cap: 3, icon: '🌀', name: '질풍 보법',   lv: [1.5, 2, 2.5],     desc: v => `공격하는 동안 이동 속도 x${v}` },
    // 스모 장사
    { only: 'sumo', id: 's_quake',  max: 6, cap: 330, icon: '🦶', name: '사로 굴리기', lv: [40, 60, 80],      desc: v => `3타째 발구르기 반경 +${v}` },
    { only: 'sumo', id: 's_salt',   max: 6, cap: 1.6, icon: '🧂', name: '소금 뿌리기', lv: [0.3, 0.5, 0.7],   desc: v => `3타째에 맞은 적이 ${v}초 더 굳음` },
    { only: 'sumo', id: 's_shout',  max: 6, cap: 300, icon: '📣', name: '시코 기합',   lv: [110, 140, 170],   desc: v => `3타째를 휘두를 때 반경 ${v} 안의 적을 밀어냄` },
    { only: 'sumo', id: 's_dohyo',  max: 6, cap: 1.5, icon: '🏟️', name: '도효 버티기', lv: [0.2, 0.35, 0.5],  desc: v => `내 피해%가 높을수록 몸무게 증가 (100%당 +${Math.round(v * 100)}%)` },
    { only: 'sumo', id: 's_stance', max: 6, cap: 0.35, icon: '🤼', name: '중심 낮추기', lv: [0.85, 0.7, 0.6],  desc: v => `공격하는 동안 받는 넉백 x${v}` },
    // 복서
    { only: 'boxer', id: 'x_jab',    max: 6, cap: 2.2, icon: '🥊', name: '잽 연타',    lv: [1.2, 1.4, 1.6],   desc: v => `1~2타째 공격 속도 x${v}` },
    { only: 'boxer', id: 'x_hook',   max: 6, cap: 3, icon: '💫', name: '필살 훅',    lv: [1.3, 1.6, 1.9],   desc: v => `3타째 넉백 x${v}` },
    { only: 'boxer', id: 'x_dizzy',  max: 6, cap: 3, icon: '😵', name: '다운 펀치',  lv: [1.3, 1.6, 1.9],   desc: v => `1~2타째에 맞은 적의 경직 x${v}` },
    { only: 'boxer', id: 'x_weave',  max: 6, cap: 0.3, icon: '🪢', name: '위빙',       lv: [0.8, 0.65, 0.5],  desc: v => `공격하는 동안 받는 피해% x${v}` },
    { only: 'boxer', id: 'x_counter', max: 6, cap: 2.5, icon: '⚔️', name: '카운터 펀치', lv: [1.3, 1.5, 1.7],  desc: v => `맞은 뒤 4초간 공격 속도 x${v}` },
    // 창술 장군
    { only: 'general', id: 'g_tip',     max: 6, cap: 3, icon: '🔱', name: '창끝 타격', lv: [1.3, 1.6, 1.9],   desc: v => `사거리 끝자락에 맞은 적 넉백 x${v}` },
    { only: 'general', id: 'g_sweep',   max: 6, cap: 1.8, icon: '🏇', name: '휘둘러 치기', lv: [1.15, 1.3, 1.45], desc: v => `3타째 사거리 x${v}` },
    { only: 'general', id: 'g_first',   max: 6, cap: 3, icon: '📜', name: '선제 일격', lv: [1.3, 1.6, 1.9],   desc: v => `피해% 30 미만인 적에게 넉백 x${v}` },
    { only: 'general', id: 'g_javelin', max: 6, cap: 1600, icon: '🏹', name: '투창',     lv: [450, 600, 750],   desc: v => `3타째에 관통하는 창을 앞으로 던짐 (힘 ${v})` },
    { only: 'general', id: 'g_drill',   max: 6, cap: 2.5, icon: '🎖️', name: '병영 훈련', lv: [1.3, 1.6, 1.9],  desc: v => `3타째 공격 속도 x${v}` },
    // 프로 레슬러
    { only: 'wrestler', id: 'w_rope',     max: 6, cap: 3.5, icon: '🤼', name: '로프 반동',   lv: [1.3, 1.6, 1.9],   desc: v => `3타째 돌진 거리 x${v}` },
    { only: 'wrestler', id: 'w_lariat',   max: 6, cap: 260, icon: '🔄', name: '래리어트',   lv: [30, 55, 80],      desc: v => `3타째 공격 범위 각도 +${v}°` },
    { only: 'wrestler', id: 'w_pose',     max: 6, cap: 4, icon: '💪', name: '승리 포즈',   lv: [1.6, 2, 2.4],     desc: v => `1.5초 가만히 서 있다가 치는 첫 공격 넉백 x${v}` },
    { only: 'wrestler', id: 'w_spirit',   max: 6, cap: 3, icon: '🏆', name: '챔피언 투혼', lv: [1.3, 1.6, 1.9],   desc: v => `피해% 100 이상인 적을 때릴 때 넉백 x${v}` },
    { only: 'wrestler', id: 'w_headlock', max: 6, cap: 2.5, icon: '🔒', name: '헤드락',      lv: [0.5, 0.8, 1.1],   desc: v => `3타째에 맞은 적이 ${v}초간 꼼짝 못함 (보스는 절반)` },
    // 불꽃 요리사
    { only: 'chef', id: 'c_flame', max: 6, cap: 30, icon: '🔥', name: '센 불',     lv: [4, 7, 10],        desc: v => `3타째가 붙이는 불의 초당 피해% +${v}` },
    { only: 'chef', id: 'c_pan',   max: 6, cap: 3, icon: '🍳', name: '달군 프라이팬', lv: [1.3, 1.6, 1.9],  desc: v => `불타는 적을 때리면 넉백 x${v}` },
    { only: 'chef', id: 'c_spice', max: 6, cap: 6, icon: '🌶️', name: '매운 양념', lv: [1, 2, 3],         desc: v => `3타째가 붙이는 불이 ${v}초 더 오래 탐` },
    { only: 'chef', id: 'c_taste', max: 6, cap: 15, icon: '😋', name: '불맛 시식', lv: [4, 7, 10],        desc: v => `불타는 적이 떨어지면 체력회복 +${v}%` },
    { only: 'chef', id: 'c_flambe', max: 6, cap: 300, icon: '🍷', name: '플랑베',   lv: [110, 140, 170],   desc: v => `3타째를 치면 반경 ${v} 안의 적에게 불이 붙음` },
    // 마법사
    { only: 'wizard', id: 'm_boom',  max: 6, cap: 260, icon: '💥', name: '폭발 확대', lv: [30, 55, 80],      desc: v => `폭발 구슬 폭발 반경 +${v}` },
    { only: 'wizard', id: 'm_split', max: 3, cap: 4, grow: 1, icon: '🔮', name: '구슬 분열', lv: [1, 2, 3], desc: v => `폭발 구슬이 ${v}개 더 나감 (부채꼴)` },
    { only: 'wizard', id: 'm_curse', max: 6, cap: 60, icon: '☠️', name: '저주',      lv: [8, 14, 20],       desc: v => `폭발에 휘말린 적 피해% +${v}` },
    { only: 'wizard', id: 'm_ward',  max: 6, cap: 2, icon: '🛡️', name: '마나 방벽', lv: [0.5, 0.8, 1.1],   desc: v => `폭발 구슬을 쏜 뒤 ${v}초간 무적` },
    { only: 'wizard', id: 'm_bounce', max: 3, cap: 4, grow: 1, icon: '🪩', name: '튕기는 구슬', lv: [1, 2, 3],     desc: v => `폭발 구슬이 터진 뒤 근처 다른 적에게 ${v}번 튕겨 다시 터짐` },
    { only: 'wizard', id: 'm_flow', max: 2, grow: 1, icon: '🌀', name: '마력 순환', lv: [1, 2],            desc: v => `${v}타 일찍 구슬을 쏨 (5타째 → ${5 - v}타째)` },
    // 군인
    { only: 'soldier', id: 'so_snipe',   max: 6, cap: 3.5, icon: '🎯', name: '저격 숙련', lv: [1.3, 1.6, 1.9], desc: v => `저격탄 넉백 x${v}` },
    { only: 'soldier', id: 'so_burst',   max: 3, cap: 4, grow: 1, icon: '🔫', name: '점사',      lv: [1, 2, 3],       desc: v => `저격탄이 ${v}발 더 나감 (부채꼴)` },
    { only: 'soldier', id: 'so_grenade', max: 6, cap: 220, icon: '💣', name: '유탄',      lv: [70, 90, 110],   desc: v => `저격탄이 맞은 곳에서 터져 반경 ${v}를 밀어냄` },
    { only: 'soldier', id: 'so_pierce',  max: 1, icon: '🔩', name: '철갑탄',    lv: [1],             desc: v => '저격탄이 적을 관통함' },
    { only: 'soldier', id: 'so_flow',    max: 2, grow: 1, icon: '🧰', name: '탄창 교체', lv: [1, 2],          desc: v => `${v}타 일찍 사격함 (5타째 → ${5 - v}타째)` },
    // 궁수
    { only: 'archer', id: 'ar_power',  max: 6, cap: 3.5, icon: '🏹', name: '강궁 단련', lv: [1.3, 1.6, 1.9], desc: v => `강궁 화살 넉백 x${v}` },
    { only: 'archer', id: 'ar_multi',  max: 3, cap: 4, grow: 1, icon: '🎯', name: '다발 사격', lv: [1, 2, 3],       desc: v => `강궁 화살이 ${v}발 더 나감 (부채꼴)` },
    { only: 'archer', id: 'ar_fire',   max: 6, cap: 30, icon: '🔥', name: '불화살',    lv: [5, 8, 11],      desc: v => `강궁 화살에 맞은 적이 3초간 불타 초당 피해% +${v}` },
    { only: 'archer', id: 'ar_pierce', max: 1, icon: '🪶', name: '관통 화살', lv: [1],             desc: v => '강궁 화살이 적을 관통함' },
    { only: 'archer', id: 'ar_flow',   max: 2, grow: 1, icon: '🌲', name: '속사',      lv: [1, 2],          desc: v => `${v}타 일찍 화살을 쏨 (5타째 → ${5 - v}타째)` },
    // 2차 전용 능력 (개성 + 시너지: 전용 능력 레벨 합이 onlySynergy.from을 넘으면 공격 넉백 보너스)
    { only: 'bigguy', id: 'b_encore', max: 6, cap: 3, icon: '🎤', name: '앵콜 무대', lv: [1.3, 1.6, 1.9], desc: v => `내 피해%가 20 미만일 때 공격 넉백 x${v}` },
    { only: 'ninja', id: 'n_blur', max: 6, cap: 3.5, icon: '🌫️', name: '잔상 돌진', lv: [1.3, 1.6, 1.9], desc: v => `대시하는 동안 때리면 넉백 x${v}` },
    { only: 'sumo', id: 's_thrust', max: 6, cap: 2.5, icon: '🙌', name: '장대 밀기', lv: [1.2, 1.4, 1.6], desc: v => `3타째 넉백 x${v}` },
    { only: 'general', id: 'g_charge', max: 6, cap: 2.5, icon: '🐎', name: '기마 돌격', lv: [1.2, 1.4, 1.6], desc: v => `피해% 60 이상인 적에게 넉백 x${v}` },
    { only: 'wrestler', id: 'w_comeback', max: 6, cap: 2.5, icon: '🔥', name: '역전의 기세', lv: [1.2, 1.4, 1.6], desc: v => `내 피해%가 60 이상이면 공격 넉백 x${v}` },
    { only: 'chef', id: 'c_sear', max: 6, cap: 3.5, icon: '🥩', name: '시어링', lv: [1.3, 1.6, 1.9], desc: v => `불타는 적에게 3타째를 치면 넉백 x${v}` },
    // 부채 무희
    { only: 'dancer', id: 'd_bigfan', max: 6, cap: 2.2, icon: '🪭', name: '큰 부채',     lv: [1.15, 1.3, 1.45], desc: v => `부채 공격 범위 x${v}` },
    { only: 'dancer', id: 'd_whirl',  max: 6, cap: 3,   icon: '🌀', name: '회오리 춤',   lv: [1.25, 1.5, 1.75], desc: v => `3타째 회오리 넉백 x${v}` },
    { only: 'dancer', id: 'd_petal',  max: 6, cap: 260, icon: '🌸', name: '꽃잎 바람',   lv: [110, 140, 170],   desc: v => `3타째에 꽃잎이 흩날려 반경 ${v} 안의 적을 밀어냄` },
    { only: 'dancer', id: 'd_step',   max: 6, cap: 2.85, icon: '🩰', name: '무희의 스텝', lv: [1.6, 2.2, 2.8],   desc: v => `공격하는 동안 이동 속도 x${v} (덜 느려짐)` },
    { only: 'dancer', id: 'd_charm',  max: 6, cap: 3,   icon: '💋', name: '매혹',        lv: [1.25, 1.5, 1.75], desc: v => `부채에 맞은 적의 경직 시간 x${v}` },
    { only: 'dancer', id: 'd_grace',  max: 6, cap: 0.35, icon: '🦢', name: '우아한 몸짓', lv: [0.85, 0.72, 0.6], desc: v => `공격하는 동안 받는 넉백 x${v}` },
  ],

  // 캐릭터 11종(근접 8 + 원거리 3). 빅가이 말고는 성장 트리(tree)의 캐릭터 노드를 사야 쓸 수 있다. skill = 시작할 때 Lv1로 가지고 시작하는 능력 id (abilities 참고).
  // attack = 기본 공격 수치를 덮어씀(player.attack 기준), mass/speed = 몸무게/이동속도 배율.
  // look = 외형(skin 피부, coat 겉옷, trim 깃/띠, shorts 바지, sock 양말, hair 머리색, band 머리띠, glove 주먹 색, mark 등 글자)
  //   + 장식: hat('toque' 요리사모, 'pirate' 해적모자, 'topknot' 상투, 'ears' 뾰족귀, 'wizard' 마법사 모자, 'helmet' 철모, 'hood' 후드), mask(복면), beard(수염), fangs(송곳니), cape(망토), bald(민머리), shades(선글라스)
  characters: [
    { id: 'bigguy', name: '빅가이', skill: null, desc: '축제를 사랑하는 근육질 아저씨. 균형 잡힌 기본 캐릭터.',
      look: {} },
    { id: 'ninja', name: '쾌속 닌자', skill: 'quick_feet', speed: 1.05, dashCool: 0.6, desc: '그림자처럼 빠르다. 대시 쿨타임이 짧고, 3타째는 번개처럼 파고들어 벤다.',
      attack: { range: 70, damage: 5, knockback: 360, duration: 0.19, active: [0.03, 0.1], comboWindow: 0.4, finisherMul: 2.3, lunge: 100, finLunge: 2.2 },
      look: { skin: '#d9a273', coat: '#2b2d42', trim: '#d62839', shorts: '#1c1d2b', sock: '#d62839', band: '#d62839', mask: '#2b2d42', mark: '影' } },
    { id: 'sumo', name: '스모 장사', skill: 'heavy', mass: 1.25, speed: 0.9, desc: '산 같은 몸. 느리지만 한 방이 묵직하고, 3타째는 발을 굴러 주변을 밀어낸다.',
      attack: { range: 72, arc: 130, damage: 8, knockback: 540, duration: 0.34, active: [0.1, 0.2], comboWindow: 0.5, finisherMul: 1.8, lunge: 40, finQuake: 130 },
      look: { skin: '#e0b08a', coat: '#e8e0cc', trim: '#7a5230', shorts: '#2f6fb3', sock: '#e0b08a', hair: '#17171c', band: '#e8e0cc', hat: 'topknot', mark: '力' } },
    { id: 'boxer', name: '복서', skill: 'rapid', desc: '번개 같은 잽. 잽은 가볍게 스쳐 경직이 짧고, 3타째 훅은 아주 강하다.',
      attack: { range: 74, arc: 80, damage: 4, knockback: 330, duration: 0.15, active: [0.03, 0.09], comboWindow: 0.35, finisherMul: 2.8, lunge: 60, stunMul: 0.8 },
      look: { skin: '#b9774c', coat: '#c1121f', trim: '#ffd84a', shorts: '#c1121f', sock: '#ffffff', band: '#ffd84a', glove: '#e63946', mark: '拳' } },
    { id: 'general', name: '창술 장군', skill: 'long_reach', desc: '긴 창을 휘두르듯 멀리서 찌른다. 범위는 좁지만 3타째 돌려찌르기는 더 멀리 닿는다.',
      attack: { range: 109, growReach: 0.25, arc: 36, damage: 6, knockback: 400, duration: 0.3, active: [0.07, 0.17], comboWindow: 0.45, finisherMul: 2.0, lunge: 30, finRange: 1.35 },
      look: { skin: '#c98a5c', coat: '#2a6f4e', trim: '#ffd84a', shorts: '#244c3a', sock: '#ffd84a', hair: '#3b2213', band: '#ffd84a', beard: '#3b2213', mark: '將' } },
    { id: 'wrestler', name: '프로 레슬러', skill: 'lunge', desc: '몸통 박치기! 크게 돌진하며 때리고, 3타째는 온몸을 던져 더 강하게 날린다.',
      attack: { range: 76, arc: 100, damage: 7, knockback: 470, duration: 0.26, active: [0.05, 0.15], comboWindow: 0.45, finisherMul: 2.5, lunge: 150, finLunge: 1.8 },
      look: { skin: '#d08a5a', coat: '#ffcf33', trim: '#1b1b8f', shorts: '#1b1b8f', sock: '#ffcf33', hair: '#6b3a1a', band: '#d62828', shades: true, glove: '#d62828', mark: '王' } },
    { id: 'chef', name: '불꽃 요리사', skill: 'meat_lover', desc: '고기를 아는 사나이. 회복 고기 효과가 커지고, 3타째는 맞은 적을 불태운다.',
      attack: { range: 82, arc: 90, damage: 5, knockback: 400, duration: 0.24, active: [0.05, 0.14], comboWindow: 0.45, finisherMul: 2.2, lunge: 70, finBurn: 8 },
      look: { skin: '#e0a679', coat: '#ffffff', trim: '#d62828', shorts: '#3a3a4a', sock: '#ffffff', hair: '#5a3a1a', band: '#ffffff', hat: 'toque', mark: '肉' } },
    // 원거리 캐릭터: attack은 1~4타 근접 수치, 5타째(finisher, ranged.every로 조절)만 attack.ranged(발사체 설정)의 전용기술(fin)로 바뀐다. ranged.range = 발사체 최대 사거리
    { id: 'wizard', name: '마법사', skill: 'execute', speed: 0.95, desc: '지팡이로 때리고, 5타째는 마력 구슬을 날린다. 전용기술 [폭발 구슬]은 맞은 곳에서 터져 주변을 날려버린다.',
      attack: { range: 80, arc: 90, damage: 4, knockback: 240, duration: 0.3, active: [0.07, 0.15], comboWindow: 0.5, finisherMul: 1.4, lunge: 40,
        ranged: { range: 340, speed: 480, radius: 14, color: '#b57cff', shape: 'orb', fin: { boom: 100, color: '#ff7ce8', speed: 420, radius: 22 } } },
      look: { skin: '#e0b08a', coat: '#4b2e8a', trim: '#ffd84a', shorts: '#2a1a55', sock: '#2a1a55', hair: '#d8d8e8', band: '#ffd84a', beard: '#d8d8e8', hat: 'wizard', mark: '魔' } },
    { id: 'soldier', name: '군인', skill: 'rapid', desc: '개머리판으로 때리고, 5타째는 소총을 쏜다. 전용기술 [저격탄]은 크고 빠른 총알 1발을 쏜다.',
      attack: { range: 76, arc: 80, damage: 3, knockback: 230, duration: 0.2, active: [0.04, 0.1], comboWindow: 0.4, finisherMul: 1.2, lunge: 40,
        ranged: { range: 370, speed: 980, radius: 7, color: '#ffe37a', shape: 'bullet', fin: { count: 1, radius: 11, speed: 1150 } } },
      look: { skin: '#c98a5c', coat: '#4f6b3a', trim: '#33472a', shorts: '#3b4f2b', sock: '#2a2a22', hair: '#2a1a0f', band: '#33472a', hat: 'helmet', glove: '#2a2a22', mark: '兵' } },
    { id: 'archer', name: '궁수', skill: 'long_reach', desc: '활로 후려치고, 5타째는 화살을 쏜다. 전용기술 [강궁]은 굵은 화살 1발을 쏜다.',
      attack: { range: 84, arc: 70, damage: 4, knockback: 270, duration: 0.28, active: [0.06, 0.14], comboWindow: 0.45, finisherMul: 1.5, lunge: 40,
        ranged: { at: 0.14, range: 430, speed: 820, radius: 9, hitScale: 2, color: '#f4e3b0', shape: 'arrow', fin: { count: 1, radius: 12, speed: 950 } } },
      look: { skin: '#d9a273', coat: '#2f7a46', trim: '#7a5230', shorts: '#5a3a1a', sock: '#5a3a1a', hair: '#7a4a22', band: '#7a5230', hat: 'hood', mark: '弓' } },
    { id: 'dancer', name: '부채 무희', skill: 'quick_feet', speed: 1.05, desc: '쌍부채를 빙글 돌려 사방을 한 번에 쓸어낸다. 범위는 좁지만 360° 전방위 공격. 3타째는 두 바퀴 도는 회오리 춤으로 더 넓게 휩쓴다.',
      attack: { range: 62, arc: 360, damage: 4, knockback: 320, duration: 0.22, active: [0.04, 0.13], comboWindow: 0.4, finisherMul: 2.1, lunge: 40, finRange: 1.45, fan: '#d6336c' },
      look: { skin: '#e8b48c', coat: '#d6336c', trim: '#ffd84a', shorts: '#8e2a5c', sock: '#ffd84a', hair: '#1c1420', band: '#ffd84a', glove: '#ffb3d1', mark: '舞' } },
  ],

  // ---------- 스테이지 ----------
  // 로비에서 스테이지를 골라 시작한다. 마지막 웨이브까지 클리어하면 다음 스테이지가 열리고, 3스테이지를 클리어하면 무한 스테이지가 열린다.
  // mul = 적 강화 배율(몸무게와 공격력. 스테이지별로 1, 1, 2.5, 무한 4). bosses = 5웨이브마다 나오는 고정 보스(순서대로 5, 10, 15... 웨이브)
  // 웨이브 구성: 1~30웨이브는 아래 waves 표, 31웨이브부터는 gen 규칙으로 정해진다(스테이지와 웨이브 번호로 항상 같은 구성)
  // theme = 배경과 기둥 색(game.js의 drawBackground, drawPillar). sky: 하늘 위/가운데/아래, far: 먼 기둥(언덕) 색, mote: 떠다니는 알갱이 색,
  //   moteDown: true면 알갱이가 아래로 떨어진다(눈), top: 기둥 윗면 [가운데, 가장자리], side: 옆면 [어두움, 밝음, 가장 밝음, 중간, 어두움], rim: 테두리, fog: 아래쪽 안개 RGB, deco: 윗면 장식
  stages: [
    { id: 1, name: '1스테이지', sub: '모래밭', waves: 30, mul: 1, color: '#ffd27a',
      theme: { sky: ['#b8643a', '#e3a066', '#6e3f26'], far: '255,214,150', mote: '255,236,190', top: ['#f2d69a', '#d4a865'],
        side: ['#5a3a22', '#b8834e', '#c99560', '#8f6038', '#4a2e1a'], rim: '#fbe7b8', fog: '58,32,18', deco: 'sand' },
      bosses: ['boss_king', 'boss_witch', 'boss_rhino', 'boss_quake', 'boss_storm', 'boss_reaper'] },
    { id: 2, name: '2스테이지', sub: '초원 꼭대기', waves: 50, mul: 1, color: '#9be36a',
      theme: { sky: ['#2f78b8', '#79c0ea', '#2b5a86'], far: '200,240,255', mote: '255,255,255', top: ['#8fd16a', '#4f9a3a'],
        side: ['#3b2a1a', '#7a5a3a', '#8c6a44', '#5e4329', '#2e2014'], rim: '#c8f59a', fog: '20,40,30', deco: 'grass' },
      bosses: ['boss_king', 'boss_witch', 'boss_rhino', 'boss_quake', 'boss_storm', 'boss_inferno', 'boss_ogre', 'boss_titan', 'boss_blade', 'boss_reaper'] },
    { id: 3, name: '3스테이지', sub: '얼음탑', waves: 100, mul: 2.5, color: '#a8e8ff',
      theme: { sky: ['#14284a', '#3f74a8', '#0e1d36'], far: '190,230,255', mote: '235,248,255', moteDown: true, top: ['#eaf8ff', '#a9d6f0'],
        side: ['#1e3d5c', '#5d8fb8', '#7fb0d6', '#41709a', '#18324d'], rim: '#ffffff', fog: '10,24,44', deco: 'ice' },
      bosses: ['boss_king', 'boss_witch', 'boss_rhino', 'boss_quake', 'boss_storm', 'boss_inferno', 'boss_ogre', 'boss_titan', 'boss_blade', 'boss_reaper',
        'boss_volcano', 'boss_void', 'boss_titan', 'boss_blade', 'boss_inferno', 'boss_ogre', 'boss_reaper', 'boss_volcano', 'boss_void', 'boss_doom'] },
    // 무한: 끝이 없다. 웨이브 구성은 endless 규칙(정예, 맷집 증가)을 따르고, 보스는 bosses를 순서대로 반복한다
    { id: 4, name: '무한 스테이지', sub: '끝없는 밤하늘', waves: 0, mul: 1, color: '#c9a8ff', endless: true,
      theme: { sky: ['#1b1d36', '#2d2347', '#120f1f'], far: '150,140,210', mote: '255,255,255', top: ['#9aa0c0', '#646a8e'],
        side: ['#22253a', '#545a7c', '#5f6688', '#3c4160', '#1d2032'], rim: '#b4b9d6', fog: '18,15,31', deco: null },
      bosses: ['boss_king', 'boss_witch', 'boss_rhino', 'boss_quake', 'boss_storm', 'boss_inferno', 'boss_ogre', 'boss_titan', 'boss_blade', 'boss_reaper', 'boss_volcano', 'boss_void', 'boss_doom'] },
  ],
  // 31웨이브부터의 구성: count = min(max, base + floor((웨이브 - 31) / every)) 마리를 endless.pool 가중치로 뽑는다. 보스 웨이브는 보스 + bossAdds 마리
  gen: { base: 12, every: 10, max: 18, bossAdds: 4 },
  // 보스 몸무게: x(1 + bossStep x 그 스테이지에서 몇 번째 보스인지(0부터))
  bossStep: 0.05,

  // ---------- 재화 ----------
  // 골드: 이번 판에서만 쓰는 돈. 웨이브를 클리어할 때마다 base + perWave x 웨이브번호 를 받고, 장비상인에게 쓴다. 게임이 끝나면 사라진다
  gold: { base: 10, perWave: 2 },
  // 다이아: 영구 재화. 5웨이브마다 나오는 보스를 처치할 때만 (웨이브번호 / 5) x 스테이지번호 개를 받는다(무한 스테이지는 4). 성장 트리에서 쓴다
  diamond: { per: 5 },

  // ---------- 장비 (이번 판에서만 유효, 게임이 끝나면 사라짐) ----------
  // 7웨이브마다(7, 14, 21...) 능력 선택 뒤 장비상인이 나온다. 골드로 사고, 최대 maxSlots개까지 낀다.
  // stats: knock(공격 넉백 x), fin(3타째 강타 넉백 x), dmg(주는 피해% x), speed(이동 속도 x), range(공격 사거리 x), taken(받는 피해% x),
  //        kbTaken(받는 넉백 x), dash(대시 쿨타임 x), cool(몇 초마다 발동하는 능력 쿨타임 x), gold(골드 획득 x), heal(웨이브 클리어 때 피해% 회복 +), reroll(능력 리롤 +)
  // boost: 그 능력을 이미 가지고 있으면 레벨 +n (스킬과의 상승 시너지). set: 같은 세트를 2개, 3개 끼면 sets의 보너스가 붙는다
  merchant: { every: 7, offers: 4, rerollCost: 15, maxSlots: 8, maxStack: 3 },
  sets: {
    fest:  { name: '축제', icon: '🎌', color: '#ffd84a', 2: { knock: 1.1 }, 3: { fin: 1.25, heal: 3 }, desc: ['공격 넉백 x1.1', '3타째 넉백 x1.25, 웨이브 클리어 회복 +3%'] },
    steel: { name: '강철', icon: '⚙️', color: '#c0cbdc', 2: { taken: 0.9 }, 3: { kbTaken: 0.8 }, desc: ['받는 피해% x0.9', '받는 넉백 x0.8'] },
    wind:  { name: '바람', icon: '🍃', color: '#7dff9a', 2: { speed: 1.1 }, 3: { dash: 0.75, range: 1.1 }, desc: ['이동 속도 x1.1', '대시 쿨타임 x0.75, 사거리 x1.1'] },
    flame: { name: '불꽃', icon: '🔥', color: '#ff8a3c', 2: { dmg: 1.15 }, 3: { knock: 1.12, cool: 0.85 }, desc: ['주는 피해% x1.15', '공격 넉백 x1.12, 능력 쿨타임 x0.85'] },
    gold:  { name: '황금', icon: '💰', color: '#feae34', 2: { gold: 1.3 }, 3: { heal: 5, knock: 1.06 }, desc: ['골드 획득 x1.3', '웨이브 클리어 회복 +5%, 공격 넉백 x1.06'] },
  },
  equips: [
    { id: 'e_band',    set: 'fest',  icon: '🎌', name: '필승 머리띠',   price: 45,  stats: { knock: 1.08 },             boost: { b_headband: 1, iron_fist: 1 } },
    { id: 'e_happi',   set: 'fest',  icon: '🥻', name: '축제 핫피',     price: 50,  stats: { taken: 0.93 },             boost: { b_belly: 1, heavy: 1 } },
    { id: 'e_drum',    set: 'fest',  icon: '🥁', name: '큰북 북채',     price: 70,  stats: { fin: 1.15 },               boost: { roar: 1, b_fireworks: 1 } },
    { id: 'e_knuckle', set: 'steel', icon: '🥊', name: '강철 너클',     price: 80,  stats: { knock: 1.12 },             boost: { iron_fist: 1, x_jab: 1 } },
    { id: 'e_plate',   set: 'steel', icon: '🛡️', name: '강철 가슴판',   price: 70,  stats: { kbTaken: 0.88 },           boost: { tough: 1, shield: 1 } },
    { id: 'e_boots',   set: 'steel', icon: '🥾', name: '쇠징 장화',     price: 55,  stats: { kbTaken: 0.93 },           boost: { grip: 1, s_dohyo: 1, last_stand: 1 } },
    { id: 'e_shoes',   set: 'wind',  icon: '👟', name: '바람 신발',     price: 45,  stats: { speed: 1.1 },              boost: { quick_feet: 1, dash_far: 1 } },
    { id: 'e_cape',    set: 'wind',  icon: '🧣', name: '바람 목도리',   price: 60,  stats: { dash: 0.85 },              boost: { dash_cool: 1, dash_ghost: 1, n_smoke: 1 } },
    { id: 'e_fan',     set: 'wind',  icon: '🪭', name: '태풍 부채',     price: 75,  stats: { range: 1.1 },              boost: { long_reach: 1, wide_swing: 1, cyclone: 1 } },
    { id: 'e_glove',   set: 'flame', icon: '🧤', name: '불꽃 장갑',     price: 65,  stats: { dmg: 1.12 },               boost: { fire_fist: 1, pump: 1, c_flame: 1 } },
    { id: 'e_charm',   set: 'flame', icon: '🧧', name: '불꽃 부적',     price: 80,  stats: { cool: 0.9 },               boost: { meteor: 1, cannon: 1, rock_roll: 1 } },
    { id: 'e_dagger',  set: 'flame', icon: '🗡️', name: '용암 단검',     price: 90,  stats: { fin: 1.12, dmg: 1.05 },    boost: { crit: 1, execute: 1, bash: 1 } },
    { id: 'e_pouch',   set: 'gold',  icon: '👛', name: '황금 복주머니', price: 40,  stats: { gold: 1.25 },              boost: { bounty: 1, chain: 1 } },
    { id: 'e_ring',    set: 'gold',  icon: '💍', name: '황금 반지',     price: 75,  stats: { heal: 4 },                 boost: { regen: 1, vampire: 1, recovery: 1 } },
    { id: 'e_crown',   set: 'gold',  icon: '👑', name: '황금 왕관',     price: 120, stats: { knock: 1.05, gold: 1.15 }, boost: { adrenaline: 1, b_festival: 1, b_cheer: 1 } },
    { id: 'e_rock',                  icon: '🪨', name: '짊어진 바위',   price: 60,  stats: { kbTaken: 0.85, speed: 0.92 }, boost: { heavy: 2 } },
    { id: 'e_shroom',                icon: '🍄', name: '수상한 버섯',   price: 55,  stats: { dmg: 1.2, taken: 1.1 },    boost: { berserk: 1, revenge: 1 } },
    { id: 'e_glass',                 icon: '⏳', name: '모래시계',      price: 95,  stats: { cool: 0.85 },              boost: { time_stop: 1, skill_cool: 1, clone: 1 } },
    { id: 'e_map',                   icon: '🗺️', name: '낡은 지도',     price: 50,  stats: { reroll: 1 },               boost: {} },
    { id: 'e_mega',                  icon: '📣', name: '응원 메가폰',   price: 65,  stats: { knock: 1.04 },             boost: { roar: 1, s_shout: 1, b_cheer: 1, intimidate: 1 } },
  ],

  // ---------- 성장 트리 (다이아로 사는 영구 성장, 방사형) ----------
  // 가운데 root에서 시작해 바깥으로 이어진다. req = 먼저 사야 하는 노드. branch = 가지(각도), depth = 가운데에서 몇 칸, lane = 가지 안에서 옆으로 벌어지는 정도
  // type: 'stat'(stats는 장비와 같은 키, 여러 노드가 곱해짐/더해짐), 'char'(캐릭터 해금), 'item'(필드 아이템 해금), 'skill'(능력 묶음 해금)
  //       startGold(시작 골드 +), saves(시작 낙법 +), dia(다이아 획득 x), shop(상인 진열 +), discount(상인 가격 x)
  treeBranches: {
    power: { name: '힘', icon: '💪', angle: -90, color: '#ff8a3c' },
    body:  { name: '맷집', icon: '🛡️', angle: -18, color: '#8fd3ff' },
    money: { name: '재물', icon: '💰', angle: 54, color: '#ffd84a' },
    chars: { name: '캐릭터', icon: '👤', angle: 126, color: '#7dff9a' },
    unlock:{ name: '해금', icon: '🔓', angle: 198, color: '#c77dff' },
  },
  tree: [
    { id: 'root', icon: '⭐', name: '시작', cost: 0, branch: null, depth: 0, desc: '성장 트리의 시작점' },
    // 힘
    { id: 't_kb1',  branch: 'power', depth: 1, lane: 0,  req: 'root',  cost: 1,  icon: '👊', name: '단련 I',     type: 'stat', stats: { knock: 1.05 }, desc: '공격 넉백 x1.05' },
    { id: 't_dmg1', branch: 'power', depth: 2, lane: -1, req: 't_kb1', cost: 4,  icon: '💢', name: '거친 주먹',   type: 'stat', stats: { dmg: 1.08 }, desc: '주는 피해% x1.08' },
    { id: 't_kb2',  branch: 'power', depth: 2, lane: 1,  req: 't_kb1', cost: 5,  icon: '👊', name: '단련 II',    type: 'stat', stats: { knock: 1.06 }, desc: '공격 넉백 x1.06' },
    { id: 't_fin',  branch: 'power', depth: 3, lane: 0,  req: 't_kb2', cost: 8,  icon: '💥', name: '필살 강타',   type: 'stat', stats: { fin: 1.12 }, desc: '3타째 넉백 x1.12' },
    { id: 't_rng',  branch: 'power', depth: 3, lane: -1.4, req: 't_dmg1', cost: 7, icon: '🦍', name: '긴 팔뚝',   type: 'stat', stats: { range: 1.06 }, desc: '공격 사거리 x1.06' },
    { id: 't_kb3',  branch: 'power', depth: 4, lane: 0,  req: 't_fin', cost: 14, icon: '🔱', name: '단련 III',   type: 'stat', stats: { knock: 1.1 }, desc: '공격 넉백 x1.1' },
    // 맷집
    { id: 't_tg1',  branch: 'body', depth: 1, lane: 0,  req: 'root',  cost: 1,  icon: '🛡️', name: '굳은살 I',    type: 'stat', stats: { taken: 0.95 }, desc: '받는 피해% x0.95' },
    { id: 't_heal', branch: 'body', depth: 2, lane: -1, req: 't_tg1', cost: 4,  icon: '🍙', name: '도시락',      type: 'stat', stats: { heal: 3 }, desc: '웨이브 클리어 때 피해% 3 회복' },
    { id: 't_kbt',  branch: 'body', depth: 2, lane: 1,  req: 't_tg1', cost: 5,  icon: '🦶', name: '버티는 발',   type: 'stat', stats: { kbTaken: 0.94 }, desc: '받는 넉백 x0.94' },
    { id: 't_spd',  branch: 'body', depth: 3, lane: -1.4, req: 't_heal', cost: 6, icon: '👟', name: '가벼운 몸', type: 'stat', stats: { speed: 1.05 }, desc: '이동 속도 x1.05' },
    { id: 't_tg2',  branch: 'body', depth: 3, lane: 0.6, req: 't_kbt', cost: 9,  icon: '🧱', name: '굳은살 II',   type: 'stat', stats: { taken: 0.92 }, desc: '받는 피해% x0.92' },
    { id: 't_save', branch: 'body', depth: 4, lane: 0,  req: 't_tg2', cost: 18, icon: '🪽', name: '수호 낙법',   type: 'saves', value: 1, desc: '판마다 낙법 1회를 가지고 시작 (떨어져도 한 번 돌아온다)' },
    // 재물
    { id: 't_gold1', branch: 'money', depth: 1, lane: 0,  req: 'root',    cost: 1,  icon: '🪙', name: '알뜰살뜰',   type: 'stat', stats: { gold: 1.15 }, desc: '골드 획득 x1.15' },
    { id: 't_sgold', branch: 'money', depth: 2, lane: -1, req: 't_gold1', cost: 3,  icon: '💵', name: '비상금',     type: 'startGold', value: 40, desc: '시작 골드 +40' },
    { id: 't_shop',  branch: 'money', depth: 2, lane: 1,  req: 't_gold1', cost: 5,  icon: '🏪', name: '단골 손님',   type: 'shop', value: 1, desc: '장비상인 진열 +1칸' },
    { id: 't_disc',  branch: 'money', depth: 3, lane: 1,  req: 't_shop',  cost: 8,  icon: '🏷️', name: '흥정의 달인', type: 'discount', value: 0.85, desc: '장비 가격 x0.85' },
    { id: 't_rr',    branch: 'money', depth: 3, lane: -1, req: 't_sgold', cost: 7,  icon: '🎲', name: '행운의 주사위', type: 'stat', stats: { reroll: 1 }, desc: '능력 리롤 +1 (판 시작 때)' },
    { id: 't_dia',   branch: 'money', depth: 4, lane: 0,  req: 't_disc',  cost: 20, icon: '💎', name: '보석 감정사', type: 'dia', value: 1.5, desc: '다이아 획득 x1.5 (반올림)' },
    // 캐릭터: 세 갈래로 3명씩
    { id: 't_ch',       branch: 'chars', depth: 1, lane: 0,    req: 'root',      cost: 1,  icon: '👤', name: '동료 모집',  type: 'stat', stats: {}, desc: '캐릭터 가지를 연다' },
    { id: 'c_ninja',    branch: 'chars', depth: 2, lane: -1.6, req: 't_ch',      cost: 10,  icon: '🥷', name: '쾌속 닌자',  type: 'char', char: 'ninja' },
    { id: 'c_boxer',    branch: 'chars', depth: 3, lane: -1.9, req: 'c_ninja',   cost: 30,  icon: '🥊', name: '복서',      type: 'char', char: 'boxer' },
    { id: 'c_wizard',   branch: 'chars', depth: 4, lane: -2.1, req: 'c_boxer',   cost: 80, icon: '🧙', name: '마법사',    type: 'char', char: 'wizard' },
    { id: 'c_sumo',     branch: 'chars', depth: 2, lane: 0,    req: 't_ch',      cost: 15,  icon: '🤼', name: '스모 장사',  type: 'char', char: 'sumo' },
    { id: 'c_wrestler', branch: 'chars', depth: 3, lane: 0,    req: 'c_sumo',    cost: 45,  icon: '🦸', name: '프로 레슬러', type: 'char', char: 'wrestler' },
    { id: 'c_soldier',  branch: 'chars', depth: 4, lane: 0,    req: 'c_wrestler', cost: 110, icon: '🪖', name: '군인',     type: 'char', char: 'soldier' },
    { id: 'c_general',  branch: 'chars', depth: 2, lane: 1.6,  req: 't_ch',      cost: 20,  icon: '🔱', name: '창술 장군',  type: 'char', char: 'general' },
    { id: 'c_chef',     branch: 'chars', depth: 3, lane: 1.9,  req: 'c_general', cost: 55,  icon: '🍳', name: '불꽃 요리사', type: 'char', char: 'chef' },
    { id: 'c_archer',   branch: 'chars', depth: 4, lane: 2.1,  req: 'c_chef',    cost: 140, icon: '🏹', name: '궁수',      type: 'char', char: 'archer' },
    // 해금: 필드 아이템과 능력 묶음
    { id: 'c_dancer',   branch: 'chars', depth: 3, lane: 0.95, req: 'c_sumo',    cost: 35, icon: '🪭', name: '부채 무희',  type: 'char', char: 'dancer' },
    { id: 'i_gem',    branch: 'unlock', depth: 1, lane: 0,    req: 'root',    cost: 1,  icon: '💎', name: '보석 아이템',  type: 'item', items: ['gem'], desc: '필드 아이템 [보석]이 떨어진다' },
    { id: 'i_ice',    branch: 'unlock', depth: 2, lane: -1.2, req: 'i_gem',   cost: 4,  icon: '🧊', name: '얼음 결정 아이템', type: 'item', items: ['ice'], desc: '필드 아이템 [얼음 결정]이 떨어진다' },
    { id: 'i_star',   branch: 'unlock', depth: 3, lane: -1.6, req: 'i_ice',   cost: 9,  icon: '⭐', name: '무적 별 아이템', type: 'item', items: ['star'], desc: '필드 아이템 [무적 별]이 떨어진다' },
    { id: 's_dash',   branch: 'unlock', depth: 2, lane: 0.4,  req: 'i_gem',   cost: 4,  icon: '🏃', name: '대시 기술서',  type: 'skill', skills: ['dash_cool', 'dash_far', 'dash_ghost', 'dash_ram', 'dash_quake'] },
    { id: 's_elem',   branch: 'unlock', depth: 3, lane: 0,    req: 's_dash',  cost: 7,  icon: '🔥', name: '속성 기술서',  type: 'skill', skills: ['fire_fist', 'frost', 'spark'] },
    { id: 's_crit',   branch: 'unlock', depth: 3, lane: 1.6,  req: 's_dash',  cost: 8,  icon: '🎯', name: '급소 기술서',  type: 'skill', skills: ['crit', 'execute', 'bash', 'berserk'] },
    { id: 's_summon', branch: 'unlock', depth: 4, lane: -0.6, req: 's_elem',  cost: 12, icon: '☄️', name: '소환 기술서',  type: 'skill', skills: ['rock_roll', 'meteor', 'cannon', 'clone'] },
    { id: 's_time',   branch: 'unlock', depth: 4, lane: 1.2,  req: 's_crit',  cost: 15, icon: '⏳', name: '비전 기술서',  type: 'skill', skills: ['time_stop', 'ghost', 'giant', 'stomp'] },
  ],

  // 1~30웨이브 구성 (모든 스테이지 공통). boss: 1 = 그 스테이지의 고정 보스. 31웨이브부터는 gen 규칙을 따른다
  waves: [
    { grunt: 3 },                                              // 1
    { grunt: 5 },                                              // 2
    { grunt: 3, charger: 1, runner: 1 },                       // 3 날쌘이 등장
    { grunt: 4, charger: 2, brute: 1, runner: 1 },             // 4
    { boss: 1, grunt: 1 },                                // 5 보스: 왕졸개
    { grunt: 4, charger: 3, tank: 2 },                         // 6 철갑병 등장
    { grunt: 5, brute: 2, tank: 2, runner: 3 },                // 7
    { charger: 3, rusher: 3, brute: 2, runner: 1 },            // 8 번개 돌격병 등장
    { grunt: 6, rusher: 3, tank: 2, brute: 2 },                // 9
    { boss: 1, charger: 3, grunt: 3 },                   // 10 보스: 철벽 대왕 코뿔소
    { grunt: 5, spiky: 4, tank: 2, rusher: 3 },                // 11 가시돌이 등장
    { charger: 4, brute: 3, spiky: 3, runner: 4 },             // 12
    { rhino: 2, spiky: 3, tank: 3, grunt: 5 },                 // 13 코뿔소 등장
    { rhino: 2, rusher: 4, brute: 3, spiky: 3 },               // 14
    { boss: 1, brute: 3, spiky: 3, runner: 3 },          // 15 보스: 지진 거인
    { ninja: 4, rhino: 2, tank: 3, mage: 2 },                  // 16 닌자, 마법사 등장
    { ninja: 5, rusher: 4, brute: 3, mage: 2 },                // 17
    { golem: 2, ninja: 4, rhino: 2, tank: 3, spider: 2, splitter: 2 },                 // 18 골렘 등장
    { golem: 2, ninja: 4, rusher: 4, mage: 2, witch: 1, clown: 2 },      // 19 장판 마녀 등장
    { boss: 1, ninja: 4, rusher: 4, mage: 2 },           // 20 보스: 질풍 닌자왕
    { hornet: 8, golem: 2, rhino: 3, spiky: 4, enraged: 2, phantom: 1 },               // 21 말벌 등장
    { hornet: 8, mage: 3, witch: 2, tank: 4, rhino: 3, frostmage: 2, bomber: 1 },       // 22
    { hornet: 6, golem: 3, rusher: 5, brute: 4, spiky: 4, anvil: 1, magnet: 2 },    // 23
    { ogre: 3, hornet: 6, golem: 2, ninja: 5, broodmother: 1, spider: 2 },                // 24 오우거 등장
    { boss: 1, ogre: 2, rhino: 3, hornet: 6 },            // 25 보스: 대왕 오우거
    { ogre: 4, golem: 3, mage: 3, witch: 2, hornet: 5, phantom: 2, clown: 2 },       // 26
    { reaper: 3, ogre: 3, golem: 3, spiky: 5 },                // 27 저승사자 등장
    { reaper: 4, ogre: 4, ninja: 6, rhino: 3, hornet: 6, anvil: 2, enraged: 2 },     // 28
    { reaper: 4, ogre: 4, witch: 3, mage: 3, rusher: 5, frostmage: 2, magnet: 2, bomber: 2 },      // 29
    { boss: 1, reaper: 3, ogre: 3, golem: 3, ninja: 5 }, // 30 보스: 기둥의 파괴신
  ],
  // 회복 아이템: every 웨이브마다 한 번(3, 6, 9...), 웨이브 시작 delay초 뒤 기둥 위에 떨어진다. 주우면 피해% -heal
  meat: { every: 3, delay: 5, heal: 20, radius: 20 },

  // 필드 아이템: 매 웨이브 chance 확률로 delay[0]~delay[1]초 사이에 하나가 떨어진다(weight 가중치). life초 뒤 사라진다.
  // 주우면 효과가 바로 나거나(bomb, ice, gem) 웨이브가 끝날 때까지 지속된다(star, drink, protein). 효과는 game.js의 useItem에서 id로 처리한다
  itemDrop: { chance: 0.75, delay: [4, 12], radius: 18 },
  items: [
    { id: 'bomb',    icon: '💣', name: '폭탄',         weight: 3, life: 15, range: 230, force: 950, desc: '주변 적을 모두 날려버림' },
    { id: 'star',    icon: '⭐', name: '무적 별',       weight: 2, life: 12, time: 6, desc: '이번 웨이브 동안 무적' },
    { id: 'drink',   icon: '⚡', name: '에너지 드링크', weight: 3, life: 15, time: 8, mul: 1.4, desc: '이번 웨이브 동안 이동·공격 속도 x1.4' },
    { id: 'protein', icon: '🥤', name: '프로틴',       weight: 3, life: 15, time: 10, mul: 1.5, desc: '이번 웨이브 동안 공격 넉백 x1.5' },
    { id: 'ice',     icon: '🧊', name: '얼음 결정',     weight: 2, life: 15, time: 3, desc: '3초 동안 모든 적이 얼어붙음 (보스는 절반)' },
    { id: 'gem',     icon: '💎', name: '보석',          weight: 2, life: 10, score: 100, desc: '점수 +(100 x 웨이브)' },
  ],

  // 마지막 웨이브(30) 이후: 마릿수는 count로 고정하고 pool(가중치)에서 무작위로 섞는다.
  // 대신 웨이브마다 적이 단단해지고(몸무게 x(1 + tough * n), n = 30 이후 몇 번째 웨이브) 정예가 섞인다.
  // 정예: 확률 elite + eliteStep * n (최대 eliteMax), 몸무게 x eliteMass, 크기 x eliteScale, 금색 테두리
  endless: {
    count: 16, tough: 0.1, elite: 0.1, eliteStep: 0.02, eliteMax: 0.45, eliteMass: 1.7, eliteScale: 1.18,
    // 무한 스테이지: 초반 from웨이브까지는 적 강화·맷집·정예가 1x(보통)이고, 그 뒤 웨이브마다 강화 수치와 맷집이 step씩 오른다 (정예 확률은 eliteStep씩)
    late: { from: 5, step: 0.1 },
    pool: { frog: 3, guard: 3, ghost: 3, stomper: 2, ogre: 2, reaper: 2, golem: 1, ninja: 2, rhino: 1, mage: 1, witch: 1, spiky: 1,
      spider: 2, phantom: 2, anvil: 1, clown: 2, broodmother: 1, frostmage: 1, magnet: 1, enraged: 2, splitter: 2, bomber: 1 },
  },
  spawnInterval: 0.9,
  maxAlive: 7,
};
