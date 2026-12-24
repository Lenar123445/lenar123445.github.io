document.body.insertAdjacentHTML(
  "afterbegin",
  '<svg style="display:none" aria-hidden="true"><symbol id="i-plus" viewBox="0 0 24 24">  <path d="M5 12h14" />  <path d="M12 5v14" /></symbol><symbol id="i-x" viewBox="0 0 24 24">  <path d="M18 6 6 18" />  <path d="m6 6 12 12" /></symbol><symbol id="i-check" viewBox="0 0 24 24">  <path d="M20 6 9 17l-5-5" /></symbol><symbol id="i-trash-2" viewBox="0 0 24 24">  <path d="M10 11v6" />  <path d="M14 11v6" />  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />  <path d="M3 6h18" />  <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></symbol><symbol id="i-pencil" viewBox="0 0 24 24">  <path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" />  <path d="m15 5 4 4" /></symbol><symbol id="i-ellipsis" viewBox="0 0 24 24">  <circle cx="12" cy="12" r="1" />  <circle cx="19" cy="12" r="1" />  <circle cx="5" cy="12" r="1" /></symbol><symbol id="i-calendar-days" viewBox="0 0 24 24">  <path d="M8 2v3" />  <path d="M16 2v3" />  <rect x="3" y="3" width="18" height="18" rx="2" />  <path d="M3 9h18" />  <path d="M8 13h.01" />  <path d="M12 13h.01" />  <path d="M16 13h.01" />  <path d="M8 17h.01" />  <path d="M12 17h.01" />  <path d="M16 17h.01" /></symbol><symbol id="i-chevron-left" viewBox="0 0 24 24">  <path d="m15 18-6-6 6-6" /></symbol><symbol id="i-chevron-right" viewBox="0 0 24 24">  <path d="m9 18 6-6-6-6" /></symbol><symbol id="i-columns-3" viewBox="0 0 24 24">  <rect width="18" height="18" x="3" y="3" rx="2" />  <path d="M9 3v18" />  <path d="M15 3v18" /></symbol><symbol id="i-list" viewBox="0 0 24 24">  <path d="M3 5h.01" />  <path d="M3 12h.01" />  <path d="M3 19h.01" />  <path d="M8 5h13" />  <path d="M8 12h13" />  <path d="M8 19h13" /></symbol><symbol id="i-search" viewBox="0 0 24 24">  <path d="m21 21-4.34-4.34" />  <circle cx="11" cy="11" r="8" /></symbol><symbol id="i-sliders-horizontal" viewBox="0 0 24 24">  <path d="M10 5H3" />  <path d="M12 19H3" />  <path d="M14 3v4" />  <path d="M16 17v4" />  <path d="M21 12h-9" />  <path d="M21 19h-5" />  <path d="M21 5h-7" />  <path d="M8 10v4" />  <path d="M8 12H3" /></symbol><symbol id="i-circle" viewBox="0 0 24 24">  <circle cx="12" cy="12" r="10" /></symbol><symbol id="i-circle-dashed" viewBox="0 0 24 24">  <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />  <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />  <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />  <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />  <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />  <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />  <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />  <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" /></symbol><symbol id="i-circle-check" viewBox="0 0 24 24">  <circle cx="12" cy="12" r="10" />  <path d="m16 9-5.5 5.5L8 12" /></symbol><symbol id="i-rotate-ccw" viewBox="0 0 24 24">  <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />  <path d="M3 3v5h5" /></symbol><symbol id="i-flag" viewBox="0 0 24 24">  <path d="M4 22V4a1 1 0 0 1 .4-.8A6 6 0 0 1 8 2c3 0 5 2 7.333 2q2 0 3.067-.8A1 1 0 0 1 20 4v10a1 1 0 0 1-.4.8A6 6 0 0 1 16 16c-3 0-5-2-8-2a6 6 0 0 0-4 1.528" /></symbol><symbol id="i-grip-vertical" viewBox="0 0 24 24">  <circle cx="9" cy="12" r="1" />  <circle cx="9" cy="5" r="1" />  <circle cx="9" cy="19" r="1" />  <circle cx="15" cy="12" r="1" />  <circle cx="15" cy="5" r="1" />  <circle cx="15" cy="19" r="1" /></symbol></svg>',
);
function icon(name) {
  return (
    '<svg fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><use href="#i-' +
    name +
    '"/></svg>'
  );
}
document
  .querySelectorAll("[data-icon]")
  .forEach((el) => el.insertAdjacentHTML("afterbegin", icon(el.dataset.icon)));
const $ = (selector) => document.querySelector(selector);
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function save(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    notice("Хранилище недоступно. Изменения останутся до перезагрузки.");
  }
}
let timer;
function notice(text) {
  const n = $("#note");
  n.textContent = text;
  n.hidden = false;
  clearTimeout(timer);
  timer = setTimeout(() => (n.hidden = true), 3200);
}
document
  .querySelectorAll("[data-close]")
  .forEach((b) => (b.onclick = () => b.closest("dialog").close()));
