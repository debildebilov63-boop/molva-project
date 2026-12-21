window.MOLVA_DATA = {
  "disclaimer": "Учебное расписание. Даты и события придуманы для механики фильтров.",
  "levels": [
    { "id": "school", "label": "Школьник" },
    { "id": "student", "label": "Студент" },
    { "id": "spec", "label": "Специалист до 3 лет" }
  ],
  "tracks": [
    { "id": "skill", "label": "Навыки" },
    { "id": "practice", "label": "Практика" },
    { "id": "access", "label": "Доступ" }
  ],
  "formats": [
    { "id": "t01", "code": "T/01", "name": "Лекции", "track": "skill", "output": "отчёт", "thought": "Разбор ремесла, после которого остаётся конспект." },
    { "id": "t02", "code": "T/02", "name": "Гейм-джемы", "track": "practice", "output": "прототип", "thought": "Собрать играбельный кусок за короткое время." },
    { "id": "t03", "code": "T/03", "name": "Ассессмент", "track": "skill", "output": "отчёт", "thought": "Сверка уровня с ментором." },
    { "id": "t04", "code": "T/04", "name": "Разборы", "track": "practice", "output": "отчёт", "thought": "Критика чужих работ и фиксация выводов." },
    { "id": "t05", "code": "T/05", "name": "Журнал GIKI", "track": "skill", "output": "отчёт", "thought": "Текстовая аналитика и R&D." },
    { "id": "t06", "code": "T/06", "name": "Инкубаторы", "track": "practice", "output": "прототип", "thought": "Длинная практика до состояния показа." },
    { "id": "t07", "code": "T/07", "name": "Фестивали", "track": "access", "output": "питч", "thought": "Показ прототипа индустрии." },
    { "id": "t08", "code": "T/08", "name": "Митапы", "track": "access", "output": "питч", "thought": "Проверка питча на живых людях." }
  ],
  "events": [
    { "id": "e01", "title": "С чего начинают в играх", "format": "t01", "track": "skill", "levels": ["school", "student"], "date": "2026-02-12", "output": "отчёт", "note": "Вводная лекция." },
    { "id": "e02", "title": "Анимация: смотреть работу", "format": "t01", "track": "skill", "levels": ["school", "student", "spec"], "date": "2026-03-05", "output": "отчёт", "note": "Лекция про ремесло." },
    { "id": "e03", "title": "Джем выходного дня", "format": "t02", "track": "practice", "levels": ["school", "student"], "date": "2026-02-21", "output": "прототип", "note": "Короткий джем." },
    { "id": "e04", "title": "Джем для практикующих", "format": "t02", "track": "practice", "levels": ["spec"], "date": "2026-04-18", "output": "прототип", "note": "Для специалистов." },
    { "id": "e05", "title": "Ассессмент с ментором", "format": "t03", "track": "skill", "levels": ["student", "spec"], "date": "2026-03-14", "output": "отчёт", "note": "Фиксация уровня." },
    { "id": "e06", "title": "Первый взгляд на портфолио", "format": "t03", "track": "skill", "levels": ["school"], "date": "2026-04-04", "output": "отчёт", "note": "Школьный ассессмент." },
    { "id": "e07", "title": "Разбор прототипов", "format": "t04", "track": "practice", "levels": ["student", "spec"], "date": "2026-03-28", "output": "отчёт", "note": "Чужие прототипы." },
    { "id": "e08", "title": "Разбор джемов", "format": "t04", "track": "practice", "levels": ["school", "student"], "date": "2026-05-09", "output": "отчёт", "note": "Работы с джема." },
    { "id": "e09", "title": "Открытый стол GIKI", "format": "t05", "track": "skill", "levels": ["student", "spec"], "date": "2026-02-28", "output": "отчёт", "note": "Текст в журнал." },
    { "id": "e10", "title": "R&D-час журнала", "format": "t05", "track": "skill", "levels": ["spec"], "date": "2026-04-25", "output": "отчёт", "note": "Исследовательский час." },
    { "id": "e11", "title": "Инкубатор прототипов", "format": "t06", "track": "practice", "levels": ["student", "spec"], "date": "2026-03-20", "output": "прототип", "note": "Длинная практика." },
    { "id": "e12", "title": "Короткая смена инкубатора", "format": "t06", "track": "practice", "levels": ["school"], "date": "2026-05-16", "output": "прототип", "note": "Для школьников." },
    { "id": "e13", "title": "Фестиваль прототипов", "format": "t07", "track": "access", "levels": ["student", "spec"], "date": "2026-05-23", "output": "питч", "note": "Показ прототипов." },
    { "id": "e14", "title": "Митап сезона", "format": "t08", "track": "access", "levels": ["school", "student", "spec"], "date": "2026-04-11", "output": "питч", "note": "Общий митап." },
    { "id": "e15", "title": "Митап: три минуты", "format": "t08", "track": "access", "levels": ["student"], "date": "2026-05-30", "output": "питч", "note": "Короткий рассказ." },
    { "id": "e16", "title": "Показ питчей", "format": "t07", "track": "access", "levels": ["spec"], "date": "2026-06-06", "output": "питч", "note": "Фестивальный показ." }
  ]
};
