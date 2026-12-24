const key = "planer.tasks.v1";
const stages = ["Бэклог", "В работе", "Готово", "Корзина"];
const symbols = ["circle-dashed", "circle", "circle-check", "trash-2"];
const tags = ["Дизайн", "Разработка", "Контент", "Аналитика", "Другое"];
const levels = ["Высокий", "Средний", "Низкий"];
const form = $("#editor form"),
  fields = form.elements,
  board = $(".board"),
  category = $("#category"),
  search = $("[type=search]");
let view = "board",
  editing,
  dragged;
const dateAfter = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");
};
const demo = [
  [
    "Обновить главную страницу",
    "Подобрать типографику и цветовую палитру для лендинга.",
    0,
    0,
    0,
    2,
    "violet",
  ],
  [
    "Подготовить тексты для блога",
    "Собрать материалы для двух статей.",
    2,
    0,
    1,
    4,
  ],
  ["Настроить аналитику", "", 3, 0, 2, 6],
  [
    "Сверстать форму регистрации",
    "Добавить валидацию и подсказки для полей ввода.",
    1,
    1,
    0,
    1,
  ],
  [
    "Собрать презентацию",
    "Показать новые экраны приложения.",
    0,
    1,
    1,
    3,
    "orange",
  ],
  [
    "Проверить мобильную версию",
    "Проверить меню и карточки на небольших экранах.",
    1,
    2,
    1,
    -1,
  ],
  ["Собрать обратную связь", "Обсудить прототип с командой.", 3, 2, 2, -2],
  ["Написать описание продукта", "", 2, 2, 1, -3],
].map(([title, details, t, s, p, d, cover], id) => ({
  title,
  details,
  tag: tags[t],
  stage: stages[s],
  priority: levels[p],
  due: dateAfter(d),
  cover,
  id: String(id),
}));
let tasks = load(key, demo);
if (tasks === demo) save(key, tasks);
for (const name of tags) {
  fields.tag.add(new Option(name));
  category.add(new Option(name));
}
category.add(new Option("Все категории", ""), 0);
category.value = "";
for (const name of stages) fields.stage.add(new Option(name));
function commit() {
  save(key, tasks);
  render();
}
function openTask(task, stage = stages[0]) {
  editing = task;
  form.reset();
  fields.stage.value = stage;
  if (task)
    for (const name of ["title", "details", "priority", "due", "stage", "tag"])
      fields[name].value = task[name];
  $("#modal-title").textContent = task ? "Изменить задачу" : "Новая задача";
  $("#remove").hidden = !task;
  $("#remove").textContent =
    task?.stage === stages[3] ? "Восстановить" : "В корзину";
  $("#editor").showModal();
}
form.onsubmit = (e) => {
  e.preventDefault();
  const values = Object.fromEntries(new FormData(form));
  values.title = values.title.trim();
  if (editing) Object.assign(editing, values);
  else tasks.unshift({ ...values, id: String(Date.now()) });
  $("#editor").close();
  if (values.stage === stages[3]) view = "trash";
  else if (view === "trash") view = "board";
  category.value = search.value = "";
  commit();
};
$("#remove").onclick = () => {
  editing.stage = editing.stage === stages[3] ? stages[0] : stages[3];
  $("#editor").close();
  commit();
};
$("#new").onclick = () => openTask(null);
$("#clear").onclick = () => $("#confirm").showModal();
$("#confirm form").onsubmit = (e) => {
  if (e.submitter.value === "empty") {
    tasks = tasks.filter((t) => t.stage !== stages[3]);
    cards.clear();
    commit();
  }
};
const cards = new Map();
function card(t) {
  const node = cards.get(t.id) || document.createElement("article");
  cards.set(t.id, node);
  node.className = "task";
  node.draggable = true;
  node.ondragstart = (e) => {
    dragged = t;
    e.dataTransfer.setData("text/plain", t.id);
    node.classList.add("dragging");
  };
  node.onclick = () => openTask(t);
  node.innerHTML =
    '<div class="heading"><span class="tag"></span><button class="icon">' +
    icon("ellipsis") +
    '</button></div><h3></h3><p></p><div class="meta"><span class="flex">' +
    icon("calendar-days") +
    '<time></time></span><span class="flex priority">' +
    icon("flag") +
    "<span></span></span></div>";
  const find = (s) => node.querySelector(s);
  if (["violet", "orange"].includes(t.cover)) {
    const img = new Image();
    img.src = t.cover + ".svg";
    img.alt = "";
    img.className = "cover";
    node.prepend(img);
  }
  find("button").ariaLabel = "Изменить задачу «" + t.title + "»";
  find(".tag").textContent = t.tag;
  find(".tag").classList.add("t" + tags.indexOf(t.tag));
  find("h3").textContent = t.title;
  find("p").textContent = t.details;
  find("time").textContent = t.due
    ? new Date(t.due + "T12:00").toLocaleDateString("ru", {
        month: "short",
        day: "numeric",
      })
    : "Без срока";
  find(".priority span").textContent = t.priority;
  find(".priority svg").style.color = ["#f46567", "#efaa36", "#43ab87"][
    levels.indexOf(t.priority)
  ];
  return node;
}
function clearDrag() {
  dragged = null;
  document
    .querySelectorAll(".over,.dragging")
    .forEach((n) => n.classList.remove("dragging", "over"));
}
document.addEventListener("dragend", clearDrag);
function render() {
  board.className = "board " + view + "-mode";
  board.replaceChildren();
  document
    .querySelectorAll("[data-view]")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  const trash = view === "trash",
    all = tasks.filter((t) => (t.stage === stages[3]) === trash);
  $("h1").textContent = trash ? "Корзина" : "Мои задачи";
  $("#subtitle").textContent = trash
    ? "Задач в корзине — " + all.length
    : "Выполнено " +
      all.filter((t) => t.stage === stages[2]).length +
      " из " +
      all.length;
  $("#clear").hidden = !trash || !all.length;
  for (const s of trash ? [3] : [0, 1, 2]) {
    const col = document.createElement("section");
    col.className = "column";
    col.innerHTML =
      '<div class="heading"><h2 class="flex">' +
      icon(symbols[s]) +
      stages[s] +
      '<span class="count"></span></h2></div><div class="tasks"></div>';
    const list = col.querySelector(".tasks");
    const items = all.filter(
      (t) =>
        t.stage === stages[s] &&
        (!category.value || t.tag === category.value) &&
        (t.title + " " + t.details)
          .toLowerCase()
          .includes(search.value.trim().toLowerCase()),
    );
    col.querySelector(".count").textContent = items.length;
    items.forEach((t) => list.append(card(t)));
    if (!items.length)
      list.innerHTML =
        '<div class="empty">' +
        (category.value || search.value
          ? "Нет совпадений"
          : trash
            ? "Корзина пуста"
            : "Пока нет задач") +
        "</div>";
    if (!trash) {
      for (const pos of [".heading", null]) {
        const b = document.createElement("button");
        b.className = pos ? "icon" : "add";
        b.innerHTML = icon("plus") + (pos ? "" : "Добавить задачу");
        b.ariaLabel = "Добавить задачу — " + stages[s];
        b.onclick = () => openTask(null, stages[s]);
        (pos ? col.querySelector(pos) : col).append(b);
      }
    }
    col.ondragover = (e) => {
      if (dragged) {
        e.preventDefault();
        col.classList.add("over");
      }
    };
    col.ondragleave = (e) => {
      if (!col.contains(e.relatedTarget)) col.classList.remove("over");
    };
    col.ondrop = (e) => {
      e.preventDefault();
      if (dragged) {
        dragged.stage = stages[s];
        clearDrag();
        commit();
      }
    };
    board.append(col);
  }
}
document.querySelectorAll("[data-view]").forEach(
  (b) =>
    (b.onclick = () => {
      view = b.dataset.view;
      category.value = search.value = "";
      render();
    }),
);
search.oninput = category.onchange = render;
render();
