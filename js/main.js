const header = document.querySelector(".header");
const gnb = document.querySelector(".gnb");

// let myAge = 30;
// myAge = 32;
// const myGender = "male";
// myGender = "female";

gnb.addEventListener("mouseenter", () => {
  header.classList.add("active");
  //alert("마우스 올라왔음");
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
const btnLanguage = document.querySelector(".btn-language");
const language = document.querySelector(".language");

btnLanguage.addEventListener("click", () => {
  language.classList.toggle("on");
});

// for (let i = 0; i < 3; i++) {
//   console.log(i);
//   videos[i].addEventListener("mouseenter", () => {
//     videos[i].play();
//   });
//   videos[i].addEventListener("mouseleave", () => {
//     videos[i].pause();
//   });
// }

// const videos = document.querySelectorAll(".section02 .video-box video");

const familyBtn = document.querySelector(".family-btn");
const familyList = document.querySelector(".family-list");

familyBtn.addEventListener("click", () => {
  familyBtn.classList.toggle("on");
  familyList.classList.toggle("on");
});
