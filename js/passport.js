const PASSPORT_STORAGE_KEY = 'molva_participant_profile';

function getDefaultParticipant() {
    const levels = (window.MOLVA_DATA && window.MOLVA_DATA.levels) || [];
    const defaultLevel = levels.length > 0 ? levels[1].label : 'Студент';

    return {
        name: 'Участник сезона',
        number: '001',
        level: defaultLevel,
        completedEvents: [],
        achievements: ['Первый вход в систему']
    };
}

function loadParticipant() {
    try {
        const saved = localStorage.getItem(PASSPORT_STORAGE_KEY);
        return saved ? JSON.parse(saved) : getDefaultParticipant();
    } catch (e) {
        return getDefaultParticipant();
    }
}

function renderPassport(participant) {
    const section = document.getElementById('passport-section');

    if (!section) {
        console.error('Секция паспорта не найдена');
        return;
    }

    const profile = participant || loadParticipant();
    const completedEvents = Array.isArray(profile.completedEvents) ? profile.completedEvents : [];
    const achievements = Array.isArray(profile.achievements) ? profile.achievements : [];
    const totalEvents = (window.MOLVA_DATA && window.MOLVA_DATA.events) ? window.MOLVA_DATA.events.length : 0;

    section.innerHTML = `
        <div class="passport-card">
            <h2 class="passport-heading">Паспорт участника</h2>

            <div class="passport-info">
                <p><strong>Имя:</strong> <span class="passport-name"></span></p>
                <p><strong>ID участника:</strong> <span class="passport-number"></span></p>
                <p><strong>Уровень:</strong> <span class="passport-rank"></span></p>
                <p><strong>Пройдено событий:</strong> <span class="passport-matches"></span></p>
            </div>

            <div class="passport-achievements">
                <h3>Достижения</h3>
                <ul class="achievements-list"></ul>
            </div>
        </div>
    `;

    section.querySelector('.passport-name').textContent = profile.name || 'Не указано';
    section.querySelector('.passport-number').textContent = profile.number || '001';
    section.querySelector('.passport-rank').textContent = profile.level || 'Не указан';
    section.querySelector('.passport-matches').textContent = `${completedEvents.length} из ${totalEvents}`;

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

document.addEventListener('DOMContentLoaded', () => {
    renderPassport(loadParticipant());
});

window.renderPassport = renderPassport;
