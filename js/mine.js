new WOW().init();
const meSwiper = new Swiper(".swiper-container", {
  pagination: {
    el: ".project-pagination",
    bulletClass: "project-bullet",
    bulletActiveClass: "project-bullet-active",
    clicable: true,
  },
  slidesPerView: 1,
  spaceBetween: 30,
});
