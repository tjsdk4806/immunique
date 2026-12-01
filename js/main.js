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

const videos = document.querySelectorAll(".section02 .video-box video");

videos.forEach((video) => {
  const videoBox = video.closest(".video-box");

  // 음소거 설정 (hover 재생을 위해)
  video.muted = true;

  // 마우스를 올리면 재생
  videoBox.addEventListener("mouseenter", () => {
    video.play();
  });

  // 마우스를 내리면 일시정지
  videoBox.addEventListener("mouseleave", () => {
    video.pause();
  });
});
const familyBtn = document.querySelector(".family-btn");
const familyList = document.querySelector(".family-list");

familyBtn.addEventListener("click", () => {
  familyBtn.classList.toggle("on");
  familyList.classList.toggle("on");
});
