export const GROUPS = {
  tasks: ['Что обработать', { surf: 'Поверхности', tool: 'Инструменты', skin: 'Руки и кожа', waste: 'Медицинские отходы', air: 'Воздух', wash: 'Бельё' }],
  spheres: ['Где', { med: 'Медицина', kid: 'Детские учреждения', beauty: 'Салоны красоты', food: 'Пищевое производство', vet: 'Ветеринария' }],
  form: ['Форма', { conc: 'Концентрат', ready: 'Готовый раствор', tab: 'Таблетки', pow: 'Порошок', gran: 'Гранулы', gel: 'Гель', wipe: 'Салфетки', soap: 'Мыло' }],
  acts: ['Действующее вещество', { chlor: 'Хлор', oxy: 'Перекись водорода', alc: 'Спирт', ald: 'Альдегид', quat: 'ЧАС', guan: 'Гуанидин', amine: 'Амин', acid: 'Кислота' }],
};
const norm = (s) => String(s).toLowerCase().replaceAll('ё', 'е').replace(/[^a-zа-я0-9+]+/g, ' ').trim();
const EN = "qwertyuiop[]asdfghjkl;'zxcvbnm,.", RU = 'йцукенгшщзхъфывапролджэячсмитьбю', ru = (s) => [...s.toLowerCase()].map((c) => RU[EN.indexOf(c)] ?? c).join('');
const has = (p, key, v) => (Array.isArray(p[key]) ? p[key].includes(v) : p[key] === v);
// Внутри группы «или», между группами «и». except нужен, чтобы посчитать варианты той же группы.
export function filter(list, sel = {}, query = '', except) {
  const hit = (p, q) => { const h = norm(`${p.name} ${p.comp} ${p.acts.map((a) => GROUPS.acts[1][a]).join(' ')}`), n = norm(q); return n.split(' ').every((w) => h.includes(w)) || norm(p.name).replaceAll(' ', '').includes(n.replaceAll(' ', '')); };
  const q = query.trim(), rows = list.filter((p) => Object.keys(GROUPS).every((g) => g === except || !sel[g]?.length || sel[g].some((v) => has(p, g, v)))); if (!norm(q)) return q && !/[a-zа-я0-9]/i.test(q) ? [] : rows;
  const a = rows.filter((p) => hit(p, q)); return a.length ? a : rows.filter((p) => norm(ru(q)) && hit(p, ru(q)));
}
export const count = (list, sel, q, g, v) => filter(list, sel, q, g).filter((p) => has(p, g, v)).length;
export const plural = (n, a, b, c) => { const x = n % 100, y = n % 10; return x > 10 && x < 20 ? c : y === 1 ? a : y > 1 && y < 5 ? b : c; };
export function setQty(cart, key, n) { const c = { ...cart }, v = Math.max(0, Math.min(9999, Math.floor(+n) || 0)); if (v) c[key] = v; else delete c[key]; return c; }
export const lines = (list, cart) => Object.entries(cart).map(([k, n]) => { const i = k.indexOf('|'), p = list.find((x) => x.id === +k.slice(0, i)); return p?.sizes.includes(k.slice(i + 1)) ? { key: k, name: p.name, size: k.slice(i + 1), n } : null; }).filter(Boolean);
export function check(d) { const e = {}, s = (k) => String(d[k] ?? '').trim(), p = s('tel').replace(/\D/g, ''); if (!s('org')) e.org = 'Напишите название организации'; if (!s('name')) e.name = 'Напишите, как к вам обращаться'; if (p.length < 10 || p.length > 15) e.tel = 'Проверьте номер телефона'; if (s('email') && !/^\S+@\S+\.\S{2,}$/.test(s('email'))) e.email = 'Проверьте адрес почты'; return e; }
