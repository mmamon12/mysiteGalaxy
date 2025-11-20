// Переменные игры
let altitude = 0;
let speed = 0;
let fuel = 100;
let isLaunched = false;
let isBoostActive = false;
let gameInterval;
let targetAltitude = 300 + Math.floor(Math.random() * 200); // Случайная цель 300-500 км
let missionSuccess = false;

// Запуск ракеты
function launchRocket() {
    if (!isLaunched && fuel > 0) {
        isLaunched = true;
        document.getElementById('launchBtn').disabled = true;
        document.getElementById('boostBtn').disabled = false;
        document.getElementById('stabilizeBtn').disabled = false;
        document.getElementById('flame').classList.add('active');
        
        document.getElementById('gameMessage').textContent = 'Запуск! Ракета набирает высоту...';
        
        // Запускаем игровой цикл
        gameInterval = setInterval(updateGame, 100);
    }
}

// Ускорение
function boostRocket() {
    if (isLaunched && fuel >= 5 && !missionSuccess) {
        isBoostActive = true;
        setTimeout(() => { isBoostActive = false; }, 2000); // Ускорение на 2 секунды
        fuel -= 5;
        updateFuel();
    }
}

// Стабилизация
function stabilizeRocket() {
    if (isLaunched && fuel >= 3 && !missionSuccess) {
        speed = Math.max(0.1, speed * 0.7); // Уменьшаем скорость на 30%
        fuel -= 3;
        updateFuel();
        document.getElementById('gameMessage').textContent = 'Стабилизация... Скорость уменьшена.';
    }
}

// Обновление игры
function updateGame() {
    if (!isLaunched || missionSuccess) return;

    // Обновляем скорость и высоту
    if (isBoostActive && fuel > 0) {
        speed += 0.3;
        fuel -= 0.5;
    } else {
        speed = Math.max(0.1, speed - 0.05); // Постепенное замедление
    }

    altitude += speed;
    
    // Обновляем отображение
    updateDisplay();

    // Проверяем условия окончания игры
    if (fuel <= 0) {
        endGame('❌ Топливо закончилось! Ракета не достигла орбиты.');
    } else if (altitude >= targetAltitude) {
        missionSuccess = true;
        endGame('🎉 Поздравляем! Ракета успешно вышла на орбиту! Высота: ' + Math.round(altitude) + ' км');
    } else if (speed <= 0.1 && altitude > 50) {
        endGame('❌ Скорость слишком мала! Ракета не может преодолеть гравитацию.');
    }
}

// Обновление отображения
function updateDisplay() {
    document.getElementById('altitude').textContent = Math.round(altitude) + ' км';
    document.getElementById('speed').textContent = speed.toFixed(1) + ' км/с';
    document.getElementById('fuel').textContent = Math.round(fuel) + '%';
    
    // Обновляем уровень топлива
    document.getElementById('fuelLevel').style.width = fuel + '%';
    
    // Обновляем позицию ракеты
    const rocket = document.getElementById('rocket');
    const launchPad = document.querySelector('.launch-pad');
    const maxHeight = launchPad.offsetHeight - 100;
    const rocketPosition = Math.min((altitude / targetAltitude) * maxHeight, maxHeight);
    
    rocket.style.bottom = (50 + rocketPosition) + 'px';
    
    // Обновляем цель
    document.getElementById('target').textContent = '🎯 ' + targetAltitude + ' км';
}

// Обновление топлива
function updateFuel() {
    document.getElementById('fuel').textContent = Math.round(fuel) + '%';
    document.getElementById('fuelLevel').style.width = fuel + '%';
    
    if (fuel < 20) {
        document.getElementById('fuelLevel').style.background = 'linear-gradient(90deg, #ff4757, #ff3838)';
    } else {
        document.getElementById('fuelLevel').style.background = 'linear-gradient(90deg, var(--alien-green), var(--comet-cyan))';
    }
}

// Конец игры
function endGame(message) {
    clearInterval(gameInterval);
    document.getElementById('gameMessage').textContent = message;
    document.getElementById('flame').classList.remove('active');
    
    // Отключаем кнопки управления
    document.getElementById('boostBtn').disabled = true;
    document.getElementById('stabilizeBtn').disabled = true;
    
    if (missionSuccess) {
        document.getElementById('gameMessage').className = 'message';
        // Показываем анимацию успеха
        const rocket = document.getElementById('rocket');
        rocket.style.transition = 'all 3s ease-in-out';
        rocket.style.transform = 'translateX(-50%) rotate(45deg)';
    } else {
        document.getElementById('gameMessage').className = 'message error';
        // Анимация падения
        const rocket = document.getElementById('rocket');
        rocket.style.transition = 'all 2s ease-in';
        rocket.style.bottom = '50px';
        rocket.style.transform = 'translateX(-50%) rotate(-45deg)';
    }
}

// Сброс игры
function resetGame() {
    clearInterval(gameInterval);
    
    altitude = 0;
    speed = 0;
    fuel = 100;
    isLaunched = false;
    isBoostActive = false;
    missionSuccess = false;
    targetAltitude = 300 + Math.floor(Math.random() * 200);
    
    // Сбрасываем отображение
    document.getElementById('altitude').textContent = '0 км';
    document.getElementById('speed').textContent = '0 км/с';
    document.getElementById('fuel').textContent = '100%';
    document.getElementById('fuelLevel').style.width = '100%';
    document.getElementById('fuelLevel').style.background = 'linear-gradient(90deg, var(--alien-green), var(--comet-cyan))';
    
    // Сбрасываем ракету
    const rocket = document.getElementById('rocket');
    rocket.style.bottom = '50px';
    rocket.style.transform = 'translateX(-50%)';
    rocket.style.transition = 'all 0.5s ease';
    
    // Включаем кнопки
    document.getElementById('launchBtn').disabled = false;
    document.getElementById('boostBtn').disabled = true;
    document.getElementById('stabilizeBtn').disabled = true;
    
    document.getElementById('flame').classList.remove('active');
    document.getElementById('gameMessage').textContent = 'Готов к запуску! Используй управление для полета ракеты.';
    document.getElementById('gameMessage').className = 'message';
    
    // Обновляем цель
    document.getElementById('target').textContent = '🎯 ' + targetAltitude + ' км';
}

// Показать инструкции
function showInstructions() {
    alert(`🎮 ИНСТРУКЦИЯ ПО ЗАПУСКУ РАКЕТЫ:

🚀 ЗАПУСК - Начинает полет ракеты
⚡ УСКОРЕНИЕ - Увеличивает скорость (расходует топливо)
🎯 СТАБИЛИЗАЦИЯ - Уменьшает скорость (расходует топливо)

ЦЕЛЬ: Достигнуть высоты ${targetAltitude} км
СЛЕДИ ЗА: 
- Высотой и скоростью
- Уровнем топлива
- Не дай скорости упасть до нуля!

Удачи, космонавт! 🚀`);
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
    // Устанавливаем цель при загрузке
    document.getElementById('target').textContent = '🎯 ' + targetAltitude + ' км';
});