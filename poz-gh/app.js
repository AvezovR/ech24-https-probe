"use strict";
const views={
home:'<h2>Рабочий кабинет</h2><p>Учебный пример сводки работ</p><div class="stats"><article><strong>3</strong>Задания</article><article><strong>1,2 км</strong>Выполнено</article><article><strong>12</strong>Деревьев</article></div>',
tasks:'<h2>Задания</h2><article><b>Учебный участок А</b><p>190 км · ПК 1–3 · Выполнение работ</p></article><article><b>Учебный участок Б</b><p>191 км · ПК 2–5 · Планируется</p></article>',
reports:'<h2>Отчёты</h2><article><b>Учебный отчёт №1</b><p>Длина: 200 м · Деревья: 4</p><p>Статус: на рассмотрении</p></article>',
plans:'<h2>Годовой план</h2><article><b>2027 · Учебный пример</b><p>План: 5 км · Факт: 1,2 км</p><progress value="1.2" max="5">24%</progress></article>',
map:'<h2>Учебная схема</h2><p>Условная схема, не реальные геоданные.</p><svg viewBox="0 0 320 180" role="img" aria-label="Учебные участки А и Б"><path d="M25 130 Q100 35 295 60" fill="none" stroke="#80d5ce" stroke-width="5"/><circle cx="60" cy="99" r="8" fill="#eac36c"/><circle cx="220" cy="52" r="8" fill="#eac36c"/><text x="35" y="150">190 км</text><text x="196" y="29">191 км</text><text x="85" y="93">А</text><text x="245" y="78">Б</text></svg><p><button id="point">Проверить выбор отметки</button></p><p id="point-status"></p>'
};
const workspace=document.querySelector("#workspace");const buttons=[...document.querySelectorAll("nav button")];
function show(name){workspace.innerHTML=views[name];buttons.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===name)));const point=document.querySelector("#point");if(point)point.onclick=()=>{document.querySelector("#point-status").textContent="Учебная отметка: участок А, 190 км / ПК 2";};}
buttons.forEach(b=>b.onclick=()=>show(b.dataset.view));show("home");document.querySelector("#status").textContent="HTML, CSS и JavaScript загружены; локальная навигация доступна. "+Math.round(performance.now())+" мс от начала навигации.";
