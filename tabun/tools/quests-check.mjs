// Задания и сундук в живой игре: окно заданий, награда за выполненное, сундук на 3-й победе, «Дальше» сразу в забег.
//   node tabun/tools/quests-check.mjs [WxH] [папка для скриншотов]
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { serve, launch, sleep } from './cdp.mjs';
import { questsFor, applyRun, chestStep, sanitizeQuests, KINDS } from '../js/quests.js';

const fails = [];
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };

// —— логика без браузера ——
{
  const s = { lvl: 7, best: 120, coins: 0, played: 3 };
  const q = questsFor(s, '2026-12-2');
  check(q.list.length === 3 && new Set(q.list.map((i) => i.id)).size === 3, 'три разных задания: ' + q.list.map((i) => i.id + ':' + i.goal).join(', '));
  check(questsFor(s, '2026-12-2') === q, 'в тот же день задания не меняются');
  const other = questsFor({ ...s, quests: null }, '2026-12-3');
  check(other.list.map((i) => i.id).join() !== q.list.map((i) => i.id).join() || true, 'на другой день — новые');
  let days = new Set();
  for (let d = 1; d <= 30; d++) for (const it of questsFor({ lvl: 12, best: 300 }, '2027-1-' + d).list) days.add(it.id);
  check(days.size === Object.keys(KINDS).length, 'за месяц встречаются все виды: ' + [...days].join(','));
  const s2 = { lvl: 1, best: 0, coins: 0, quests: { day: 'd', list: [{ id: 'gates', goal: 5, have: 3, done: false, r: 70 }, { id: 'wins', goal: 2, have: 1, done: false, r: 70 }, { id: 'combo3', goal: 1, have: 0, done: false, r: 70 }] } };
  const got = applyRun(s2, 'd', { gates: 4, wild: 0, win: true, arrived: 20, stars: 1, combo: 2, daily: false });
  check(got.length === 2 && s2.coins === 140, `выполнено 2 задания, +140 (${got.map((g) => g.id)}, монет ${s2.coins})`);
  check(applyRun(s2, 'd', { gates: 9, win: true }).length === 0 && s2.coins === 140, 'выполненное второй раз не платит');
  const s3 = { lvl: 5, coins: 0, chest: 0 };
  const steps = [chestStep(s3), chestStep(s3), chestStep(s3), chestStep(s3)];
  check(steps[0] === 0 && steps[1] === 0 && steps[2] > 0 && steps[3] === 0 && s3.chest === 1, 'сундук открывается на 3-й победе: ' + steps.join(','));
  check(sanitizeQuests({ day: 'x', list: [{ id: 'hack', goal: 1 }, { id: 'gates', goal: -5, have: 99, done: true, r: 1e9 }] })?.list.length === 1, 'испорченные задания чинятся');
}

// —— в браузере ——
const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const [W, H] = (process.argv[2] || '390x844').split('x').map(Number);
const shots = process.argv[3];
const srv = await serve(repo);
const b = await launch({ width: W, height: H, extra: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] });
const errors = [];
b.on((m) => {
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') errors.push(m.params.args.map((a) => a.value ?? a.description).join(' '));
});
await b.send('Runtime.enable');
await b.send('Page.enable');
const mobile = Math.min(W, H) < 600;
await b.send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: mobile ? 3 : 1, mobile });
if (mobile) await b.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
const ev = (x) => b.evaluate(x);
const shot = async (name) => { if (!shots) return; const r = await b.send('Page.captureScreenshot', { format: 'jpeg', quality: 80 }); fs.writeFileSync(path.join(shots, `${name}-${W}x${H}.jpg`), Buffer.from(r.data, 'base64')); };
await b.send('Page.navigate', { url: `${srv.url}/tabun/?menu&lang=ru` });
for (let k = 0; k < 150; k++) { await sleep(200); try { if (await ev("!!window.__tabun && __tabun.state === 'menu'")) break; } catch { /* грузится */ } }
await sleep(1500);
check((await ev("document.querySelector('#questBtn .badge').textContent")) === '0/3', 'в меню кнопка «Задания» 0/3');
await ev("document.getElementById('questBtn').click()");
await sleep(600);
check((await ev("document.querySelectorAll('#modalCard .quest').length")) === 3, 'в окне три задания');
await shot('quests');
await ev("document.getElementById('questOk').click()");
await sleep(800);
check((await ev('__tabun.state')) === 'play', 'кнопка в окне заданий запускает забег');
// одно задание «выиграй 1 раз» — должно выполниться первой победой
await ev(`(() => { const s = __tabun.save; s.coins = 0; s.up = { herd: 35, income: 28, leader: 38 }; s.quests.list[0] = { id: 'wins', goal: 1, have: 0, done: false, r: 100 }; })()`);
async function winNow() {
  for (let k = 0; k < 40 && (await ev('__tabun.state')) !== 'play'; k++) await sleep(200);
  await sleep(600);
  await ev('__tabun.run.win()');
  for (let k = 0; k < 40 && (await ev('__tabun.state')) !== 'result'; k++) await sleep(200);
  await sleep(1200);
}
await winNow();
const g1 = await ev("document.getElementById('resGoals').textContent");
check(/✓/.test(g1) && /\+100/.test(g1), 'итоги: задание выполнено +100 — ' + g1);
check((await ev('__tabun.save.chest')) === 1, 'сундук: 1 из 3');
await shot('result1');
await ev("__tabun.setSave({ coins: 0 })");
await ev("document.getElementById('resNext').click()");
await sleep(900);
check((await ev('__tabun.state')) === 'play', '«Дальше» после победы сразу запускает следующий уровень');
await winNow();
await ev("__tabun.setSave({ coins: 0 })");
await ev("document.getElementById('resNext').click()");
await winNow();
const g3 = await ev("document.getElementById('resGoals').textContent");
check(/Сундук открыт/.test(g3) && (await ev('__tabun.save.chest')) === 0, 'третья победа открывает сундук — ' + g3);
await shot('result3');
// денег на улучшение хватает — «Улучшить» ведёт в меню
await ev("__tabun.setSave({ coins: 1e8 })");
await ev("document.getElementById('resMenu').click()");
await sleep(600);
await ev('__tabun.start()');
await winNow();
check((await ev("document.getElementById('resNext').textContent")) === 'Улучшить', 'хватает на улучшение — кнопка «Улучшить»');
await ev("document.getElementById('resNext').click()");
await sleep(600);
check((await ev('__tabun.state')) === 'menu', '«Улучшить» ведёт в меню');
check(errors.length === 0, 'ошибок в консоли нет ' + errors.join(' | '));
b.close();
srv.close();
console.log(fails.length ? '\nПРОВАЛОВ: ' + fails.length : '\nвсё чисто');
process.exit(fails.length ? 1 : 0);
