$(document).ready(function(){
  // Инициализация Slick для каждой карусели
  $('.catalog__slider').slick({
      slidesToShow: 3,   // Количество видимых слайдов
      slidesToScroll: 1,  // Количество слайдов, которые прокручиваются за раз
      infinite: true,     // Включаем бесконечный цикл
      autoplaySpeed: 2000, // Скорость автопрокрутки (мс)
      dots: false,        // Отключаем точки навигации
      arrows: true,       // Включаем стрелки для навигации
      responsive: [
          {
              breakpoint: 992,  // Для экранов больше 992px
              settings: {
                  slidesToShow: 2,
                  slidesToScroll: 1
              }
          },
          {
              breakpoint: 576,  // Для экранов меньше 576px
              settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1
              }
          }
      ]
  });
});



// Логика работы чекбоксов
const checkboxes = document.querySelectorAll('.add-to-cart');
const cartItems = document.getElementById('catalog__cart-items');

checkboxes.forEach(checkbox => {
  checkbox.addEventListener('change', () => {
    const selectedItems = Array.from(checkboxes)
      .filter(cb => cb.checked)
      .map(cb => cb.value);
    cartItems.textContent = "Выбранные товары:\n" + selectedItems.join("\n");
    cartItems.style.whiteSpace = "pre-line";
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector(".burger");
  const nav = document.querySelector(".nav");

  const toggleMenu = (event) => {
      event.stopPropagation();
      burger.classList.toggle("active");
      nav.classList.toggle("nav--active");
  };

  burger.addEventListener("click", toggleMenu);

  document.addEventListener("click", ({ target }) => {
      if (!nav.contains(target) && !burger.contains(target)) {
          burger.classList.remove("active");
          nav.classList.remove("nav--active");
      }
  });

  document.querySelectorAll(".nav__link").forEach(link =>
      link.addEventListener("click", () => {
          burger.classList.remove("active");
          nav.classList.remove("nav--active");
      })
  );
});
