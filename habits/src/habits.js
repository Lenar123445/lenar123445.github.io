import { HabitModel } from "./model/model.js";
import { HabitView } from "./view/view.js";
import { HabitPresenter } from "./presenter/presenter.js";
import { initialHabits } from "./mock/ActiveHabits.js";

const key = "ritm.entries.v1";
function day(d = new Date()) {
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
}
function offset(d, n) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
}
let selected = new Date();
const data = load(
  key,
  initialHabits.map((h) => ({
    ...h,
    days: h.status === "completed" ? [day()] : [],
  })),
);
const model = new HabitModel(data);
const view = new HabitView();
function restore() {
  for (const h of model.getHabits())
    h.status = h.days.includes(day(selected)) ? "completed" : "active";
}
restore();
const presenter = new HabitPresenter(model, view);
function sync() {
  const list = model.getHabits(),
    date = day(selected);
  for (const h of list) {
    const wasDone = h.days?.includes(date);
    h.days ??= [];
    if (h.status === "completed" && !wasDone) h.days.push(date);
    if (h.status === "active" && wasDone)
      h.days = h.days.filter((d) => d !== date);
  }
  save(key, list);
  const done = model.getHabits("completed").length;
  const percent = list.length ? Math.round((done * 100) / list.length) : 0;
  $("#score").textContent = "Выполнено " + done + " из " + list.length;
  $("#percent").textContent = percent + "% за день";
  $(".track div").style.width = percent + "%";
}
view.onChange = sync;
function choose(d) {
  selected = d;
  restore();
  presenter.render();
  $("#date").textContent = d
    .toLocaleDateString("ru", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
    .replace(" г.", "");
  $("#days").replaceChildren();
  for (let n = 0; n < 7; n++) {
    const date = offset(d, n - ((d.getDay() + 6) % 7));
    const b = document.createElement("button");
    b.innerHTML =
      ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"][n] +
      "<b>" +
      date.getDate() +
      "</b>";
    b.ariaLabel = date.toLocaleDateString("ru", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    b.setAttribute("aria-pressed", day(date) === day(d));
    if (day(date) === day()) b.setAttribute("aria-current", "date");
    b.onclick = () => choose(date);
    $("#days").append(b);
  }
}
$("#prev").onclick = () => choose(offset(selected, -7));
$("#next").onclick = () => choose(offset(selected, 7));
$("#today").onclick = () => choose(new Date());
choose(selected);
