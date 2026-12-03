$(document).ready(function() {
    $('.lang-wrapper a').on('click', function(e) {
        // 1. Скасовуємо стандартну поведінку посилання (<a href="#">)
        e.preventDefault();

        // 2. Прибираємо клас .is-active у всіх посилань перемикача
        $('.lang-wrapper a').removeClass('is-active');

        // 3. Додаємо клас .is-active натиснутому елементу (UA або EN)
        $(this).addClass('is-active');

        // 4. (Опціонально) Оновлюємо системний атрибут lang у тегу <html>
        const currentLang = $(this).text().trim().toLowerCase(); // 'ua' або 'en'
        $('html').attr('lang', currentLang === 'ua' ? 'uk' : 'en');
    });
});

$(document).ready(function() {
    const $reviewsCarousel = $('.reviews-section .reviews-carousel');

    $reviewsCarousel.not('.slick-initialized').slick({
        slidesToShow: 4,          // Відображаємо 4 картки одночасно
        slidesToScroll: 1,        // Гортаємо по 1 картці за клік
        infinite: true,           // Нескінченна циклічна прокрутка
        speed: 500,               // Швидкість анімації переходу (0.5 секунди)
        dots: true,               // Показуємо крапки навігації під слайдером
        arrows: true,             // Показуємо стрілки "Вперед" / "Назад"
        autoplay: true,           // Вмикаємо автоматичне перемикання слайдів
        autoplaySpeed: 4000,      // Інтервал автопрокрутки (4 секунди)
        centerMode: true,         // Активний слайд завжди по центру
        centerPadding: '0px',     // Відступ по краях у центрованому режимі
        variableWidth: false,     // Усі картки мають однакову фіксовану ширину
        fade: false,              // Звичайне гортання (для fade потрібно slidesToShow: 1)
        cssEase: 'ease-in-out',   // Плавність анімації переходу
        prevArrow: "<button type='button' class='slick-prev pull-left' aria-label='Previous arrow'><i class='fa fa-angle-left'></i></button>",
        nextArrow: "<button type='button' class='slick-next pull-right' aria-label='Next arrow'><i class='fa fa-angle-right'></i></button>",
        responsive: [
            {
                breakpoint: 1200,     // Для екранів шириною менше 1200px
                settings: {
                    slidesToShow: 3,
                    arrows: true
                }
            },
            {
                breakpoint: 992,      // Для планшетів (менше 992px)
                settings: {
                    slidesToShow: 2,
                    centerMode: false   // Вимикаємо центрування для парної кількості слайдів
                }
            },
            {
                breakpoint: 576,      // Для смартфонів (менше 576px)
                settings: {
                    slidesToShow: 1,
                    arrows: false,      // Ховаємо стрілки на мобільних екранах
                    dots: true
                }
            }
        ]
    });
});


    document.addEventListener('DOMContentLoaded', function () {
    // Відкривання/закривання меню по кліку на кнопку "Меню"
    const toggleBtn = document.querySelector('.menu-toggle');
    const mainMenu = document.querySelector('.main-menu');

    if (toggleBtn && mainMenu) {
    toggleBtn.addEventListener('click', function () {
    mainMenu.classList.toggle('show');
});
}

    // Перемикач мов UA / EN
    const langLinks = document.querySelectorAll('.lang-wrapper a');
    langLinks.forEach(link => {
    link.addEventListener('click', function (e) {
    e.preventDefault();
    langLinks.forEach(item => item.classList.remove('is-active'));
    this.classList.add('is-active');
});
});
});