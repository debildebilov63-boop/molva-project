(function () {
  const data = window.MOLVA_DATA;
  const grid = document.querySelector("#format-grid");
  const list = document.querySelector("#calendar-list");
  const empty = document.querySelector("#calendar-empty");
  const count = document.querySelector("#calendar-count");
  const formatSel = document.querySelector("#filter-format");
  const trackSel = document.querySelector("#filter-track");
  const levelSel = document.querySelector("#filter-level");
  const reset = document.querySelector("#calendar-reset");

  if (!data || !list) {
    if (empty) {
      empty.hidden = false;
      empty.textContent = "Нет данных сезона. Проверь файл data/season.js.";
    }
    return;
  }

  const byId = Object.fromEntries(data.formats.map((f) => [f.id, f]));
  const trackLabel = Object.fromEntries(data.tracks.map((t) => [t.id, t.label]));
  const levelLabel = Object.fromEntries(data.levels.map((l) => [l.id, l.label]));
  const dateFormat = new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long", year: "numeric" });

  function addOption(select, value, label) {
    const opt = document.createElement("option");
    opt.value = value;
    opt.textContent = label;
    select.appendChild(opt);
  }

  function mountFormats() {
    data.formats.forEach((f) => {
      const card = document.createElement("article");
      card.className = "format-card";
      const code = document.createElement("p");
      code.className = "code";
      code.textContent = f.code;
      const title = document.createElement("h3");
      title.textContent = f.name;
      const thought = document.createElement("p");
      thought.textContent = f.thought;
      const meta = document.createElement("p");
      meta.className = "meta";
      meta.textContent = `${trackLabel[f.track]} · выход: ${f.output}`;
      card.append(code, title, thought, meta);
      grid.appendChild(card);
    });
  }

  function render() {
    const fVal = formatSel.value;
    const tVal = trackSel.value;
    const lVal = levelSel.value;

    const events = data.events
      .filter((e) => {
        if (fVal && e.format !== fVal) return false;
        if (tVal && e.track !== tVal) return false;
        if (lVal && !e.levels.includes(lVal)) return false;
        return true;
      })
      .sort((a, b) => a.date.localeCompare(b.date));

    list.replaceChildren();
    count.textContent = String(events.length);
    empty.hidden = events.length !== 0;

    events.forEach((e) => {
      const info = byId[e.format];
      const article = document.createElement("article");
      article.className = "event";
      const code = document.createElement("p");
      code.className = "code";
      code.textContent = info ? info.code : e.format;
      const title = document.createElement("h3");
      title.textContent = e.title;
      const meta = document.createElement("p");
      meta.className = "meta";
      const when = dateFormat.format(new Date(`${e.date}T00:00:00`));
      const levels = e.levels.map((id) => levelLabel[id] || id).join(", ");
      meta.textContent = `${when} · ${trackLabel[e.track] || e.track} · ${levels}`;
      const note = document.createElement("p");
      note.textContent = e.note;
      const output = document.createElement("p");
      output.className = "step-out";
      output.textContent = `Выход: ${e.output}`;
      article.append(code, title, meta, note, output);
      list.appendChild(article);      article.addEventListener("click", () => {
        if (typeof window.openMatchModal === "function") {
          window.openMatchModal(e.id);
        }
      });

    });
  }

  addOption(formatSel, "", "Все форматы");
  data.formats.forEach((f) => addOption(formatSel, f.id, `${f.code} ${f.name}`));
  addOption(trackSel, "", "Все треки");
  data.tracks.forEach((t) => addOption(trackSel, t.id, t.label));
  addOption(levelSel, "", "Все уровни");
  data.levels.forEach((l) => addOption(levelSel, l.id, l.label));

  [formatSel, trackSel, levelSel].forEach((s) => s.addEventListener("change", render));
  reset.addEventListener("click", () => {
    formatSel.value = "";
    trackSel.value = "";
    levelSel.value = "";
    render();
  });

  mountFormats();
  render();
})();
