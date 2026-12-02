// Тексты RU/EN. Язык: ?lang=ru|en, потом сохранённый, потом язык браузера.
const T = {
  ru: {
    title: 'Табун', subtitle: 'Степная скачка',
    play: 'Скакать', level: 'Уровень', boss: 'Большая байга',
    drag: 'Тяни влево-вправо, веди табун',
    upHerd: 'Табун', upHerdD: '+1 конь на старте',
    upIncome: 'Доход', upIncomeD: '+10% тенге',
    upLeader: 'Вожак', upLeaderD: '+{n} в схватке',
    lvl: 'ур. {n}', max: 'макс',
    coats: 'Масти', owned: 'Выбрано', buy: 'Купить', choose: 'Выбрать',
    win: 'Победа!', lose: 'Табун разбит', rivalWon: 'У соперника осталось {n}', lostWay: 'Табун не дошёл до байги',
    reward: 'Награда', next: 'Дальше', retry: 'Ещё раз', upgrade: 'Улучшить', menu: 'В меню', quests: 'Задания', questsTitle: 'Задания на сегодня', questsNew: 'новые задания завтра', questGot: 'Выполнено', chest: 'Сундук', chestOpen: 'Сундук открыт!', chestNote: 'Сундук — за каждые {n} победы', adX2: '×2 монеты за рекламу', adX2Got: 'Удвоено!',
    leader: 'Вожак +{n}', clash: 'Байга!',
    daily: 'Награда дня', dailyD: 'День {n} подряд', take: 'Забрать',
    sound: 'Звук', on: 'вкл', off: 'выкл', lang: 'Language: English',
    pause: 'Пауза', resume: 'Продолжить',
    allGames: 'Все игры', loading: 'Седлаем коней…',
    aul: 'Юрт в ауле: {n}', tipWolves: 'Валун! Обходи сзади',
    best: 'Рекорд табуна: {n}',
    set_steppe: 'Степные', set_black: 'Вороные', set_gold: 'Золотые', set_grey: 'Серые', set_fire: 'Огненные', set_pinto: 'Пегие',
    nogl: 'Браузер не поддерживает WebGL2. Включите аппаратное ускорение в настройках браузера или обновите его.',
    hint_gate: 'Синие ворота — прибавка, красные — потери',
    hint_wild: 'Задень диких коней — они уйдут с тобой',
    hint_pit: 'Овраг! Кто туда попадёт — пропал',
    hint_rock: 'Валун катится — обходи сзади',
    hint_fence: 'Изгородь — веди табун в проход',
    hint_river: 'Река замедляет',
    hint_wolf: 'Волки! Каждый волк унесёт коня — обходи стаю',
    milestone: '{n} голов!', milestone100: 'Сотня!',
    combo: 'Комбо ×{n}', settings: 'Настройки', language: 'Язык', loadErr: 'Не получилось загрузить игру. Проверьте интернет.', slow: 'Загрузка идёт дольше обычного…', retry: 'Повторить', aPause: 'Пауза', aSettings: 'Настройки', aAch: 'Достижения', hint_raid: 'Барымта! Конокрады уводят коней — пропусти их или уйди в сторону', whip: 'Қамшы!', whipSub: 'Шабыт: 5 секунд', hint_whip: 'Золотая камча! Возьми — табун понесётся, волки разбегутся', quality: 'Графика', q_auto: 'Авто', q_high: 'Высокая', q_mid: 'Средняя', q_low: 'Низкая', upsTitle: 'Улучшения', daily_short: 'Байга дня', achGot: 'Достижение', achTitle: 'Достижения', share: 'Поделиться', shareHerd: 'Табун: {n}', shareText: 'Мой табун — {n} {horses}! Сможешь больше?', daily_run: 'Байга дня', hint_mystery: 'Ворота «?» — сюрприз: может быть ×2, а может и ÷2', hint_swap: 'Эти ворота меняются местами — лови момент!', golden: 'Алтын тұлпар!', music: 'Музыка', hint_golden: 'Золотой конь! Задень его — он стоит десятерых', stars: 'Звёзд: {n}', newBest: 'Новый рекорд!',
    hint_clash: 'В конце — табун баая. Кого больше, тот и победил',
  },
  en: {
    title: 'Tabun', subtitle: 'Steppe Stampede',
    play: 'Ride', level: 'Level', boss: 'Grand Race',
    drag: 'Drag left and right to lead the herd',
    upHerd: 'Herd', upHerdD: '+1 horse at start',
    upIncome: 'Income', upIncomeD: '+10% coins',
    upLeader: 'Stallion', upLeaderD: '+{n} in the clash',
    lvl: 'lv {n}', max: 'max',
    coats: 'Coats', owned: 'Selected', buy: 'Buy', choose: 'Select',
    win: 'Victory!', lose: 'Herd broken', rivalWon: 'Rival kept {n}', lostWay: 'The herd never reached the clash',
    reward: 'Reward', next: 'Next', retry: 'Try again', upgrade: 'Upgrade', menu: 'Menu', quests: 'Quests', questsTitle: 'Today’s quests', questsNew: 'new quests tomorrow', questGot: 'Done', chest: 'Chest', chestOpen: 'Chest opened!', chestNote: 'A chest for every {n} wins', adX2: '×2 coins for an ad', adX2Got: 'Doubled!',
    leader: 'Stallion +{n}', clash: 'Clash!',
    daily: 'Daily reward', dailyD: 'Day {n} in a row', take: 'Collect',
    sound: 'Sound', on: 'on', off: 'off', lang: 'Язык: русский',
    pause: 'Paused', resume: 'Resume',
    allGames: 'All games', loading: 'Saddling the horses…',
    aul: 'Yurts in camp: {n}', tipWolves: 'Boulder! Pass behind it',
    best: 'Biggest herd: {n}',
    set_steppe: 'Steppe', set_black: 'Black', set_gold: 'Golden', set_grey: 'Grey', set_fire: 'Fiery', set_pinto: 'Pinto',
    nogl: 'Your browser does not support WebGL2. Turn on hardware acceleration in the browser settings or update the browser.',
    hint_gate: 'Blue gates add horses, red gates take them',
    hint_wild: 'Touch wild horses and they join you',
    hint_pit: 'A ravine! Horses that run in are lost',
    hint_rock: 'A boulder is rolling: pass behind it',
    hint_fence: 'A fence: lead the herd through the gap',
    hint_river: 'The river slows you down',
    hint_wolf: 'Wolves! Each wolf takes a horse: steer around the pack',
    milestone: '{n} horses!', milestone100: 'A hundred!',
    combo: 'Combo ×{n}', settings: 'Settings', language: 'Language', loadErr: 'Could not load the game. Check your connection.', slow: 'Loading is taking longer than usual…', retry: 'Retry', aPause: 'Pause', aSettings: 'Settings', aAch: 'Achievements', hint_raid: 'Barymta! Horse thieves: let them pass or steer away', whip: 'Kamshy!', whipSub: 'Rush: 5 seconds', hint_whip: 'A golden whip! Grab it: the herd surges and wolves flee', quality: 'Graphics', q_auto: 'Auto', q_high: 'High', q_mid: 'Medium', q_low: 'Low', upsTitle: 'Upgrades', daily_short: 'Daily', achGot: 'Achievement', achTitle: 'Achievements', share: 'Share', shareHerd: 'Herd: {n}', shareText: 'My herd hit {n} horses! Can you beat it?', daily_run: 'Daily Race', hint_mystery: 'A «?» gate is a surprise: maybe ×2, maybe ÷2', hint_swap: 'These gates swap places: time your move!', golden: 'Golden Tulpar!', music: 'Music', hint_golden: 'A golden horse! Touch it: it is worth ten', stars: 'Stars: {n}', newBest: 'New record!',
    hint_clash: 'At the end waits the rival herd. The bigger herd wins',
  },
};

let lang = 'en';
export function detectLang() {
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('tabun.lang'); } catch { /* нет доступа */ }
  const nav = (navigator.language || 'en').toLowerCase();
  const pl = window.TABUN_LANG; // язык портала (Playgama, CrazyGames)
  lang = q === 'ru' || q === 'en' ? q : saved === 'ru' || saved === 'en' ? saved : pl === 'ru' || pl === 'en' ? pl : /^(ru|kk|uk|be|ky|uz|tg|az|hy)/.test(nav) ? 'ru' : 'en';
  document.documentElement.lang = lang;
  return lang;
}
export function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  try { localStorage.setItem('tabun.lang', l); } catch { /* нет доступа */ }
}
export const getLang = () => lang;
// русское число: 1 конь, 2 коня, 5 коней
export function plural(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b === 1) return one;
  if (b >= 2 && b <= 4) return few;
  return many;
}

export function t(key, vars) {
  let s = (T[lang] && T[lang][key]) ?? T.en[key] ?? key;
  if (vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
