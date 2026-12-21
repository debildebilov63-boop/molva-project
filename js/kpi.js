document.addEventListener("DOMContentLoaded", () => {
  const kpiSection = document.getElementById("kpi-section");
  const data = window.MOLVA_DATA;
  if (!kpiSection || !data) return;

  const eventsCount = data.events ? data.events.length : 0;
  const formatsCount = data.formats ? data.formats.length : 0;
  const tracksCount = data.tracks ? data.tracks.length : 0;

  kpiSection.innerHTML = `
    <h2>Показатели сезона</h2>
    <div class="kpi-grid">
      <div class="kpi-card"><span>Событий в расписании:</span> <strong>${eventsCount}</strong></div>
      <div class="kpi-card"><span>Форматов:</span> <strong>${formatsCount}</strong></div>
      <div class="kpi-card"><span>Направлений (треков):</span> <strong>${tracksCount}</strong></div>
    </div>
  `;
});

