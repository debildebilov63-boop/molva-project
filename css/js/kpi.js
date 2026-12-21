document.addEventListener("DOMContentLoaded", () => {
  const kpiSection = document.getElementById("kpi-section");
  if (!kpiSection || typeof SEASON_DATA === "undefined") return;

  const stats = SEASON_DATA.kpi || { matches: 0, distance: 0, points: 0 };
  kpiSection.innerHTML = `
    <h2>Показатели сезона</h2>
    <div class="kpi-grid">
      <div class="kpi-card"><span>Матчей:</span> <strong>${stats.matches}</strong></div>
      <div class="kpi-card"><span>Дистанция:</span> <strong>${stats.distance} км</strong></div>
      <div class="kpi-card"><span>Очки:</span> <strong>${stats.points}</strong></div>
    </div>
  `;
});
