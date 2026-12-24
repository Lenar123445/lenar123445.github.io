const icons = [
  "dumbbell",
  "droplets",
  "book-open",
  "footprints",
  "leaf",
  "moon",
  "music",
  "sun",
  "heart",
  "bike",
  "coffee",
  "apple",
];
const labels = [
  "Спорт",
  "Вода",
  "Чтение",
  "Ходьба",
  "Лист",
  "Сон",
  "Музыка",
  "Солнце",
  "Сердце",
  "Велосипед",
  "Кофе",
  "Яблоко",
];
const colors = [
  ["#ffecd6", "#c16b25"],
  ["#e1efff", "#327abe"],
  ["#efe9ff", "#8360ba"],
  ["#dff4e7", "#227553"],
  ["#e7f2ce", "#628035"],
];
function decorate(el, name) {
  const i = Math.max(0, icons.indexOf(name));
  el.className = "symbol";
  el.innerHTML = icon(icons[i]);
  [el.style.backgroundColor, el.style.color] = colors[i % colors.length];
}
export class HabitView {
  constructor() {
    this.filter = "all";
    $("#new").onclick = () => this.open(null);
    $("#habit-form").onsubmit = (e) => {
      e.preventDefault();
      const item = {
        id: this.current?.id ?? String(Date.now()),
        name: $("#habit-name").value.trim(),
        description: $("#habit-description").value.trim(),
        status: $("#habit-status").value,
        symbol: this.selected,
      };
      if (this.current) this.edit(item);
      else this.add(item);
      $("#editor").close();
      if (this.filter !== "all" && this.filter !== item.status)
        notice("Сохранено. Чтобы увидеть привычку, выберите «Все».");
    };
    $("#delete").onclick = () => $("#confirm").showModal();
    $("#confirm form").onsubmit = (e) => {
      if (e.submitter.value === "delete") {
        this.remove(this.current.id);
        $("#editor").close();
      }
    };
    document.querySelectorAll("[data-filter]").forEach(
      (b) =>
        (b.onclick = () => {
          this.filter = b.dataset.filter;
          this.select(this.filter);
        }),
    );
  }
  open(h) {
    this.current = h;
    $("#modal-title").textContent = h ? "Изменить привычку" : "Новая привычка";
    $("#habit-name").value = h?.name ?? "";
    $("#habit-description").value = h?.description ?? "";
    $("#habit-status").value = h?.status ?? "active";
    $("#delete").hidden = !h;
    this.selected = h?.symbol ?? "sun";
    $("#icons").replaceChildren();
    icons.forEach((s, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.ariaLabel = labels[i];
      decorate(b, s);
      b.setAttribute("aria-pressed", s === this.selected);
      b.onclick = () => {
        this.selected = s;
        $("#icons [aria-pressed=true]")?.setAttribute("aria-pressed", false);
        b.setAttribute("aria-pressed", true);
      };
      $("#icons").append(b);
    });
    $("#editor").showModal();
  }
  renderHabits(items) {
    this.onChange?.();
    document
      .querySelectorAll("[data-filter]")
      .forEach((b) =>
        b.setAttribute("aria-pressed", b.dataset.filter === this.filter),
      );
    const list = $("#habit-list");
    list.replaceChildren();
    if (!items.length)
      list.innerHTML =
        '<div class="empty">' +
        (this.filter === "all"
          ? "Добавьте первую привычку"
          : "Здесь пока нет привычек") +
        "</div>";
    items.forEach((h) => {
      const row = document.createElement("div");
      const done = h.status === "completed";
      row.className = "habit-item flex";
      row.innerHTML =
        '<div class="symbol"></div><div class="details"><h3></h3><p></p></div><button class="icon">' +
        icon("pencil") +
        '</button><button class="toggle"></button>';
      decorate(row.querySelector(".symbol"), h.symbol);
      row.querySelector("h3").textContent = h.name;
      row.querySelector("p").textContent = h.description;
      const [edit, toggle] = row.querySelectorAll("button");
      edit.ariaLabel = "Редактировать — " + h.name;
      edit.onclick = () => this.open(h);
      toggle.ariaLabel = "Выполнено — " + h.name;
      toggle.setAttribute("aria-pressed", done);
      if (done) toggle.innerHTML = icon("check");
      toggle.onclick = () => this.toggle(h.id);
      list.append(row);
    });
  }
  bindAdd(fn) {
    this.add = fn;
  }
  bindDelete(fn) {
    this.remove = fn;
  }
  bindEdit(fn) {
    this.edit = fn;
  }
  bindFilter(fn) {
    this.select = fn;
  }
  bindToggleStatus(fn) {
    this.toggle = fn;
  }
}
