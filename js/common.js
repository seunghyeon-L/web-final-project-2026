// 두 페이지(index.html, contact.html)가 함께 쓰는 스크립트: 다크모드 토글, 모바일 햄버거 메뉴

// ---------- 다크모드 (낮의 섬 ↔ 밤의 섬) ----------
// 버튼을 누르면 body 에 dark 클래스를 붙였다 뗀다.
// 색은 css/style.css 의 변수(:root 와 .dark)가 바꾸고, 여기서는 클래스와 버튼 글자만 바꾼다.
const body = document.querySelector('body');
const themeBtn = document.querySelector('.theme-btn');

themeBtn.addEventListener('click', function () {
  body.classList.toggle('dark');

  if (body.classList.contains('dark')) {
    themeBtn.textContent = '낮 모드';
  } else {
    themeBtn.textContent = '밤 모드';
  }
});

// ---------- 햄버거 메뉴 (767px 이하에서만 보인다) ----------
// 버튼을 누르면 메뉴에 open 클래스를 붙였다 뗀다. 메뉴 안의 링크를 누르면 다시 닫는다.
const menuBtn = document.querySelector('.menu-btn');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('.menu a');

menuBtn.addEventListener('click', function () {
  menu.classList.toggle('open');
});

menuLinks.forEach(function (link) {
  link.addEventListener('click', function () {
    menu.classList.remove('open');
  });
});
