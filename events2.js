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

document.addEventListener('DOMContentLoaded', function(){
    /* В обробнику даної події доступні всі елементи сторінки, 
    незалежно від порядку їх оголошення. */
    moveGates();
});

let gatesLeft = 450;
let gatesVelocity = 2;

function moveGates() {
    gatesLeft += gatesVelocity;
    if( gatesLeft >= 890 || gatesLeft <= 10) {
        gatesVelocity = -gatesVelocity;
    }
    // прямий доступ до елементів по id вважається ненадійним
    // рекомендується здійснювати пошук і перевірку
    const gate = document.getElementById('gates')
    if(!gate) {
        alert("id='gates' not found")
        return
    }
    gate.style['margin-left'] = gatesLeft + 'px';
    setTimeout(moveGates, 20)
}

document.addEventListener('keydown', function(e) {
    if(ballTop === 400){
        if(e.keyCode == 32){ // натиснемо Enter
            ballVelocity = 2;
            moveBall()
        }
        else if(e.keyCode == 13){ // натиснемо пробіл
            ballVelocity = 4;
            moveBall()
        }
    }
    // console.log(e)
});

let ballTop = 400;
let ballVelocity = 2;

function moveBall() {
    ballTop -= ballVelocity;
    if( ballTop < 0) { // Висота контакту з воротами
        if(gatesLeft < 500 && gatesLeft > 400) {
           alert("GOAL") 
        }
        else {
            alert("LOOSE")
        }
        ballTop = 400;
        ball.style['margin-top'] = ballTop + 'px';
    }
    else {
        const ball = document.getElementById('ball');
        if(!ball) {
            alert("id='ball' not found");
            return
        }
        ball.style['margin-top'] = ballTop + 'px';
        setTimeout(moveBall, 20);
    }
}