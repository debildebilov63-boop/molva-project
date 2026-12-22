document.addEventListener("DOMContentLoaded", () => {
  const section = document.getElementById("route-section");
  const data = window.MOLVA_DATA;
  if (!section || !data) return;

  const tracks = data.tracks || [];
  const levels = data.levels || [];

  section.innerHTML = `
    <h2>Маршрут сезона</h2>
    <p class="meta">Уровни подготовки: ${levels.map(l => l.label).join(" → ")}</p>
    <div class="kpi-grid" style="margin-top: 16px;">
      ${tracks.map((t, idx) => `
        <div class="kpi-card">
          <span class="code">Этап ${idx + 1}</span>
          <h3>${t.label}</h3>
        </div>
      `).join("")}
    </div>
  `;
});
