let quote = document.getElementById('quote')

const firstPartQuote = [
    'Программирование сегодня, -',
    'Не волнуйтесь, если',
    'Чем гуще лес,',
    'Иногда лучше остаться спать дома в понедельник, если',
    'Удивляют люди, кторые думают, что',
    'Один в поле,',
    'Есть два типа языков программирования: те, на которые люди ругаются, и те, которые',
    'Неработающая программа обычно приносит меньше вреда, чем',
]

const secondPartQuote = [
    'гонка разработчиков программ.',
    'что-то не работает.',
    'провести всю неделю в отладке написанного в понедельник кода это плохо.',
    'ненавидят компьютеры.',
    'никто не использует.',
    'плохой код',
    'я придумал',
    'z ghblevfk!',
]

function generateQuote() {
    
    //Функция 1. Возвращает случайный элемент из массива с цитатой.
    function getRandomElement(arr, endIndex) {
        return arr[Math.floor(Math.random() * endIndex)]
    }
    
    //Две переменные. Для создания рандомных первой и второй частей цитаты.
    const randomFirstQuote = getRandomElement(firstPartQuote, firstPartQuote.length)
    const randomSecondQuote = getRandomElement(secondPartQuote, secondPartQuote.length)
    
    //Переменная для полной цитаты.
    fullQuote = randomFirstQuote + " " + randomSecondQuote
    
    //Функция 2. Показывает новую цитату.
    function showQuote() {
        quote.textContent = fullQuote
        if (fullQuote.length < 48) {
            quote.style.fontSize = '42px';
        } else {
            quote.style.fontSize = '32px';
        }
        quote.classList.add('show')
    }
    
    //Функция 3. Скрывает текущую цитату.
    function hide() {
        quote.classList.remove('show')
        setTimeout(showQuote, 500)
    }
    hide()

}

generateQuote()