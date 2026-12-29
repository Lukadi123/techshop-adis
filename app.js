/* TechShop — прототип на веб продавница (ХЗ3, АДИС)
   Податоците се чуваат во localStorage и одговараат на логичкиот модел од ХЗ2:
   proizvod, korisnik, naracka, stavka_naracka, plakanje, pratka, preporaka, popust. */

const DB = {
  proizvod: [
    { id: 1, ime: "iPhone 13 128GB", kategorija: "Телефон", cena: 21990, zaliha: 7, spec: "6,1\" · A15 Bionic · 128 GB", slika: "📱", prodadeno: 24 },
    { id: 2, ime: "Полнач 20W USB-C", kategorija: "Додаток", cena: 2990, zaliha: 18, spec: "20 W · USB-C · 1 м", slika: "🔌", prodadeno: 61 },
    { id: 3, ime: "Заштитно стакло 9H", kategorija: "Додаток", cena: 590, zaliha: 44, spec: "9H тврдина · tempered", slika: "🛡️", prodadeno: 88 },
    { id: 4, ime: "Силиконска маска", kategorija: "Додаток", cena: 890, zaliha: 31, spec: "силикон · црна/сина", slika: "🧰", prodadeno: 74 },
    { id: 5, ime: "Samsung Galaxy A55", kategorija: "Телефон", cena: 18990, zaliha: 5, spec: "6,6\" · 128 GB · 5G", slika: "📱", prodadeno: 19 },
    { id: 6, ime: "Jabra Elite 4", kategorija: "Аудио", cena: 3490, zaliha: 9, spec: "ANC · 28 h батерија", slika: "🎧", prodadeno: 27 },
    { id: 7, ime: "Powerbank 10.000 mAh", kategorija: "Додаток", cena: 1990, zaliha: 12, spec: "10.000 mAh · 22,5 W", slika: "🔋", prodadeno: 38 },
    { id: 8, ime: "Xiaomi Redmi Note 13", kategorija: "Телефон", cena: 12490, zaliha: 3, spec: "6,7\" · 256 GB", slika: "📱", prodadeno: 15 }
  ],
  korisnik: [
    { id: 1, ime: "Ана С.", email: "ana@techshop.mk", poeni: 120, adresa: "ул. Партизанска 42, Скопје" }
  ],
  popust: [
    { id: 1, korisnik_id: 1, kod: "LOJAL10", procent: 10, vazi_do: "31.01.2027", min_iznos: 5000 }
  ],
  preporaka: [
    { id: 1, proizvod_id: 1, povrzan_id: 2, tip: "cross-sell", tezina: 0.82, osnov: "Купивте iPhone 13 — потребен е полнач USB-C" },
    { id: 2, proizvod_id: 1, povrzan_id: 3, tip: "cross-sell", tezina: 0.64, osnov: "Заштитно стакло за истиот модел" },
    { id: 3, proizvod_id: 1, povrzan_id: 4, tip: "cross-sell", tezina: 0.57, osnov: "Купувачите на iPhone 13 најчесто земаат маска" },
    { id: 4, proizvod_id: 5, povrzan_id: 7, tip: "cross-sell", tezina: 0.71, osnov: "Силен батериски резерв за 5G телефон" },
    { id: 5, proizvod_id: 5, povrzan_id: 3, tip: "cross-sell", tezina: 0.49, osnov: "Заштитно стакло за истиот модел" },
    { id: 6, proizvod_id: 8, povrzan_id: 6, tip: "cross-sell", tezina: 0.52, osnov: "Слушалки со ANC во истиот ценовен ранг" },
    { id: 7, proizvod_id: 1, povrzan_id: 7, tip: "upsell", tezina: 0.41, osnov: "Долг ден со телефон — резервна батерија" }
  ],
  naracka: [
    { id: 1039, korisnik_id: null, datum: "08.12.2026 13:05", status: "Доставена", adresa: "ул. Илинденска 9, Скопје", telefono: "071 555 210",
      stavki: [{ proizvod_id: 5, kolicina: 1, cena: 18990 }], vkupno: 19140, popust: 0, dostava: 150, plakanje: "готовина при достава" },
    { id: 1040, korisnik_id: 1, datum: "15.12.2026 09:41", status: "Доставена", adresa: "ул. Партизанска 42, Скопје", telefono: "070 123 456",
      stavki: [{ proizvod_id: 3, kolicina: 2, cena: 590 }, { proizvod_id: 4, kolicina: 1, cena: 890 }], vkupno: 2220, popust: 0, dostava: 150, plakanje: "готовина при достава" },
    { id: 1041, korisnik_id: null, datum: "20.12.2026 17:12", status: "Доставена", adresa: "бул. Партизански одреди 12, Скопје", telefono: "078 300 118",
      stavki: [{ proizvod_id: 8, kolicina: 1, cena: 12490 }, { proizvod_id: 6, kolicina: 1, cena: 3490 }], vkupno: 15980, popust: 0, dostava: 0, plakanje: "готовина при достава" },
    { id: 1042, korisnik_id: 1, datum: "27.12.2026 11:20", status: "Пратена", adresa: "ул. Партизанска 42, Скопје", telefono: "070 123 456",
      stavki: [{ proizvod_id: 1, kolicina: 1, cena: 21990 }, { proizvod_id: 2, kolicina: 1, cena: 2990 }],
      vkupno: 22362, popust: 2498, dostava: 0, plakanje: "готовина при достава" }
  ],
  pratka: [
    { id: 7778, naracka_id: 1039, kurir: "M-Kurir", status: "Доставена", ispratena: "09.12.2026", dostavena: "10.12.2026",
      istorija: [{ when: "08.12.2026 13:05", what: "Нарачката е примена", note: "" }, { when: "10.12.2026 12:30", what: "Доставена", note: "Потпишан прием · платено готовина." }] },
    { id: 7779, naracka_id: 1040, kurir: "M-Kurir", status: "Доставена", ispratena: "16.12.2026", dostavena: "17.12.2026",
      istorija: [{ when: "15.12.2026 09:41", what: "Нарачката е примена", note: "" }, { when: "17.12.2026 10:05", what: "Доставена", note: "Потврдена достава." }] },
    { id: 7780, naracka_id: 1041, kurir: "M-Kurir", status: "Доставена", ispratena: "21.12.2026", dostavena: "22.12.2026",
      istorija: [{ when: "20.12.2026 17:12", what: "Нарачката е примена", note: "" }, { when: "22.12.2026 14:20", what: "Доставена", note: "Потврдена достава." }] },
    { id: 7781, naracka_id: 1042, kurir: "M-Kurir", status: "Во транзит", ispratena: "28.12.2026", dostavena: null,
      istorija: [
        { when: "27.12.2026 11:20", what: "Нарачката е примена", note: "Нарачка Н-1042 е потврдена од системот." },
        { when: "27.12.2026 16:05", what: "Спакувана", note: "Спакувано во магацин · 2 производи." },
        { when: "28.12.2026 09:10", what: "Предадена на курир", note: "Преземено од M-Kurir, магацин Скопје." },
        { when: "29.12.2026 07:45", what: "Во транзит", note: "Пратката е кај курирот — достава денес до 17:00." }
      ] }
  ],
  migracija: [
    { id: 1, izvor: "Instagram", broj_zapisi: 142, status: "Завршена", datum: "26.12.2026" }
  ]
};

const SHIPPING = 150, FREE_ABOVE = 15000;
let state = load();
let lastAdded = null;

function load() {
  try {
    const raw = localStorage.getItem("techshop_state");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return { cart: { 1: 1, 2: 1 }, user: 1, orders: DB.naracka.slice(), pratki: DB.pratka.slice(), poeni: 120, usePoeni: true, seq: 1043, msg: "" };
}
function save() { localStorage.setItem("techshop_state", JSON.stringify(state)); }
function reset() { localStorage.removeItem("techshop_state"); state = load(); render(); }

const P = (id) => DB.proizvod.find((p) => p.id === +id);
const money = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " ден.";
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");

/* ---------- helpers за кошничка и попуст ---------- */
function cartItems() { return Object.keys(state.cart).map((id) => ({ p: P(id), k: state.cart[id] })); }
function subtotal() { return cartItems().reduce((s, it) => s + it.p.cena * it.k, 0); }
function cartCount() { return Object.values(state.cart).reduce((a, b) => a + b, 0); }
function discountPct() {
  if (!state.user) return 0;
  const d = DB.popust.find((x) => x.korisnik_id === state.user && subtotal() >= x.min_iznos);
  return d ? d.procent : 0;
}
function discountAmount() { return Math.round(subtotal() * discountPct() / 100); }
function shippingCost() {
  const s = subtotal(); if (!s) return 0;
  return s - discountAmount() >= FREE_ABOVE ? 0 : SHIPPING;
}
function pointsUsed() {
  if (!state.user || !state.usePoeni) return 0;
  const after = subtotal() - discountAmount();
  return Math.min(state.poeni, Math.floor(after * 0.5));
}
function total() { return Math.max(0, subtotal() - discountAmount() - pointsUsed() + shippingCost()); }
function cartUpsell() {
  for (const it of cartItems()) {
    const r = DB.preporaka.find((x) => x.proizvod_id === it.p.id && !state.cart[x.povrzan_id]);
    if (r) return { r, p: P(r.povrzan_id), src: it.p };
  }
  return null;
}

/* ---------- маршрути ---------- */
function render(keepScroll) {
  const hash = location.hash.replace(/^#\/?/, "");
  const [route, arg] = hash.split("/");
  const app = document.getElementById("app");
  let html = "";
  if (!route) html = viewCatalog();
  else if (route === "p") html = viewProduct(arg);
  else if (route === "kosnicka") html = viewCart();
  else if (route === "preporaki") html = viewRecs();
  else if (route === "plakanje") html = viewCheckout();
  else if (route === "dostava") html = viewDelivery(arg);
  else if (route === "izvestai") html = viewReports();
  else if (route === "admin") html = viewAdmin();
  else html = `<div class="card"><h3>Страницата не постои</h3><p><a class="link" href="#/">Назад во каталог</a></p></div>`;
  const y = window.scrollY;
  app.innerHTML = html;
  renderChrome();
  if (keepScroll) window.scrollTo(0, y); else window.scrollTo(0, 0);
}

function renderChrome() {
  const route = location.hash.replace(/^#\/?/, "").split("/")[0];
  const items = [
    ["", "Каталог"], ["preporaki", "Препораки"], ["kosnicka", "Кошничка"], ["dostava", "Достава"], ["izvestai", "Извештаи"], ["admin", "Администрација"]
  ];
  document.getElementById("nav").innerHTML = items.map(([r, t]) =>
    `<a href="#/${r}" class="${route === r ? "on" : ""}">${t}${r === "kosnicka" && cartCount() ? ` <b>(${cartCount()})</b>` : ""}</a>`
  ).join("");

  const u = state.user ? DB.korisnik.find((k) => k.id === state.user) : null;
  document.getElementById("userbox").innerHTML = u
    ? `<span class="pill">★ ${state.poeni} поени</span><span>${esc(u.ime)}</span><button class="btn ghost sm" data-act="logout">Одјава</button>`
    : `<span>Гостин</span><button class="btn ghost sm" data-act="login">Најава</button>`;
}

/* ---------- копче „Додај“ со потврда ---------- */
let flash = null, flashTimer = null;
function addBtn(id, cls, label) {
  const on = flash && flash.id === +id;
  return `<button class="btn ${cls}${on ? " ok" : ""}" data-act="add" data-id="${id}">${on ? "✓ Додадено" : label}</button>`;
}
function toast(msg) {
  const old = document.querySelector(".toast");
  if (old) old.remove();
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `<span class="tk">✓</span><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 280); }, 1900);
}

/* ---------- каталог ---------- */
function viewCatalog() {
  return `
  <section class="hero">
    <h1>Мобилни телефони и додатоци.<br>Без чекање на пораки.</h1>
    <p>Избери телефон, додај додатоци, плати при достава. Нарачката добива број и статус веднаш,
       а препораките се гледаат уште во кошничката.</p>
    <div class="chips"><span>${DB.proizvod.length} производи</span><span>Достава 1–3 работни дена</span>
      <span>Готовина при достава</span><span>Поврат 14 дена</span></div>
  </section>
  <div class="grid">
  ${DB.proizvod.map((p) => `
    <div class="prod">
      <a class="thumb" href="#/p/${p.id}">${p.slika}</a>
      <div class="body">
        <div class="cat">${p.kategorija}</div>
        <a class="nm" href="#/p/${p.id}">${p.ime}</a>
        <div class="price">${money(p.cena)}</div>
        <div class="row">
          <span class="stock ${p.zaliha < 5 ? "low" : ""}">${p.zaliha < 5 ? "уште " + p.zaliha + " парчиња" : "на залиха: " + p.zaliha}</span>
          ${addBtn(p.id, "pri sm", "Додај")}
        </div>
      </div>
    </div>`).join("")}
  </div>`;
}

function viewProduct(id) {
  const p = P(id) || DB.proizvod[0];
  const recs = DB.preporaka.filter((r) => r.proizvod_id === p.id).sort((a, b) => b.tezina - a.tezina);
  return `
  <div class="crumbs"><a class="link" href="#/">Каталог</a> → ${p.kategorija} → ${p.ime}</div>
  <div class="cols">
    <div>
      <div class="card pcard">
        <div class="thumbbig">${p.slika}</div>
        <div style="flex:1">
          <div class="pcat">${p.kategorija}</div>
          <h2 class="pnm">${p.ime}</h2>
          <div class="pspec">${p.spec}</div>
          <div class="pprice">${money(p.cena)}</div>
          ${addBtn(p.id, "pri", "Додај во кошничка")}
          <span class="hint" style="margin-left:10px">на залиха: ${p.zaliha}</span>
        </div>
      </div>
      <div class="card">
        <h3>Опис</h3>
        <p class="ptext">${p.ime} — ${p.spec}. Оригинален производ од ${p.kategorija.toLowerCase()} категорија, со 12 месеци гаранција. Плаќање со готовина при достава или картичка.</p>
      </div>
    </div>
    <div>
      <div class="card">
        <h3>Често купено заедно <span class="tag">дополнителна продажба</span></h3>
        <div class="recgrid">
        ${recs.map((r) => { const q = P(r.povrzan_id); return `
          <div class="rec">
            <div class="thumb">${q.slika}</div>
            <div class="mid"><div class="nm">${q.ime}</div><div class="why">${r.osnov}</div></div>
            <div class="money">${money(q.cena)}</div>
            ${addBtn(q.id, "ghost sm", "+")}
          </div>`; }).join("")}
        </div>
      </div>
    </div>
  </div>`;
}

/* ---------- кошничка ---------- */
function viewCart() {
  const items = cartItems();
  if (!items.length) {
    return `<div class="pagehead"><h1>Кошничка</h1></div>
      <div class="card"><p style="margin:0">Кошничката е празна. <a class="link" href="#/">Отвори каталог</a></p></div>`;
  }
  const up = cartUpsell();
  const pct = discountPct();
  return `
  <div class="pagehead"><h1>Кошничка</h1><span class="sub">${cartCount()} производи · ${money(subtotal())}</span></div>
  <div class="crumbs"><a class="link" href="#/">Каталог</a> → Кошничка</div>
  <div class="cols">
    <div class="card">
      <table class="lines">
        <tr><th>Производ</th><th>Цена</th><th>Количина</th><th style="text-align:right">Вкупно</th></tr>
        ${items.map((it) => `
        <tr>
          <td><span class="lit">${it.p.slika}</span><span style="display:inline-block;vertical-align:middle">
            <a class="liname" href="#/p/${it.p.id}">${it.p.ime}</a>
            <span class="lisub">${it.p.kategorija} · ${it.p.spec}</span></span></td>
          <td>${money(it.p.cena)}</td>
          <td><span class="qty"><button data-act="dec" data-id="${it.p.id}">−</button><span>${it.k}</span><button data-act="inc" data-id="${it.p.id}">+</button></span></td>
          <td colspan="0" style="text-align:right;font-weight:600">${money(it.p.cena * it.k)}
            <button class="btnlink" data-act="rm" data-id="${it.p.id}">отстрани</button></td>
        </tr>`).join("")}
      </table>

      ${up ? `<div class="upsell">
        <div class="ic">${up.p.slika}</div>
        <div class="tx"><b>Дополни ја нарачката: ${up.p.ime}</b>
          <div>${up.r.osnov} · тежина на препорака ${up.r.tezina.toFixed(2)}</div></div>
        <div class="pr">${money(up.p.cena)}</div>
        ${addBtn(up.p.id, "pri sm", "Додај")}
      </div>` : ""}

      <div style="display:flex;gap:8px;align-items:center">
        <input class="codeinput" placeholder="Код за попуст (LOJAL10)">
        <button class="btn ghost sm" data-act="applycode">Примени</button>
        ${pct ? `<span class="stock">применет попуст ${pct}% за лојални корисници</span>` : `<span class="hint">попустот се пресметува автоматски за најавен корисник</span>`}
      </div>
      ${state.msg ? `<div class="banner ${state.msg.startsWith("Кодот") ? "" : "blue"}" style="margin-top:12px">${state.msg}</div>` : ""}
    </div>

    <div>
      <div class="card">
        <h3>Преглед на нарачка</h3>
        <div class="sumrow"><span>Меѓувкупно</span><span>${money(subtotal())}</span></div>
        ${pct ? `<div class="sumrow dis"><span>Попуст за лојалност (${pct}%)</span><span>− ${money(discountAmount())}</span></div>` : ""}
        <div class="sumrow"><span>Достава</span><span>${shippingCost() ? money(shippingCost()) : "бесплатна"}</span></div>
        <div class="sumrow tot"><span>За плаќање</span><span>${money(total())}</span></div>
        <a class="btn pri" style="display:block;text-align:center;margin-top:14px" href="#/plakanje">Продолжи кон плаќање</a>
        <div class="hint">${subtotal() >= FREE_ABOVE ? "Доставата е бесплатна за нарачки над " + money(FREE_ABOVE) : "Бесплатна достава за нарачки над " + money(FREE_ABOVE)}</div>
        ${pct ? `<div class="banner" style="margin-top:12px">★ Со оваа нарачка собирате ${Math.round(total() / 100)} нови поени</div>` : `<div class="banner blue" style="margin-top:12px">Најави се за да го користиш попустот за лојалност</div>`}
      </div>
      <div class="card">
        <h3>Достава</h3>
        <div class="sumrow"><span>Курирска служба</span><span>M-Kurir</span></div>
        <div class="sumrow"><span>Рок на достава</span><span>1–3 работни дена</span></div>
        <div class="sumrow"><span>Плаќање</span><span>готовина при достава</span></div>
      </div>
    </div>
  </div>`;
}

/* ---------- препораки ---------- */
function viewRecs() {
  const logged = !!state.user;
  const istorija = logged
    ? DB.naracka.filter((n) => n.korisnik_id === state.user).flatMap((n) => n.stavki.map((s) => s.proizvod_id))
    : [];
  const poIstorija = DB.preporaka.filter((r) => istorija.includes(r.proizvod_id) && !(r.povrzan_id in state.cart))
    .sort((a, b) => b.tezina - a.tezina).slice(0, 2);
  const popularno = [...DB.proizvod].sort((a, b) => b.prodadeno - a.prodadeno).slice(0, 3);
  const shownIds = new Set(poIstorija.map((r) => r.povrzan_id));
  const cartRec = (() => {
    for (const it of cartItems()) {
      const r = DB.preporaka.find((x) => x.proizvod_id === it.p.id && !state.cart[x.povrzan_id] && !shownIds.has(x.povrzan_id));
      if (r) return { r, p: P(r.povrzan_id), src: it.p };
    }
    return null;
  })();
  const recRow = (p, why, tip) => `
    <div class="rec">
      <div class="thumb">${p.slika}</div>
      <div class="mid"><div class="nm">${p.ime}</div><div class="why"><span class="chip ${tip === "cross-sell" ? "" : "alt"}">${tip}</span>${why}</div></div>
      <div class="money">${money(p.cena)}</div>
      ${addBtn(p.id, "ghost sm", "Додај")}
    </div>`;
  return `
  <div class="pagehead"><h1>Препорачано за вас</h1><span class="sub">${logged ? "врз основа на вашата историја на нарачки" : "гостин — прикажано најпродавано"}</span></div>
  <div class="crumbs">Каталог → Препораки</div>
  ${logged ? `<div class="banner blue">Најавена сте како ${esc(DB.korisnik[0].ime)} · ${state.poeni} поени · активен попуст LOJAL10 (10%)</div>` : ""}
  <div class="cols">
    <div>
      <div class="card">
        <h3>${logged ? "Врз основа на вашата историја" : "Најпродавано оваа недела"} <span class="tag">${logged ? "препорака од историја" : "популарност"}</span></h3>
        <div class="recgrid">
        ${logged && poIstorija.length
          ? poIstorija.map((r) => recRow(P(r.povrzan_id), `${r.osnov} · тежина ${r.tezina.toFixed(2)}`, r.tip)).join("")
          : popularno.map((p) => recRow(p, `продадени ${p.prodadeno} парчиња во последните 30 дена`, "популарност")).join("")}
        </div>
      </div>
      <div class="card">
        <h3>Дополнителна продажба за вашата кошничка <span class="tag">upsell</span></h3>
        <div class="recgrid">
        ${cartRec ? recRow(cartRec.p, `${cartRec.r.osnov} · за ${cartRec.src.ime}`, cartRec.r.tip)
          : `<div class="hint">Нема нови предлози за производите во кошничката.</div>`}
        </div>
      </div>
    </div>
    <div>
      <div class="card">
        <h3>Како се пресметува препораката</h3>
        <div class="sumrow"><span>1. Поврзан производ</span><span>cross-sell</span></div>
        <div class="sumrow"><span>2. Историја на купувања</span><span>последни 12 месеци</span></div>
        <div class="sumrow"><span>3. Популарност</span><span>30 дена</span></div>
        <div class="sumrow"><span>Праг на прикажување</span><span>тежина ≥ 0.35</span></div>
        <div class="hint">Секоја препорака е запис во табелата <i>preporaka</i> (proizvod_id, povrzan_id, tip, tezina).</div>
      </div>
      <div class="card">
        <h3>Состојба на кошничка</h3>
        <div class="sumrow"><span>Производи</span><span>${cartCount()}</span></div>
        <div class="sumrow"><span>Меѓувкупно</span><span>${money(subtotal())}</span></div>
        <a class="btn pri" style="display:block;text-align:center;margin-top:12px" href="#/kosnicka">Отвори кошничка</a>
      </div>
    </div>
  </div>`;
}

/* ---------- плаќање ---------- */
function viewCheckout() {
  const logged = !!state.user;
  const u = logged ? DB.korisnik.find((k) => k.id === state.user) : null;
  const pct = discountPct(), pts = pointsUsed(), ship = shippingCost();
  return `
  <div class="pagehead"><h1>Плаќање</h1><span class="sub">чекор 2 од 3 · податоци за достава и начин на плаќање</span></div>
  <div class="crumbs"><a class="link" href="#/kosnicka">Кошничка</a> → Плаќање → Потврда</div>
  <div class="cols">
    <div>
      <div class="card">
        <h3>Кој нарачува</h3>
        <div class="seg" style="margin-bottom:12px">
          <a class="${!logged ? "on" : ""}" data-act="guest">Гостин (без регистрација)</a>
          <a class="${logged ? "on" : ""}" data-act="login">Најавен — Ана С.</a>
        </div>
        <div class="two">
          <div class="field"><label>Име и презиме</label><input value="${logged ? "Ана С." : ""}" placeholder="внеси име"></div>
          <div class="field"><label>Телефон</label><input value="${logged ? "070 123 456" : ""}" placeholder="07x xxx xxx"></div>
        </div>
        <div class="field"><label>Адреса за достава</label><input value="${logged ? u.adresa : ""}" placeholder="улица, број, град"></div>
        <div class="two">
          <div class="field"><label>Град</label><input value="Скопје"></div>
          <div class="field"><label>Поштенски код</label><input value="1000"></div>
        </div>
      </div>
      <div class="card">
        <h3>Начин на плаќање</h3>
        <div class="radio on"><span class="dot"></span><span><b>Готовина при достава</b><small>плаќаш на курирот — достапно за целата територија</small></span></div>
        <div class="radio"><span class="dot"></span><span><b>Картичка (платежен систем)</b><small>потврда во реално време преку платежен провајдер</small></span></div>
      </div>
      <div class="card">
        <h3>Попуст и поени</h3>
        ${logged ? `<div class="switchrow"><span><b>Искористи ${state.poeni} поени</b><br><small style="color:#69748a">1 поен = 1 ден · најмногу 50% од износот</small></span>
          <button class="btn ${state.usePoeni ? "pri" : "ghost"} sm" data-act="togglepoeni">${state.usePoeni ? "искористени" : "неискористени"}</button></div>
          <div class="sumrow dis"><span>Автоматски попуст LOJAL10 (${pct}%)</span><span>− ${money(discountAmount())}</span></div>
          <div class="sumrow dis"><span>Поени (${pts})</span><span>− ${money(pts)}</span></div>`
          : `<div class="hint">Најави се за да ги искористиш поените и попустот за лојални корисници (10%).</div>`}
      </div>
    </div>
    <div>
      <div class="card">
        <h3>Преглед на нарачка</h3>
        ${cartItems().map((it) => `<div class="sumrow"><span>${it.k} × ${it.p.ime}</span><span>${money(it.p.cena * it.k)}</span></div>`).join("")}
        <div class="sumrow" style="border-top:1px solid #e3e8f0;margin-top:6px;padding-top:9px"><span>Меѓувкупно</span><span>${money(subtotal())}</span></div>
        ${pct ? `<div class="sumrow dis"><span>Попуст (${pct}%)</span><span>− ${money(discountAmount())}</span></div>` : ""}
        ${pts ? `<div class="sumrow dis"><span>Поени</span><span>− ${money(pts)}</span></div>` : ""}
        <div class="sumrow"><span>Достава</span><span>${ship ? money(ship) : "бесплатна"}</span></div>
        <div class="sumrow tot"><span>За плаќање</span><span>${money(total())}</span></div>
        <button class="btn pri" style="display:block;width:100%;margin-top:14px" data-act="place">Потврди нарачка</button>
        <div class="hint">Со потврдување се креира нарачка и пратка; добиваш број за следење.</div>
      </div>
      <div class="card">
        <h3>Достава</h3>
        <div class="sumrow"><span>Курир</span><span>M-Kurir</span></div>
        <div class="sumrow"><span>Рок</span><span>1–3 работни дена</span></div>
        <div class="sumrow"><span>Поврат</span><span>14 дена</span></div>
      </div>
    </div>
  </div>`;
}

/* ---------- достава / следење ---------- */
function viewDelivery(id) {
  const orders = state.orders;
  if (!orders.length) return `<div class="pagehead"><h1>Достава</h1></div><div class="card">Нема нарачки. <a class="link" href="#/">Каталог</a></div>`;
  let n = id ? orders.find((o) => o.id === +id) : orders[orders.length - 1];
  if (!n) n = orders[orders.length - 1];
  const pr = state.pratki.find((x) => x.naracka_id === n.id) || { id: 0, kurir: "M-Kurir", status: "Нова", istorija: [] };
  const steps = ["Нова", "Спакувана", "Предадена", "Во транзит", "Доставена"];
  const map = { "Нова": 0, "Спакувана": 1, "Предадена на курир": 2, "Предадена": 2, "Во транзит": 3, "Доставена": 4 };
  const cur = map[pr.status] ?? 0;
  const items = n.stavki.map((s) => ({ ...s, p: P(s.proizvod_id) }));
  return `
  <div class="pagehead"><h1>Достава и следење</h1><span class="sub">нарачка Н-${n.id} · пратка ТР-${pr.id}</span></div>
  <div class="crumbs"><a class="link" href="#/">Каталог</a> → Нарачки → Н-${n.id}</div>
  ${cur >= 4 ? `<div class="banner">✓ Пратката е доставена — благодариме! Добиваш поени за оваа нарачка.</div>` : ""}
  <div class="cols">
    <div>
      <div class="card">
        <h3>Статус на пратката <span class="tag">${pr.status}</span></h3>
        <div class="track">
          ${steps.map((s, i) => `<div class="step ${i < cur ? "done" : ""} ${i === cur ? "cur" : ""}"><div class="bar"></div>${s}</div>`).join("")}
        </div>
        <div class="hint" style="margin-bottom:6px">Статусот одговара на полето <i>pratka.status</i>; секоја промена ја пишува настанот во историјата.</div>
        <ul class="tl">
          ${pr.istorija.slice().reverse().map((e) => `<li><span class="when">${e.when}</span><span class="what"><b>${e.what}</b>${e.note}</span></li>`).join("")}
        </ul>
        ${cur < 4 ? `<button class="btn ghost sm" data-act="advance" data-id="${n.id}" style="margin-top:8px">Демо: смени статус</button>` : ""}
      </div>
      <div class="card">
        <h3>Пратка</h3>
        <div class="sumrow"><span>Број на пратка</span><span><b>ТР-${pr.id}</b></span></div>
        <div class="sumrow"><span>Курирска служба</span><span>${pr.kurir}</span></div>
        <div class="sumrow"><span>Испратена</span><span>${pr.ispratena || "—"}</span></div>
        <div class="sumrow"><span>Достава</span><span>${pr.dostavena || "очекувана 1–3 работни дена"}</span></div>
        <div class="sumrow"><span>Адреса</span><span>${esc(n.adresa)}</span></div>
        <div class="sumrow"><span>Плаќање</span><span>${n.plakanje} · ${money(n.vkupno)}</span></div>
      </div>
    </div>
    <div>
      <div class="card">
        <h3>Содржина на пратката</h3>
        ${items.map((it) => `<div class="sumrow"><span>${it.kolicina} × ${it.p.ime}</span><span>${money(it.cena * it.kolicina)}</span></div>`).join("")}
        <div class="sumrow" style="border-top:1px solid #e3e8f0;margin-top:6px;padding-top:9px"><span>Меѓувкупно</span><span>${money(items.reduce((s, i) => s + i.cena * i.kolicina, 0))}</span></div>
        ${n.popust ? `<div class="sumrow dis"><span>Попуст</span><span>− ${money(n.popust)}</span></div>` : ""}
        <div class="sumrow"><span>Достава</span><span>${n.dostava ? money(n.dostava) : "бесплатна"}</span></div>
        <div class="sumrow tot"><span>Вкупно</span><span>${money(n.vkupno)}</span></div>
      </div>
      <div class="card">
        <h3>Други нарачки</h3>
        ${orders.slice().reverse().slice(0, 4).map((o) => {
          const p2 = state.pratki.find((x) => x.naracka_id === o.id);
          return `<a class="sumrow" href="#/dostava/${o.id}"><span>Н-${o.id} · ${o.datum}</span><span class="badge ${p2 && p2.status === "Доставена" ? "ok" : "blue"}">${p2 ? p2.status : "Нова"}</span></a>`;
        }).join("")}
      </div>
    </div>
  </div>`;
}

/* ---------- извештаи ---------- */
function viewReports() {
  const orders = state.orders;
  const revenue = orders.reduce((s, o) => s + o.vkupno, 0);
  const byProd = {};
  orders.forEach((o) => o.stavki.forEach((s) => { byProd[s.proizvod_id] = (byProd[s.proizvod_id] || 0) + s.kolicina; }));
  const top = Object.entries(byProd).map(([id, k]) => ({ p: P(id), k })).sort((a, b) => b.k - a.k);
  const accepted = 3, shown = 14;
  return `
  <div class="pagehead"><h1>Извештаи</h1><span class="sub">административен дел · податоци од нарачки, пратки и препораки</span></div>
  <div class="crumbs">Администрација → Извештаи</div>
  <div class="kpis">
    <div class="kpi"><div class="k">Приход (30 дена)</div><div class="v">${money(revenue)}</div><div class="d">+12% од претходен месец</div></div>
    <div class="kpi"><div class="k">Прифатени препораки</div><div class="v">${accepted}/${shown}</div><div class="d">21% конверзија</div></div>
    <div class="kpi"><div class="k">Просечна нарачка</div><div class="v">${money(revenue / Math.max(orders.length, 1))}</div><div class="d">+8% со дополнителна продажба</div></div>
    <div class="kpi"><div class="k">Пратки во транзит</div><div class="v">${state.pratki.filter((p) => p.status === "Во транзит").length}</div><div class="d">просек 1,8 дена</div></div>
  </div>
  <div class="cols">
    <div>
      <div class="card">
        <h3>Продажба по производ <span class="tag">тактички</span></h3>
        <table class="data"><tr><th>Производ</th><th>Категорија</th><th class="r">Продадено</th><th class="r">Приход</th><th>Залиха</th></tr>
        ${top.map((t) => `<tr><td>${t.p.ime}</td><td>${t.p.kategorija}</td><td class="r">${t.k}</td><td class="r">${money(t.k * t.p.cena)}</td>
          <td><span class="badge ${t.p.zaliha < 5 ? "warn" : ""}">${t.p.zaliha < 5 ? "ниска (" + t.p.zaliha + ")" : t.p.zaliha}</span></td></tr>`).join("")}
        </table>
      </div>
      <div class="card">
        <h3>Залихи под минимум <span class="tag">оперативен</span></h3>
        <table class="data"><tr><th>Производ</th><th class="r">Залиха</th><th>Препорачана нарачка</th><th>Статус</th></tr>
        ${DB.proizvod.filter((p) => p.zaliha < 8).map((p) => `<tr><td>${p.ime}</td><td class="r">${p.zaliha}</td><td>${Math.max(5, 10 - p.zaliha)} парчиња</td><td><span class="badge warn">за дополнување</span></td></tr>`).join("")}
        </table>
      </div>
    </div>
    <div>
      <div class="card">
        <h3>Ефект на препораките <span class="tag">стратешки</span></h3>
        <div class="sumrow"><span>Прикажани препораки</span><span>${shown}</span></div>
        <div class="sumrow"><span>Прифатени</span><span>${accepted}</span></div>
        <div class="sumrow"><span>Конверзија</span><span>21%</span></div>
        <div class="sumrow"><span>Приход од upsell</span><span>${money(8970)}</span></div>
        <div class="hint">Извештајот покажува дали елементот за дополнителна продажба ја остварува целта 3 од ХЗ1.</div>
      </div>
      <div class="card">
        <h3>Достава во доцнење <span class="tag">оперативен</span></h3>
        <div class="sumrow"><span>Пратки над 3 дена</span><span>0</span></div>
        <div class="sumrow"><span>Неуспешни обиди</span><span>0</span></div>
        <div class="sumrow"><span>Вратени пратки</span><span>0</span></div>
      </div>
    </div>
  </div>`;
}

/* ---------- администрација ---------- */
function viewAdmin() {
  return `
  <div class="pagehead"><h1>Администрација</h1><span class="sub">производи, цени, залихи, попусти и нарачки</span></div>
  <div class="crumbs">Администрација → Производи</div>
  <div class="card">
    <h3>Производи</h3>
    <table class="data">
      <tr><th>#</th><th>Производ</th><th>Категорија</th><th class="r">Цена</th><th class="r">Залиха</th><th class="r">Продадено</th><th></th></tr>
      ${DB.proizvod.map((p) => `<tr><td>${p.id}</td><td>${p.ime}</td><td>${p.kategorija}</td>
        <td class="r">${money(p.cena)}</td><td class="r">${p.zaliha}</td><td class="r">${p.prodadeno}</td>
        <td class="r"><button class="btn ghost sm" data-act="editprice" data-id="${p.id}">уреди цена</button></td></tr>`).join("")}
    </table>
  </div>
  <div class="cols">
    <div class="card">
      <h3>Нарачки</h3>
      <table class="data">
        <tr><th>Нарачка</th><th>Датум</th><th>Купувач</th><th class="r">Вкупно</th><th>Статус</th></tr>
        ${state.orders.slice().reverse().map((o) => { const p2 = state.pratki.find((x) => x.naracka_id === o.id);
          return `<tr><td><a class="link" href="#/dostava/${o.id}">Н-${o.id}</a></td><td>${o.datum}</td>
            <td>${o.korisnik_id ? "Ана С." : "гостин"}</td><td class="r">${money(o.vkupno)}</td>
            <td><span class="badge ${p2 && p2.status === "Доставена" ? "ok" : "blue"}">${p2 ? p2.status : "Нова"}</span></td></tr>`; }).join("")}
      </table>
    </div>
    <div class="card">
      <h3>Попусти и миграција</h3>
      <div class="sumrow"><span>LOJAL10 · 10% · лојални корисници</span><span class="badge ok">активен</span></div>
      <div class="sumrow"><span>мин. износ ${money(5000)} · важи до ${DB.popust[0].vazi_do}</span><span></span></div>
      <div class="hint" style="margin-top:10px">Последна миграција од Инстаграм/Фејсбук: ${DB.migracija[0].broj_zapisi} записи · ${DB.migracija[0].datum} · <span class="badge ok">${DB.migracija[0].status}</span></div>
      <a class="btn ghost sm" style="margin-top:12px;display:inline-block" href="#/izvestai">Отвори извештаи</a>
    </div>
  </div>`;
}

/* ---------- акции ---------- */
function addToCart(id) {
  id = +id;
  state.cart[id] = (state.cart[id] || 0) + 1;
  lastAdded = id;
  save();
}
function placeOrder() {
  const id = state.seq++;
  const n = {
    id, korisnik_id: state.user, datum: new Date().toLocaleString("mk-MK").replace(/,/g, ""),
    status: "Нова", adresa: "ул. Партизанска 42, Скопје", telefono: "070 123 456",
    stavki: cartItems().map((it) => ({ proizvod_id: it.p.id, kolicina: it.k, cena: it.p.cena })),
    vkupno: total(), popust: discountAmount() + pointsUsed(), dostava: shippingCost(),
    plakanje: "готовина при достава"
  };
  state.orders.push(n);
  state.pratki.push({ id: 7782 + (id - 1043), naracka_id: id, kurir: "M-Kurir", status: "Нова",
    ispratena: null, dostavena: null,
    istorija: [{ when: n.datum, what: "Нарачката е примена", note: `Нарачка Н-${id} е потврдена од системот.` }] });
  state.poeni = Math.max(0, state.poeni - pointsUsed()) + Math.round(total() / 100);
  state.cart = {};
  save();
  location.hash = "#/dostava/" + id;
}
function advance(id) {
  const pr = state.pratki.find((x) => x.naracka_id === +id);
  if (!pr) return;
  const seq2 = ["Нова", "Спакувана", "Предадена на курир", "Во транзит", "Доставена"];
  const i = seq2.indexOf(pr.status);
  const next = seq2[Math.min(i + 1, 4)];
  pr.status = next;
  const when = new Date().toLocaleString("mk-MK").replace(/,/g, "");
  pr.istorija.push({ when, what: next, note: next === "Доставена" ? "Потпишан прием · платено готовина." : "Статусот е сменет од администрација." });
  if (next === "Доставена") { pr.dostavena = when.split(" ")[0]; }
  if (next === "Предадена на курир") pr.ispratena = when.split(" ")[0];
  save(); render();
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-act]");
  if (!t) return;
  const act = t.dataset.act, id = t.dataset.id;
  if (act === "add") {
    addToCart(id);
    flash = { id: +id };
    toast(`Додадено во кошничка · ${P(id).ime}`);
    render(true);
    const b = document.querySelector("#nav a b");
    if (b) b.classList.add("pop");
    clearTimeout(flashTimer);
    flashTimer = setTimeout(() => { flash = null; render(true); }, 1400);
  }
  else if (act === "inc") { state.cart[id]++; save(); render(); }
  else if (act === "dec") { state.cart[id]--; if (state.cart[id] <= 0) delete state.cart[id]; save(); render(); }
  else if (act === "rm") { delete state.cart[id]; save(); render(); }
  else if (act === "login") { state.user = 1; save(); render(); }
  else if (act === "logout") { state.user = null; save(); render(); }
  else if (act === "guest") { state.user = null; save(); render(); }
  else if (act === "togglepoeni") { state.usePoeni = !state.usePoeni; save(); render(); }
  else if (act === "place") { placeOrder(); }
  else if (act === "advance") { advance(id); }
  else if (act === "applycode") {
    const v = (document.querySelector('input[placeholder^="Код за попуст"]') || {}).value || "";
    const ok = DB.popust.some((x) => x.kod.toUpperCase() === v.trim().toUpperCase());
    state.msg = ok ? "Кодот " + v.trim().toUpperCase() + " е применет — попустот е пресметан погоре." : "Невалиден код за попуст.";
    save(); render();
  }
  else if (act === "editprice") { const p = P(id); const v = prompt("Нова цена за " + p.ime + " (ден):", p.cena); if (v && !isNaN(v)) { p.cena = +v; save(); render(); } }
});
/* висина на страницата — ја чита скриптата што прави мокапи за документот */
function reportHeight() {
  const f = document.querySelector("footer.foot");
  const h = f ? f.getBoundingClientRect().bottom + window.scrollY + 6 : document.body.scrollHeight;
  document.documentElement.setAttribute("data-ph", String(Math.ceil(h)));
}
window.addEventListener("hashchange", () => { render(); reportHeight(); });
window.addEventListener("resize", reportHeight);
window.addEventListener("load", reportHeight);
render();
reportHeight();
