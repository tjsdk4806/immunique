const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge =30;
// myAge =32;
// const myGender ="female";

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  // alert("마우스올라왔음");
});

gnb.addEventListener("mouseleave", () => {
  header.classList.remove("active");
});

window.addEventListener("scroll", () => {
  if (window.scrollY > 0) {
    header.classList.add("on");
  } else {
    header.classList.remove("on");
  }
});
const languageBtn = document.querySelector(".btn-language");
const language = document.querySelector(".language");

languageBtn.addEventListener("click", () => {
  language.classList.toggle("on");
});
