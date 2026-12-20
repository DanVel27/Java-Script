/* Життєвий цикл (програми) - послідовність етапів, що їх
проходить програма протягом роботи: від початку (старту)
до завершення. 
Формування сторінки у браузері проходить декілька етапів:
завантаження, виконання HTML, побудова представлення (
розрахунок координат всіх елементів). Особливість ще й
у тому, що скрипти використовуються у тому порядку, в якому
вони зазначені в HTML. Зокрема, якщо скрипт знаходиться
ДО того, як інший елемент, цей скрипт "не бачить" цього
елемента. Тому
а) скрипти розміщують у самому кінці, перед закриттям </body> 
б) звернення до елементів починають тоді, коли подається
    подія життєвого циклу про готовність всього документу */

document.addEventListener('DOMContentLoaded', function() {
    moveGates();
});

let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates() {
    gatesLeft += gatesVelocity;

    if (gatesLeft >= 890 || gatesLeft <= 10) {
        gatesVelocity = -gatesVelocity;
    }

    const gate = document.getElementById('gates');

    if (!gate) {
        alert("id='gates' not found");
        return;
    }

    gate.style['margin-left'] = gatesLeft + 'px';

    setTimeout(moveGates, 20);
}


// Статистика ударів
let stats = {
    weak: {
        hits: 0,
        misses: 0
    },
    strong: {
        hits: 0,
        misses: 0
    }
};


// Оновлення статистики на сторінці
function updateStats() {
    const weak = stats.weak;
    const strong = stats.strong;

    let totalHits = weak.hits + strong.hits;
    let totalMisses = weak.misses + strong.misses;
    let totalAttempts = totalHits + totalMisses;

    document.getElementById('totalStats').textContent =
        `Усього спроб: ${totalAttempts} | ` +
        `Влучань: ${totalHits} | Промахів: ${totalMisses}`;

    document.getElementById('weakStats').textContent =
        `Слабкий удар: ${weak.hits + weak.misses} спроб, ` +
        `${weak.hits} влучань, ${weak.misses} промахів`;

    document.getElementById('strongStats').textContent =
        `Сильний удар: ${strong.hits + strong.misses} спроб, ` +
        `${strong.hits} влучань, ${strong.misses} промахів`;
}


// Обробка натискання клавіш
document.addEventListener('keydown', function(e) {

    if (isBallMoving) {
        return;
    }

    if (e.code === 'Space') {
        e.preventDefault();

        ballVelocity = 2;
        currentPower = 'weak';

        startBall();
    }
    else if (e.code === 'Enter') {
        e.preventDefault();

        ballVelocity = 4;
        currentPower = 'strong';

        startBall();
    }
});


let ballTop = 400;
let ballVelocity = 2;
let currentPower = 'weak';
let isBallMoving = false;


// Початок удару
function startBall() {
    isBallMoving = true;

    const result = document.getElementById('result');

    if (currentPower === 'weak') {
        result.textContent = 'Слабкий удар!';
    }
    else {
        result.textContent = 'Сильний удар!';
    }

    moveBall();
}


// Рух м'яча
function moveBall() {
    const ball = document.getElementById('ball');

    if (!ball) {
        alert("id='ball' not found");
        return;
    }

    ballTop -= ballVelocity;

    if (ballTop <= 0) {

        // Перевірка влучання у ворота
        if (gatesLeft < 500 && gatesLeft > 400) {

            // Зараховуємо влучання
            stats[currentPower].hits++;

            document.getElementById('result').textContent =
                'ГОЛ! Ви влучили у ворота!';

        }
        else {

            // Зараховуємо промах
            stats[currentPower].misses++;

            document.getElementById('result').textContent =
                'Промах! Спробуйте ще раз.';
        }

        // Оновлюємо статистику
        updateStats();

        // Повертаємо м'яч на початкову позицію
        ballTop = 400;
        ball.style['margin-top'] = ballTop + 'px';

        isBallMoving = false;
    }
    else {
        ball.style['margin-top'] = ballTop + 'px';

        setTimeout(moveBall, 20);
    }
}
