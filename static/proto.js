// Прототип игровых заданий: четыре разных способа отвечать. Материал учебный, не из банка теста, ответы никуда
// не отправляются: страница нужна, чтобы тестеры и дизайнер сравнили форматы с обычными экранами теста.
'use strict';
(() => {
  // ---------- материал ----------
  const ORDER = {
    title: 'Порядок работ',
    text: 'Команда делает приложение для записи в спортзал. Расставьте шаги в том порядке, в каком вы бы их делали.',
    // в порядке по ключу
    steps: [
      'Поговорить с пятью посетителями о том, как они записываются сейчас',
      'Описать главный сценарий: записаться на тренировку за минуту',
      'Нарисовать кликабельный макет трех экранов',
      'Показать макет трем посетителям и поправить',
      'Собрать первую версию для одного зала',
    ],
    why: 'Сначала понять, как люди записываются сейчас, потом описать главный сценарий, проверить его на дешевом макете и только после этого программировать.',
  };
  const TABLE = {
    title: 'Найдите ошибку',
    text: 'Кофейня у корпуса считала выручку за неделю. В одной ячейке ошибка. Нажмите на нее.',
    head: ['День', 'Продано', 'Цена, ₽', 'Выручка, ₽'],
    rows: [['Пн', 12, 350, '4 200'], ['Вт', 9, 350, '3 150'], ['Ср', 14, 350, '4 200'], ['Чт', 11, 350, '3 850'], ['Пт', 17, 350, '5 950']],
    wrong: [2, 3],
    why: 'В среду 14 × 350 = 4 900 ₽, а в таблице 4 200 — число скопировано из понедельника.',
  };
  const BUDGET = {
    title: 'Бюджет',
    text: 'На стенд для дня открытых дверей у команды 30 000 ₽. Распределите их ползунками так, чтобы потратить все.',
    total: 30000,
    items: [
      { id: 'poster', name: 'Печать плаката', hint: 'один большой плакат' },
      { id: 'screen', name: 'Аренда экрана', hint: 'чтобы показывать работу прототипа' },
      { id: 'flyers', name: 'Листовки', hint: 'раздавать гостям' },
      { id: 'prizes', name: 'Призы для викторины', hint: 'привлечь людей к стенду' },
      { id: 'reserve', name: 'Резерв', hint: 'на непредвиденное' },
    ],
    // проверки: [условие, что хорошо, что плохо]
    checks: [
      [(v) => v.reserve >= 3000, 'Есть резерв не меньше 10 %: что-то всегда дорожает или ломается.', 'Нет резерва хотя бы 10 %: любая неожиданность оставит стенд недоделанным.'],
      [(v) => v.screen >= 8000, 'На экран заложено достаточно: показ работающего прототипа — главное на стенде.', 'На экран почти ничего: без показа работы стенд превращается в плакат.'],
      [(v) => v.prizes <= 6000, 'Призы не съели бюджет.', 'На призы больше пятой части: люди придут за подарком, а не к проекту.'],
    ],
  };
  const CHAT = {
    title: 'Переписка',
    text: 'Вы ведете проект. Пишет участница команды. Выберите, что ответить.',
    who: 'Аня',
    steps: [
      {
        msg: 'Привет. Я не успеваю сделать свою часть к пятнице, работы там больше, чем казалось.',
        options: [
          { text: 'Давай созвонимся на 10 минут: покажешь, что осталось, и решим, что отдать или упростить.', eff: 2, reply: 'Давай, через полчаса удобно.' },
          { text: 'Ладно, доделаю за тебя в выходные.', eff: 1, reply: 'Ой, спасибо. Но там сложная часть, я бы хотела понять, как ее сделать.' },
          { text: 'Ты же сама называла этот срок. Постарайся успеть.', eff: 0, reply: 'Я стараюсь. Просто предупреждаю заранее.' },
        ],
      },
      {
        msg: 'Осталось подключить оплату и написать тексты для экранов. Оплата — самое сложное.',
        options: [
          { text: 'Тексты отдам Диме, оплата за тобой. Заказчику напишу, что оплата будет в тестовом режиме.', eff: 2, reply: 'Отлично, так успею.' },
          { text: 'Сиди над оплатой до упора, тексты потом как-нибудь.', eff: 1, reply: 'Хорошо, но тексты тогда точно не успеем.' },
          { text: 'Оплату пока выкинем, заказчик не заметит.', eff: 0, reply: 'А если заметит на показе?' },
        ],
      },
    ],
    why: 'Лучше всего — быстро разобраться, что именно осталось, и перераспределить работу, а заказчика предупредить заранее. Сделать за человека или надавить — значит не решить проблему, а спрятать ее.',
  };

  const FACTS = {
    title: 'Факт или мнение',
    text: 'Команда собрала заметки после показа прототипа. Для каждой фразы отметьте: это проверяемый факт или мнение/догадка.',
    items: [
      { text: 'Из двенадцати студентов семеро не нашли кнопку записи с первого раза.', fact: true },
      { text: 'Кнопка не нравится пользователям, потому что она слишком светлая.', fact: false },
      { text: 'Среднее время заполнения формы сократилось с 95 до 48 секунд.', fact: true },
      { text: 'Если добавить темную тему, заявок точно станет вдвое больше.', fact: false },
      { text: 'На двух старых смартфонах таблица ушла за правый край экрана.', fact: true },
    ],
    why: 'Факт можно проверить по записям или замерам (сколько человек, сколько секунд, на каких экранах). Причины без проверки и прогнозы «точно станет вдвое больше» — мнения и гипотезы.',
  };
  const REVIEW = {
    title: 'Найдите два риска',
    text: 'Участник команды собирается опубликовать отчет и репозиторий проекта в открытом доступе. Выберите ровно две опасные строки.',
    lines: [
      '1. В README добавили описание цели проекта и инструкцию запуска на localhost.',
      '2. В папку docs положили таблицу с ФИО и телефонами 40 опрошенных студентов.',
      '3. Графики итогов сохранили в PNG без привязки к конкретным фамилиям.',
      '4. В файле config.py оставили рабочий API-ключ платежного сервиса для примера.',
      '5. В презентацию добавили слайд с ограничениями текущей версии прототипа.',
      '6. Список библиотек зафиксировали в requirements.txt с точными версиями.',
    ],
    risks: [1, 3],
    why: 'Опасны строка 2 (утечка персональных данных участников опроса) и строка 4 (утечка рабочего ключа API в публичный репозиторий). Остальные строки — нормальная практика.',
  };

  // ---------- общее ----------
  const tasks = [order, table, budget, chat, facts, review];
  const results = [];
  let at = -1;
  const rub = (x) => `${x.toLocaleString('ru-RU')} ₽`;

  function screen(t, i, body, check) {
    const err = h('p', { class: 'error', role: 'alert' });
    const verdict = h('div', { class: 'verdict', 'aria-live': 'polite' });
    const nextBtn = h('button', { class: 'btn primary', type: 'button', hidden: true, onclick: () => go(i + 1) }, i === tasks.length - 1 ? 'Итоги' : 'Следующее задание');
    const checkBtn = h('button', { class: 'btn primary', type: 'button', onclick: () => {
      const r = check();
      if (r.error) { err.textContent = r.error; return; }
      err.textContent = '';
      results[i] = { title: t.title, score: r.score, seconds: Math.round((Date.now() - started) / 1000) };
      verdict.replaceChildren(h('p', { class: 'score' }, `${r.score} из 100`), ...r.lines.map((l) => h('p', { class: 'small' }, l)));
      checkBtn.hidden = true; nextBtn.hidden = false; body.classList.add('locked'); nextBtn.focus();
    } }, 'Проверить');
    const started = Date.now();
    // любой ответ убирает прошлую подсказку об ошибке
    body.addEventListener('click', () => { err.textContent = ''; });
    body.addEventListener('input', () => { err.textContent = ''; });
    mount(topline(h('a', { href: './' }, 'В начало')),
      h('p', { class: 'kicker' }, `Задание ${i + 1} из ${tasks.length} · прототип`),
      h('h1', { tabindex: '-1' }, t.title), h('p', { class: 'lead' }, t.text), body, err, verdict,
      h('div', { class: 'actions' }, checkBtn, nextBtn));
    document.querySelector('h1').focus();
    return { checkBtn, nextBtn };
  }

  function go(i) {
    at = i;
    window.scrollTo(0, 0);
    if (i >= tasks.length) { finish(); return; }
    tasks[i](i);
  }

  // ---------- 1. перетаскивание ----------
  function order(i) {
    const t = ORDER;
    // перемешано, но не по ключу
    let cur = [3, 0, 4, 2, 1];
    const list = h('ol', { class: 'drag-list' });
    const draw = (focusIdx, focusDir) => {
      list.replaceChildren(...cur.map((k, pos) => h('li', { class: 'drag-item', dataset: { k } },
        h('span', { class: 'grip', 'aria-hidden': 'true', onpointerdown: (e) => grab(e, pos) }, '⋮⋮'),
        h('span', { class: 'drag-text' }, t.steps[k]),
        h('span', { class: 'drag-btns' },
          h('button', { type: 'button', class: 'btn quiet small', 'aria-label': `Выше: ${t.steps[k]}`, disabled: pos === 0, onclick: () => move(pos, -1) }, '↑'),
          h('button', { type: 'button', class: 'btn quiet small', 'aria-label': `Ниже: ${t.steps[k]}`, disabled: pos === cur.length - 1, onclick: () => move(pos, 1) }, '↓')))));
      if (focusIdx !== undefined) {
        const b = list.children[focusIdx].querySelectorAll('button')[focusDir < 0 ? 0 : 1];
        (b.disabled ? list.children[focusIdx].querySelector('button:not([disabled])') : b).focus();
      }
    };
    const move = (pos, d) => {
      const to = pos + d;
      [cur[pos], cur[to]] = [cur[to], cur[pos]];
      draw(to, d);
    };
    // Перетаскивание за ручку: пока палец двигается, пункт меняется местами с тем, над которым он оказался.
    const grab = (e, pos) => {
      e.preventDefault();
      let from = pos;
      const li = list.children[from];
      li.classList.add('dragging');
      const moveTo = (ev) => {
        const items = [...list.children];
        const over = items.findIndex((x) => { const r = x.getBoundingClientRect(); return ev.clientY >= r.top && ev.clientY <= r.bottom; });
        if (over >= 0 && over !== from) {
          const [k] = cur.splice(from, 1);
          cur.splice(over, 0, k);
          from = over;
          draw();
          list.children[from].classList.add('dragging');
        }
      };
      const up = () => { document.removeEventListener('pointermove', moveTo); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); draw(); };
      document.addEventListener('pointermove', moveTo);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', up);
    };
    draw();
    const body = h('div', {}, h('p', { class: 'small muted' }, 'Тащите за ⋮⋮ или двигайте стрелками.'), list);
    screen(t, i, body, () => {
      // доля пар шагов, стоящих в правильном порядке
      let ok = 0, all = 0;
      for (let a = 0; a < cur.length; a++) for (let b = a + 1; b < cur.length; b++) { all++; if (cur[a] < cur[b]) ok++; }
      const score = Math.round((ok / all) * 100);
      return { score, lines: [`Верно стоят ${ok} пар шагов из ${all}.`, `По ключу: ${t.steps.map((s, n) => `${n + 1}) ${s}`).join('; ')}.`, t.why] };
    });
  }

  // ---------- 2. найти ошибку ----------
  function table(i) {
    const t = TABLE;
    let picked = null;
    const cells = [];
    const tbl = h('table', { class: 'find' },
      h('thead', {}, h('tr', {}, t.head.map((x) => h('th', { scope: 'col' }, x)))),
      h('tbody', {}, t.rows.map((row, r) => h('tr', {}, row.map((v, c) => {
        const b = h('button', { type: 'button', class: 'cell', 'aria-pressed': 'false', 'aria-label': `${t.head[c]}, ${row[0]}: ${v}`,
          onclick: () => { picked = [r, c]; cells.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false')); } }, String(v));
        cells.push(b);
        return h('td', {}, b);
      })))));
    const body = h('div', { class: 'scroll', role: 'region', 'aria-label': 'Таблица выручки', tabindex: '0' }, tbl);
    screen(t, i, body, () => {
      if (!picked) return { error: 'Нажмите на ячейку, в которой ошибка.' };
      const hit = picked[0] === t.wrong[0] && picked[1] === t.wrong[1];
      const sameRow = picked[0] === t.wrong[0];
      return { score: hit ? 100 : sameRow ? 40 : 0, lines: [hit ? 'Верно.' : sameRow ? 'Строка верная, но ошибка в другой ячейке.' : 'Не та ячейка.', t.why] };
    });
  }

  // ---------- 3. бюджет ----------
  function budget(i) {
    const t = BUDGET;
    const v = Object.fromEntries(t.items.map((x) => [x.id, 6000]));
    const sum = () => Object.values(v).reduce((a, b) => a + b, 0);
    const left = h('p', { class: 'budget-left', 'aria-live': 'polite' });
    const bar = h('meter', { min: '0', max: String(t.total), 'aria-label': 'Распределено' });
    const paint = () => {
      const s = sum();
      left.textContent = s === t.total ? `Распределено все: ${rub(s)}` : s < t.total ? `Осталось распределить ${rub(t.total - s)}` : `Перерасход ${rub(s - t.total)}`;
      left.classList.toggle('over', s > t.total);
      bar.value = Math.min(s, t.total);
    };
    const rows = t.items.map((x) => {
      const out = h('output', { for: `b-${x.id}` }, rub(v[x.id]));
      return h('div', { class: 'field budget' },
        h('label', { for: `b-${x.id}` }, h('strong', {}, x.name), h('span', { class: 'muted small' }, ` · ${x.hint}`)),
        h('div', { class: 'budget-row' },
          h('input', { type: 'range', id: `b-${x.id}`, min: '0', max: String(t.total), step: '1000', value: String(v[x.id]),
            oninput: (e) => { v[x.id] = Number(e.target.value); out.textContent = rub(v[x.id]); paint(); } }), out));
    });
    paint();
    screen(t, i, h('div', {}, left, bar, rows), () => {
      if (sum() !== t.total) return { error: sum() < t.total ? 'Потратьте все 30 000 ₽.' : 'Сумма больше 30 000 ₽.' };
      const lines = t.checks.map(([ok, good, bad]) => (ok(v) ? `✓ ${good}` : `✗ ${bad}`));
      const passed = t.checks.filter(([ok]) => ok(v)).length;
      return { score: Math.round((passed / t.checks.length) * 100), lines };
    });
  }

  // ---------- 4. переписка ----------
  function chat(i) {
    const t = CHAT;
    const log = h('div', { class: 'chat', 'aria-live': 'polite' });
    const picks = h('div', { class: 'chat-picks' });
    const chosen = [];
    const bubble = (who, text) => h('div', { class: `bubble ${who === 'me' ? 'me' : 'them'}` }, who === 'me' ? null : h('span', { class: 'who' }, t.who), text);
    let ctl = null;
    const step = (n) => {
      log.append(bubble('them', t.steps[n].msg));
      picks.replaceChildren(h('p', { class: 'small muted' }, `Ваш ответ (шаг ${n + 1} из ${t.steps.length}):`), ...t.steps[n].options.map((o) => h('button', { type: 'button', class: 'pick', onclick: () => {
        chosen[n] = o;
        log.append(bubble('me', o.text), bubble('them', o.reply));
        if (n + 1 < t.steps.length) step(n + 1);
        else {
          picks.replaceChildren(h('p', { class: 'small muted' }, 'Диалог закончен.'));
          if (ctl) { ctl.checkBtn.disabled = false; ctl.checkBtn.focus(); }
        }
      } }, o.text)));
    };
    step(0);
    ctl = screen(t, i, h('div', {}, log, picks), () => {
      if (chosen.length < t.steps.length) return { error: 'Доведите переписку до конца.' };
      const pts = chosen.reduce((a, o) => a + o.eff, 0);
      const max = t.steps.length * 2;
      return { score: Math.round((pts / max) * 100), lines: chosen.map((o, n) => `Ответ ${n + 1}: ${['слабый', 'так себе', 'сильный'][o.eff]}.`).concat(t.why) };
    });
    ctl.checkBtn.disabled = true;
  }

  // ---------- 5. факт или мнение ----------
  function facts(i) {
    const t = FACTS;
    const ans = new Array(t.items.length).fill(null);
    const list = h('ul', { class: 'fact-list' }, t.items.map((it, idx) => {
      const bF = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { ans[idx] = true; bF.setAttribute('aria-pressed', 'true'); bM.setAttribute('aria-pressed', 'false'); } }, 'Факт');
      const bM = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => { ans[idx] = false; bM.setAttribute('aria-pressed', 'true'); bF.setAttribute('aria-pressed', 'false'); } }, 'Мнение');
      return h('li', { class: 'fact-row' }, h('span', {}, it.text), h('div', { class: 'fact-btns' }, bF, bM));
    }));
    screen(t, i, list, () => {
      if (ans.some((x) => x === null)) return { error: 'Отметьте все пять фраз.' };
      const ok = t.items.filter((it, idx) => ans[idx] === it.fact).length;
      return { score: Math.round((ok / t.items.length) * 100), lines: [`Верно определено ${ok} из ${t.items.length}.`, t.why] };
    });
  }

  // ---------- 6. найди два риска ----------
  function review(i) {
    const t = REVIEW;
    const picked = new Set();
    const list = h('ul', { class: 'line-list' }, t.lines.map((line, idx) => {
      const b = h('button', { type: 'button', class: 'line-btn', 'aria-pressed': 'false', onclick: () => {
        if (picked.has(idx)) picked.delete(idx);
        else if (picked.size < 2) picked.add(idx);
        else return;
        b.setAttribute('aria-pressed', picked.has(idx) ? 'true' : 'false');
      } }, line);
      return h('li', {}, b);
    }));
    screen(t, i, list, () => {
      if (picked.size !== 2) return { error: 'Выберите ровно две опасные строки.' };
      const hits = t.risks.filter((r) => picked.has(r)).length;
      return { score: hits === 2 ? 100 : hits === 1 ? 40 : 0, lines: [hits === 2 ? 'Оба риска найдены.' : hits === 1 ? 'Найден один риск из двух.' : 'Риски не найдены.', t.why] };
    });
  }

  // ---------- итоги ----------
  function finish() {
    mount(topline(h('a', { href: './' }, 'В начало')),
      h('h1', { tabindex: '-1' }, 'Итоги прототипа'),
      h('p', { class: 'lead' }, 'Ответы никуда не сохранялись: это проверка формата, а не замер.'),
      h('ul', { class: 'comp-list' }, results.map((r) => h('li', {}, h('span', { class: 'name' }, r.title), h('span', { class: 'meta' }, `${r.score} из 100 · ${r.seconds} с`)))),
      h('h2', {}, 'Что нам важно узнать'),
      h('ul', {},
        h('li', {}, 'Какое задание было интереснее обычного экрана теста, а какое — скучнее.'),
        h('li', {}, 'Где было непонятно, что делать.'),
        h('li', {}, 'Захотелось бы пройти тест целиком в таком виде.')),
      h('p', { class: 'small' }, 'Напишите это тому, кто прислал ссылку.'),
      h('div', { class: 'actions' }, h('button', { class: 'btn', type: 'button', onclick: () => { results.length = 0; go(0); } }, 'Пройти еще раз')));
    document.querySelector('h1').focus();
    return { checkBtn, nextBtn };
  }

  // ---------- старт ----------
  mount(topline(h('a', { href: './' }, 'В начало')),
    h('h1', {}, 'Игровые задания'),
    h('p', { class: 'lead' }, 'Прототип: шесть заданий, у каждого свой способ ответить. Займет 4–5 минут.'),
    h('div', { class: 'note' }, 'Задания учебные, ответы никуда не отправляются. Нам важно понять, какие форматы интереснее обычных экранов теста.'),
    h('ol', {}, [ORDER, TABLE, BUDGET, CHAT, FACTS, REVIEW].map((t, n) => h('li', {}, `${t.title} — ${['перетаскивание', 'нажать на ячейку', 'ползунки', 'выбор реплик', 'факт или мнение', 'найти два риска'][n]}`))),
    h('div', { class: 'actions' }, h('button', { class: 'btn primary', type: 'button', onclick: () => go(0) }, 'Начать')));
})();
