// =========================================================
// GOA — немного JavaScript (только самое простое).
// Этот файл подключён на всех страницах сайта.
// =========================================================


// 1. Мобильное меню: кнопка «მენიუ» открывает и закрывает навигацию
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

// после клика по ссылке меню закрываем его
siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", false);
  });
});


// 2. Сколько дней осталось до зимнего лагеря.
//    Счётчиков может быть несколько (на главной и на странице лагеря),
//    поэтому берём все элементы с атрибутом data-countdown.
const msInDay = 1000 * 60 * 60 * 24;

document.querySelectorAll("[data-countdown]").forEach(function (countdown) {
  const startDate = new Date(countdown.dataset.countdown);
  const daysLeft = Math.ceil((startDate - new Date()) / msInDay);

  // показываем счётчик, только пока лагерь ещё не начался
  if (daysLeft > 0) {
    countdown.querySelector(".countdown-days").textContent = daysLeft;
    countdown.hidden = false;
  }
});


// 3. Текущий год в подвале
document.getElementById("year").textContent = new Date().getFullYear();
