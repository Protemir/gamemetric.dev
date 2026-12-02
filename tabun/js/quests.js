// Задания на день и сундук за победы: держат игрока «ещё на один забег».
// Без three и DOM — проверяется в node (tools/fuzz.mjs, tools/quests-check.mjs).

// виды заданий: текст с {n}, цель от уровня игрока
export const KINDS = {
  gates: { ru: 'Пройди {n} синих ворот', en: 'Pass {n} blue gates', goal: (t) => [8, 14, 20][t] },
  wild: { ru: 'Собери {n} диких коней', en: 'Gather {n} wild horses', goal: (t) => [10, 20, 35][t] },
  wins: { ru: 'Выиграй {n} забега', en: 'Win {n} races', goal: (t) => [2, 3, 3][t] },
  herd: { ru: 'Доведи до байги {n} коней', en: 'Bring {n} horses to the race', goal: (t, s) => Math.max(30, Math.round(((s.best || 0) * 0.6) / 10) * 10) },
  stars3: { ru: 'Пройди уровень на три звезды', en: 'Get three stars on a level', goal: () => 1, min: 2 },
  combo3: { ru: 'Выбери лучшие ворота 3 раза подряд', en: 'Pick the best gate 3 times in a row', goal: () => 1 },
  daily: { ru: 'Выиграй байгу дня', en: 'Win the Daily Race', goal: () => 1, min: 2 },
};
export const CHEST_WINS = 3;

const tier = (lvl) => (lvl < 4 ? 0 : lvl < 10 ? 1 : 2);
export const questReward = (lvl) => Math.round((60 + 12 * Math.min(lvl, 40)) / 10) * 10;
export const chestReward = (lvl) => Math.round((150 + 30 * Math.min(lvl, 60)) / 10) * 10;

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

// задания на этот день: те же весь день, новые — с полуночи
export function questsFor(save, day) {
  const q = save.quests;
  if (q && q.day === day && Array.isArray(q.list) && q.list.length) return q;
  const lvl = save.lvl || 1;
  const pool = Object.keys(KINDS).filter((k) => !KINDS[k].min || lvl >= KINDS[k].min);
  let h = hash(day);
  const list = [];
  // первое задание всегда «на ворота» или «на диких» — его видно уже в первом забеге
  const first = h % 2 ? 'gates' : 'wild';
  list.push(first);
  while (list.length < 3) {
    h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0;
    const k = pool[h % pool.length];
    if (!list.includes(k)) list.push(k);
  }
  const t = tier(lvl), r = questReward(lvl);
  save.quests = { day, list: list.map((id) => ({ id, goal: KINDS[id].goal(t, save), have: 0, done: false, r })) };
  return save.quests;
}

// итоги забега → прогресс заданий; возвращает задания, выполненные именно сейчас (награда уже начислена)
// stats: { gates, wild, win, arrived (сколько дошло до байги), stars, combo, daily }
export function applyRun(save, day, stats) {
  const q = questsFor(save, day);
  const got = [];
  for (const it of q.list) {
    if (it.done) continue;
    const before = it.have;
    if (it.id === 'gates') it.have += stats.gates || 0;
    else if (it.id === 'wild') it.have += stats.wild || 0;
    else if (it.id === 'wins') it.have += stats.win ? 1 : 0;
    else if (it.id === 'herd') it.have = Math.max(it.have, stats.arrived || 0);
    else if (it.id === 'stars3') it.have = stats.stars >= 3 ? 1 : it.have;
    else if (it.id === 'combo3') it.have = (stats.combo || 0) >= 3 ? 1 : it.have;
    else if (it.id === 'daily') it.have = stats.daily && stats.win ? 1 : it.have;
    it.have = Math.min(it.goal, it.have);
    it.moved = it.have > before;
    if (it.have >= it.goal) { it.done = true; save.coins += it.r; got.push(it); }
  }
  return got;
}

// сундук: каждая победа — шаг, на CHEST_WINS-й он открывается
export function chestStep(save) {
  save.chest = (save.chest || 0) + 1;
  if (save.chest < CHEST_WINS) return 0;
  save.chest = 0;
  const v = chestReward(save.lvl || 1);
  save.coins += v;
  return v;
}

// сохранение: испорченные задания — просто сгенерируются заново
export function sanitizeQuests(q) {
  if (!q || typeof q !== 'object' || typeof q.day !== 'string' || !Array.isArray(q.list)) return null;
  const list = q.list
    .filter((it) => it && typeof it === 'object' && it.id in KINDS)
    .slice(0, 3)
    .map((it) => {
      const goal = Math.max(1, Math.min(10000, Math.floor(Number(it.goal)) || 1));
      const have = Math.max(0, Math.min(goal, Math.floor(Number(it.have)) || 0));
      return { id: it.id, goal, have, done: !!it.done && have >= goal, r: Math.max(0, Math.min(1e5, Math.floor(Number(it.r)) || 0)) };
    });
  return list.length ? { day: q.day, list } : null;
}
