function openMatchModal(eventId) {
    const modal = document.getElementById('match-modal');

    if (!modal) {
        console.error('Окно события не найдено');
        return;
    }

    const data = window.MOLVA_DATA || {};
    const events = data.events || [];
    const formats = data.formats || [];
    const tracks = data.tracks || [];

    const eventItem = typeof eventId === 'object'
        ? eventId
        : events.find(item => String(item.id) === String(eventId));

    if (!eventItem) {
        console.error('Событие не найдено:', eventId);
        return;
    }

    const formatObj = formats.find(f => f.id === eventItem.format);
    const trackObj = tracks.find(t => t.id === eventItem.track);

    modal.innerHTML = `
        <div class="match-content">
            <button class="close-modal" aria-label="Закрыть">×</button>
            <h2 class="match-title"></h2>
            <div class="match-details">
                <p><strong>Дата:</strong> <span class="match-date"></span></p>
                <p><strong>Формат:</strong> <span class="match-format"></span></p>
                <p><strong>Направление:</strong> <span class="match-track"></span></p>
                <p><strong>Результат (выход):</strong> <span class="match-output"></span></p>
                <p><strong>Примечание:</strong></p>
                <p class="match-description"></p>
            </div>
        </div>
    `;

    modal.querySelector('.match-title').textContent = eventItem.title || 'Событие';
    modal.querySelector('.match-date').textContent = eventItem.date || 'Не указана';
    modal.querySelector('.match-format').textContent = formatObj ? `${formatObj.name} (${formatObj.code})` : (eventItem.format || '—');
    modal.querySelector('.match-track').textContent = trackObj ? trackObj.label : (eventItem.track || '—');
    modal.querySelector('.match-output').textContent = eventItem.output || 'Нет данных';
    modal.querySelector('.match-description').textContent = eventItem.note || 'Описание отсутствует';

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

window.openMatchModal = openMatchModal;
