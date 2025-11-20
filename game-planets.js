// Данные для игры "Угадай планету"
const planets = [
    {
        name: "Марс",
        emoji: "🪐",
        description: "Красная планета, названная в честь римского бога войны",
        facts: ["Имеет два спутника", "Самый высокий вулкан в Солнечной системе", "Продолжительность дня 24.6 часа"]
    },
    {
        name: "Юпитер",
        emoji: "🪐",
        description: "Крупнейшая планета Солнечной системы, газовый гигант",
        facts: ["Имеет 79 известных спутников", "Большое красное пятно - гигантский шторм", "Состоит в основном из водорода и гелия"]
    },
    {
        name: "Венера",
        emoji: "🪐",
        description: "Вторая планета от Солнца, известная как 'утренняя звезда'",
        facts: ["Самая горячая планета", "Вращается в обратном направлении", "Имеет плотную атмосферу из углекислого газа"]
    },
    {
        name: "Сатурн",
        emoji: "🪐",
        description: "Планета с самыми заметными кольцами в Солнечной системе",
        facts: ["Кольца состоят из льда и камней", "Имеет 82 спутника", "Менее плотный, чем вода"]
    },
    {
        name: "Меркурий",
        emoji: "🪐",
        description: "Самая маленькая и ближайшая к Солнцу планета",
        facts: ["Нет атмосферы", "Сильные перепады температур", "Год длится 88 земных дней"]
    },
    {
        name: "Уран",
        emoji: "🪐",
        description: "Ледяной гигант, вращающийся 'на боку'",
        facts: ["Ось вращения наклонена на 98 градусов", "Имеет слабые кольца", "Открыт в 1781 году"]
    },
    {
        name: "Нептун",
        emoji: "🪐",
        description: "Самый ветреный мир в Солнечной системе",
        facts: ["Самые сильные ветра", "Открыт с помощью математических расчетов", "Год длится 165 земных лет"]
    }
];

// Переменные игры
let currentPlanet = null;
let score = 0;
let level = 1;
let lives = 3;
let usedPlanets = [];

// Инициализация игры
function initGame() {
    score = 0;
    level = 1;
    lives = 3;
    usedPlanets = [];
    updateStats();
    nextQuestion();
}

// Следующий вопрос
function nextQuestion() {
    if (usedPlanets.length >= planets.length) {
        usedPlanets = []; // Начинаем заново, если все планеты использованы
    }

    // Выбираем случайную планету, которую еще не использовали
    let availablePlanets = planets.filter(planet => !usedPlanets.includes(planet.name));
    if (availablePlanets.length === 0) {
        // Если все планеты использованы, начинаем заново
        availablePlanets = planets;
        usedPlanets = [];
    }
    
    currentPlanet = availablePlanets[Math.floor(Math.random() * availablePlanets.length)];
    usedPlanets.push(currentPlanet.name);

    // Обновляем описание
    document.getElementById('planetDescription').textContent = currentPlanet.description;
    document.getElementById('planetEmoji').innerHTML = currentPlanet.emoji;

    // Создаем варианты ответов
    createOptions();

    // Сбрасываем сообщение
    document.getElementById('gameMessage').textContent = 'Выбери правильный ответ!';
    document.getElementById('gameMessage').className = 'message';

    updateStats();
}

// Создание вариантов ответов
function createOptions() {
    const optionsGrid = document.getElementById('optionsGrid');
    optionsGrid.innerHTML = '';

    // Создаем массив с правильным и неправильными ответами
    let options = [currentPlanet.name];
    
    // Добавляем случайные неправильные ответы
    let wrongOptions = planets
        .filter(planet => planet.name !== currentPlanet.name)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(planet => planet.name);

    options = options.concat(wrongOptions);
    
    // Перемешиваем варианты
    options.sort(() => Math.random() - 0.5);

    // Создаем кнопки вариантов
    options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'planet-option';
        button.textContent = option;
        button.onclick = () => checkAnswer(option);
        optionsGrid.appendChild(button);
    });
}

// Проверка ответа
function checkAnswer(selectedAnswer) {
    const options = document.querySelectorAll('.planet-option');
    const isCorrect = selectedAnswer === currentPlanet.name;

    // Отключаем все кнопки
    options.forEach(option => {
        option.style.pointerEvents = 'none';
        if (option.textContent === currentPlanet.name) {
            option.classList.add('correct');
        } else if (option.textContent === selectedAnswer && !isCorrect) {
            option.classList.add('incorrect');
        }
    });

    if (isCorrect) {
        score += level * 10;
        level++;
        document.getElementById('gameMessage').textContent = 
            `✅ Правильно! ${currentPlanet.facts[Math.floor(Math.random() * currentPlanet.facts.length)]}`;
        document.getElementById('gameMessage').className = 'message';
    } else {
        lives--;
        document.getElementById('gameMessage').textContent = 
            `❌ Неправильно! Это ${currentPlanet.name}. ${currentPlanet.facts[0]}`;
        document.getElementById('gameMessage').className = 'message error';
    }

    updateStats();

    // Проверка окончания игры
    if (lives <= 0) {
        setTimeout(endGame, 1500);
    }
}

// Обновление статистики
function updateStats() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('lives').innerHTML = '❤️'.repeat(Math.max(0, lives));
}

// Конец игры
function endGame() {
    document.getElementById('gameMessage').textContent = 
        `🎮 Игра окончена! Твой результат: ${score} очков. Хочешь сыграть еще?`;
    document.getElementById('gameMessage').className = 'message error';
    
    const options = document.querySelectorAll('.planet-option');
    options.forEach(option => option.style.pointerEvents = 'none');
    
    // Включаем кнопку запуска
    document.getElementById('launchBtn').disabled = false;
}

// Сброс игры
function resetGame() {
    initGame();
}

// Создание звездного фона
function createStars() {
    const starsContainer = document.getElementById('stars');
    const starsCount = 100;
    
    for (let i = 0; i < starsCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        
        const size = Math.random() * 3;
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        const delay = Math.random() * 5;
        
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${posX}%`;
        star.style.top = `${posY}%`;
        star.style.animationDelay = `${delay}s`;
        
        starsContainer.appendChild(star);
    }
}

// Запуск игры при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    createStars();
    initGame();
});