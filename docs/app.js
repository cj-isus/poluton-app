"use strict";

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupMenu() {
  const header = $(".header");
  const toggle = $(".mobile-nav");
  const change = open => {
    header.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Закрыть меню" : "Открыть меню");
  };
  toggle.addEventListener("click", () => {
    change(!header.classList.contains("open"));
    if (header.classList.contains("open")) $("#menu a").focus({ preventScroll: true });
  });
  document.addEventListener("click", event => {
    if (!toggle.contains(event.target)) change(false);
  });
  document.addEventListener("focusin", event => {
    if (!header.contains(event.target)) change(false);
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && header.classList.contains("open")) {
      change(false);
      toggle.focus();
    }
  });
  window.matchMedia("(max-width: 56rem)").addEventListener("change", () => change(false));
}

let toastTimeout;
function notify(message) {
  const toast = $(".toast");
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toastTimeout = setTimeout(() => { toast.textContent = ""; }, 2600);
}

async function copyText(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    notify(message);
  } catch {
    const fallback = document.createElement("textarea");
    fallback.setAttribute("readonly", "");
    fallback.value = text;
    const focus = document.activeElement;
    fallback.style.cssText = "position:fixed;inset:0;opacity:0;pointer-events:none";
    document.body.append(fallback);
    fallback.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch { /* The selection remains available below. */ }
    fallback.remove();
    focus?.focus({preventScroll:true});
    if (ok) notify(message);
    else window.prompt("Скопируйте текст вручную", text);
  }
}

function setupDemo() {
  const demo = $("#demo");
  const widget = $(".sample", demo);
  const send = $(".send", demo);
  const choices = $$("[data-sample]", demo);
  const articles = $$("[data-answer]", demo);
  const copy = $(".copy-answer", demo);
  const replay = $(".again", demo);
  const question = $("#question");
  const prompts = ["Конверсия выросла с 4% до 5%. На сколько?","Как попросить коллегу перенести встречу?","Как посчитать среднее число заказов в Python?"];
  const waiting = $(".waiting", demo);
  const pending = $(".pending", demo);
  let index = 0;
  let state = "full";
  let timers = [];

  function phase(next) {
    state = next;
    const busy = state === "waiting" || state === "first";
    if (pending.parentElement !== articles[index]) articles[index].append(pending);
    widget.classList.toggle("busy", busy);
    waiting.hidden = state !== "waiting";
    pending.hidden = state !== "first";
    articles.forEach((article, i) => {
      article.hidden = i !== index || state === "waiting";
      $(".explanation",article).hidden = state === "first";
    });
    send.title = busy ? "Показать полный ответ" : "Показать ответ";
    send.setAttribute("aria-label", send.title);
    $("span", replay).textContent = busy ? "Сразу к ответу" : "Показать по шагам";
    copy.disabled = busy;
  }
  function finish() {
    timers.forEach(clearTimeout);
    timers = [];
    phase("full");
  }
  function show(i = index) {
    finish();
    index = i;
    question.textContent = prompts[index];
    choices.forEach((choice,j) => choice.setAttribute("aria-pressed", String(j === i)));
    if (reduced.matches) {
      phase("full");
      notify("Пример готов");
      return;
    }
    phase("waiting");
    timers = [setTimeout(() => phase("first"), 400), setTimeout(finish, 2000)];
  }
  function toggle() { if (state === "full") show(); else finish(); }
  choices.forEach((choice,i) => choice.addEventListener("click", () => show(i)));
  send.addEventListener("click", toggle);
  replay.addEventListener("click", toggle);
  copy.addEventListener("click", () => copyText(articles[index].innerText.trim(), "Ответ скопирован"));
  document.addEventListener("keydown", event => {
    const area = demo.getBoundingClientRect();
    if (!demo.contains(document.activeElement) && (document.activeElement !== document.body || area.top > innerHeight * .4 || area.bottom < innerHeight * .65)) return;
    if (event.ctrlKey && event.key === "Enter" && !event.altKey && !event.shiftKey && !event.repeat) {
      event.preventDefault();
      if (state === "full") show();
    } else if (event.key === "Escape" && state !== "full") {
      finish();
    }
  });
  $("#try").addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (location.hash !== "#demo") history.pushState(null, "", "#demo");
    demo.scrollIntoView({block:"center", behavior:"instant"});
    send.focus({preventScroll:true});
    show(0);
  });
  reduced.addEventListener("change", finish);
  phase("full");
}

function setupConnection() {
  const controls = $(".switch");
  const tabs = $$("button", controls);
  const panels = $$(".tab-panel");
  controls.setAttribute("role", "tablist");
  function select(index) {
    tabs.forEach((tab,i) => {
      const active = i === index;
      tab.tabIndex = active ? 0 : -1;
      tab.setAttribute("aria-selected", String(active));
      panels[i].hidden = !active;
    });
  }
  tabs.forEach((tab,i) => {
    tab.setAttribute("role","tab");
    panels[i].setAttribute("role","tabpanel");
    panels[i].setAttribute("aria-labelledby",tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener("click", () => select(i));
    tab.addEventListener("keydown", event => {
      const keys = {ArrowRight:(i+1)%tabs.length, ArrowLeft:(i+tabs.length-1)%tabs.length, Home:0, End:tabs.length-1};
      if (!Object.hasOwn(keys,event.key)) return;
      event.preventDefault();
      const j = keys[event.key];
      select(j);
      tabs[j].focus();
    });
  });
  function useAnchor() {
    const question = document.getElementById(location.hash.slice(1))?.closest(".questions details");
    if (question) {
      question.open = true;
      question.scrollIntoView({block:"start", behavior:"instant"});
      $("summary", question).focus({preventScroll:true});
      return;
    }
    const i = panels.findIndex(panel => "#" + panel.id === location.hash);
    if (i < 0) return;
    select(i);
    controls.scrollIntoView({block:"center",behavior:"instant"});
    tabs[i].focus({preventScroll:true});
  }
  select(0);
  window.addEventListener("hashchange", useAnchor);
  $$(".questions a[href^='#'], .steps a[href^='#']").forEach(link => link.addEventListener("click", () => {
    if (location.hash === link.hash) useAnchor();
  }));
  if (location.hash) requestAnimationFrame(useAnchor);
}

function setupGallery() {
  const list = $(".reel");
  const items = $$("li", list);
  const prev = $(".section-head .previous");
  const next = $(".section-head .next");
  const box = $(".lightbox");
  const media = $("#stage-media");
  let active = 0;
  function position() {
    prev.disabled = list.scrollLeft <= 2;
    next.disabled = list.scrollLeft >= list.scrollWidth - list.clientWidth - 2;
  }
  function move(by) {
    const step = items[1].offsetLeft - items[0].offsetLeft;
    list.scrollBy({left:by * step, behavior:reduced.matches ? "instant" : "smooth"});
  }
  list.addEventListener("scroll", position, {passive:true});
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  if (window.ResizeObserver) new ResizeObserver(position).observe(list);
  else window.addEventListener("resize", position);
  position();
  list.addEventListener("keydown", event => {
    if (event.target !== list) return;
    if (["ArrowLeft","ArrowRight"].includes(event.key)) {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
  if (typeof box.showModal !== "function") return;
  function display(n) {
    active = (n + items.length) % items.length;
    const item = items[active];
    const title = $("h3",item).textContent;
    $("#media-title").textContent = title;
    $("#caption").textContent = $("p",item).textContent;
    $("video",media)?.pause();
    const href = $("a",item).getAttribute("href");
    const image = $("img",item);
    if (href.endsWith(".mp4")) {
      const movie = document.createElement("video");
      movie.controls = true;
      movie.playsInline = true;
      movie.muted = true;
      movie.poster = image.src;
      movie.src = href;
      movie.setAttribute("aria-label","Какаду выходит на строку и возвращается к краю окна. Видео без звука.");
      movie.addEventListener("error", () => {
        if (movie.parentElement !== media || !box.open) return;
        const fallback = new Image();
        fallback.alt = image.alt;
        fallback.src = "media/walk.gif";
        media.replaceChildren(fallback);
      }, {once:true});
      media.replaceChildren(movie);
      movie.play().catch(() => {});
    } else {
      const full = new Image();
      full.alt = image.alt;
      full.src = href;
      media.replaceChildren(full);
    }
  }
  items.forEach((item,i) => $("a",item).addEventListener("click", event => {
    if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
    event.preventDefault();
    box.showModal();
    display(i);
  }));
  $(".previous",box).addEventListener("click", () => display(active-1));
  $(".next",box).addEventListener("click", () => display(active+1));
  $(".close",box).addEventListener("click", () => box.close());
  box.addEventListener("keydown", event => {
    if (event.target.tagName === "VIDEO") return;
    if (event.key === "ArrowRight") display(active+1);
    if (event.key === "ArrowLeft") display(active-1);
  });
  box.addEventListener("click", event => {
    if (event.target !== box) return;
    const b = box.getBoundingClientRect();
    if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) box.close();
  });
  box.addEventListener("close", () => {
    $("video",media)?.pause();
    media.replaceChildren();
  });
}

function setupShortcuts() {
  const search = $("#filter");
  const list = $$(".commands > div");
  const more = $(".all-keys");
  const status = $(".search-status");
  let expanded = false;
  const clean = s => s.toLocaleLowerCase("ru").replaceAll("ё","е").replaceAll("space","пробел").replace(/[\s+]+/g,"");
  const rows = list.map(row => {
    const keys = $("span:last-child",row).textContent;
    const description = $("span:first-child",row).textContent;
    const terms = [row.dataset.group,description,keys];
    if (keys === "Ctrl + F8") terms.push("микрофон", "голосовой ввод");
    if (keys === "Ctrl + Shift + S") terms.push("микрофон","выключить запись");
    if (keys === "Ctrl + Shift + Enter") terms.push("скриншот", "скрин");
    if (keys === "Ctrl + Shift + Пробел") terms.push("короткий подробный параллельно");
    if (keys === "Ctrl + ,") terms.push("параметры запятая");
    return {row, core:row.hasAttribute("data-core"), values:terms.map(clean)};
  });
  function draw() {
    let visible = 0;
    const query = clean(search.value);
    for (const {row,core,values} of rows) {
      const selected = query ? values.some(value => value.includes(query)) : expanded || core;
      row.hidden = !selected;
      if (selected) visible++;
    }
    status.textContent = !visible ? "Совпадений нет. Попробуйте «голос» или «Ctrl + Enter»." : "";
    more.hidden = query !== "";
    more.firstChild.textContent = expanded ? "Оставить основные " : "Все сочетания ("+rows.length+") ";
    more.setAttribute("aria-expanded", String(expanded));
  }
  more.addEventListener("click", () => {
    expanded = !expanded;
    draw();
    if (!expanded) {
      $(".key-section").scrollIntoView({block:"start"});
      search.focus({preventScroll:true});
    }
  });
  search.addEventListener("input", draw);
  search.addEventListener("keydown", event => {
    if (event.key === "Escape" && search.value) {
      event.preventDefault();
      search.value = "";
      draw();
    }
  });
  draw();
}

document.documentElement.classList.add("enhanced");
setupMenu();
setupDemo();
setupConnection();
setupGallery();
setupShortcuts();
$$("[data-copy],[data-from]").forEach(button => button.addEventListener("click", () => {
  const data = button.dataset;
  const text = data.copy ?? document.getElementById(data.from).textContent;
  copyText(text, data.copy ? "Ссылка скопирована" : "Команда скопирована");
}));
