function renderPassport(participant) {
    const section = document.getElementById('passport-section');

    if (!section) {
        console.error('Секция паспорта не найдена');
        return;
    }

    if (!participant) {
        section.textContent = 'Информация об участнике отсутствует';
        return;
    }

    const completedMatches = Array.isArray(participant.completedMatches)
        ? participant.completedMatches
        : [];

    const achievements = Array.isArray(participant.achievements)
        ? participant.achievements
        : [];

    section.innerHTML = `
        <div class="passport-card">
            <h2 class="passport-heading">Паспорт участника</h2>

            <div class="passport-info">
                <p><strong>Имя:</strong> <span class="passport-name"></span></p>
                <p><strong>Номер:</strong> <span class="passport-number"></span></p>
                <p><strong>Статус:</strong> <span class="passport-rank"></span></p>
                <p><strong>Пройдено матчей:</strong> <span class="passport-matches"></span></p>
            </div>

            <div class="passport-achievements">
                <h3>Достижения</h3>
                <ul class="achievements-list"></ul>
            </div>
        </div>
    `;

    section.querySelector('.passport-name').textContent =
        participant.name || 'Не указано';

    section.querySelector('.passport-number').textContent =
        participant.number || 'Не указан';

    section.querySelector('.passport-rank').textContent =
        participant.rank || 'Не указан';

    section.querySelector('.passport-matches').textContent =
        completedMatches.length;

    const list = section.querySelector('.achievements-list');

    if (achievements.length > 0) {
        achievements.forEach(achievement => {
            const item = document.createElement('li');
            item.textContent = achievement;
            list.appendChild(item);
        });
    } else {
        const item = document.createElement('li');
        item.textContent = 'Пока нет достижений';
        list.appendChild(item);
    }
}

// Отображаем паспорт после загрузки страницы
document.addEventListener('DOMContentLoaded', () => {
  if (typeof SEASON_DATA !== 'undefined' && SEASON_DATA.participant) {
    renderPassport(SEASON_DATA.participant);
}
 else {
        console.error('Данные участника не найдены');
    }
});

// Делаем функцию доступной другим скриптам
window.renderPassport = renderPassport;