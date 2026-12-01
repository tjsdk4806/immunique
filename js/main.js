const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});
