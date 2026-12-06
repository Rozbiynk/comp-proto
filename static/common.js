// Общий код страниц. Разметка собирается через h(), без innerHTML: тексты из банка и от модели попадают как текст.
'use strict';

function h(tag, attrs, ...children) {
  const svg = ['svg', 'path', 'line', 'circle', 'rect', 'text', 'g', 'polyline', 'title'].includes(tag);
  const el = svg ? document.createElementNS('http://www.w3.org/2000/svg', tag) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === 'class') el.setAttribute('class', v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, v);
  }
  for (const c of children.flat(Infinity)) {
    if (c === null || c === undefined || c === false) continue;
    el.append(c.nodeType ? c : document.createTextNode(String(c)));
  }
  return el;
}

async function api(path, body) {
  const opt = body === undefined ? {} : { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) };
  const r = await fetch(path, { credentials: 'same-origin', ...opt });
  let data = null;
  try { data = await r.json(); } catch (e) { /* пустой ответ */ }
  if (!r.ok) { const err = new Error((data && data.error) || `Ошибка ${r.status}`); err.status = r.status; throw err; }
  return data;
}

const qs = (name) => new URLSearchParams(location.search).get(name);
const app = () => document.getElementById('app');
function mount(...nodes) { app().replaceChildren(...nodes.flat(Infinity).filter(Boolean)); }
function fatal(e) { mount(h('h1', {}, 'Не получилось'), h('p', { class: 'error' }, e.message || String(e)), h('p', {}, h('a', { href: './' }, 'На главную'))); }

const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* частный режим */ } },
};

const LEVELS = { 1: 'Начальный', 2: 'Базовый', 3: 'Квалифицированный', 4: 'Профессиональный' };
// Вниз, а не к ближайшему: 49,9 % — это еще уровень 2, и «50 %» рядом с ним выглядело бы ошибкой.
const pct = (x) => (x === null || x === undefined ? '—' : `${Math.floor(x + 1e-9)} %`);
const date = (iso) => (iso ? new Date(iso).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }) : '');

/** Уровень: четыре деления и подпись — не только цветом. */
function levelBadge(level, withName = true) {
  // Заданий не было (опыт не заявлен) — уровня нет: «не проверяли» не равно «не знает».
  if (level === null || level === undefined) {
    return h('span', { class: 'level none' }, h('span', { class: 'meter', 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')), h('span', {}, 'нет оценки'));
  }
  return h('span', { class: 'level' },
    h('span', { class: 'meter', dataset: { l: level }, 'aria-hidden': 'true' }, h('i'), h('i'), h('i'), h('i')),
    h('span', {}, withName ? `${level} · ${LEVELS[level]}` : `уровень ${level}`));
}

function trendBadge(t, hasPrev) {
  if (t === null || t === undefined) return h('span', { class: 'trend muted' }, hasPrev ? 'раньше не оценивалось' : 'первый замер');
  if (t > 0) return h('span', { class: 'trend up' }, 'выросло');
  if (t < 0) return h('span', { class: 'trend down' }, 'упало');
  return h('span', { class: 'trend muted' }, 'без изменений');
}

/** Плитка итога по hard или soft: средний процент по оцененным компетенциям. */
function integralTile(name, v) {
  return h('div', { class: 'tile' }, h('div', { class: 'k' }, name), h('div', { class: 'v' }, pct(v.pct)), h('div', { class: 's' }, levelBadge(v.level)),
    v.graded < v.total ? h('div', { class: 's' }, `оценено ${v.graded} из ${v.total}`) : null);
}

function topline(...links) {
  return h('div', { class: 'topline' }, h('a', { class: 'brand', href: './' }, 'Тест проектных компетенций'), h('span', {}, links));
}

function foot(cfg) {
  return h('footer', { class: 'foot' },
    h('p', {}, 'Прототип для показа. Все студенты здесь придуманы. ', cfg ? cfg.keys_note : ''),
    cfg ? h('p', {}, `Банк заданий ${cfg.bank_version}, версия подсчета ${cfg.scoring_version}.`) : null);
}

// Склонение по числу: plural(22, 'экран', 'экрана', 'экранов') → «экрана».
function plural(n, one, few, many) {
  const a = Math.abs(n) % 100, b = a % 10;
  return a > 10 && a < 20 ? many : b === 1 ? one : b > 1 && b < 5 ? few : many;
}

// Время теста из плана: без областей опыта и добавка за каждую область.
function planMinutes(plan) {
  const base = plan.reduce((x, b) => x + b.min, 0);
  const hard = plan.find((b) => b.per_area) || {};
  return { base, area: hard.per_area ? hard.per_area.min : 0 };
}
