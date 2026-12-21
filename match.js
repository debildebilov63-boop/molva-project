function openMatchModal(matchId) {
    const modal = document.getElementById('match-modal');

    if (!modal) {
        console.error('Окно матча не найдено');
        return;
    }

    const matches = typeof SEASON_DATA !== 'undefined'
    ? SEASON_DATA.matches || []
    : [];

    const match = typeof matchId === 'object'
        ? matchId
        : matches.find(item => item.id === Number(matchId));

    if (!match) {
        console.error('Матч не найден:', matchId);
        return;
    }

    modal.innerHTML = `
        <div class="match-content">
            <button class="close-modal" aria-label="Закрыть">
                ×
            </button>

            <h2 class="match-title"></h2>

            <div class="match-details">
                <p><strong>Дата:</strong> <span class="match-date"></span></p>
                <p><strong>Место:</strong> <span class="match-location"></span></p>
                <p><strong>Статус:</strong> <span class="match-status"></span></p>
                <p><strong>Счёт:</strong> <span class="match-score"></span></p>
                <p><strong>Описание:</strong></p>
                <p class="match-description"></p>
            </div>
        </div>
    `;

    modal.querySelector('.match-title').textContent =
        match.title || 'Матч';

    modal.querySelector('.match-date').textContent =
        match.date || 'Не указана';

    modal.querySelector('.match-location').textContent =
        match.location || 'Не указано';

    modal.querySelector('.match-status').textContent =
        match.status === 'completed' ? 'Завершён' :
        match.status === 'upcoming' ? 'Предстоящий' :
        match.status || 'Неизвестен';

    modal.querySelector('.match-score').textContent =
        match.score || 'Нет данных';

    modal.querySelector('.match-description').textContent =
        match.description || 'Описание отсутствует';

    modal.classList.remove('hidden');

    modal.querySelector('.close-modal').addEventListener('click', () => {
        modal.classList.add('hidden');
    });
    
    modal.onclick = (event) => {
        if (event.target === modal) {
            modal.classList.add('hidden');
        }
    };
}

// Делаем функцию доступной для calendar.js
window.openMatchModal = openMatchModal;
