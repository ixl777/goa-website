const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

navToggle.addEventListener("click", function () {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", isOpen);
});

siteNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    siteNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", false);
  });
});

const msInDay = 1000 * 60 * 60 * 24;

document.querySelectorAll("[data-countdown]").forEach(function (countdown) {
  const startDate = new Date(countdown.dataset.countdown);
  const daysLeft = Math.ceil((startDate - new Date()) / msInDay);

  if (daysLeft > 0) {
    countdown.querySelector(".countdown-days").textContent = daysLeft;
    countdown.hidden = false;
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
