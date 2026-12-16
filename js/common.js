// 두 페이지(index.html, contact.html)가 함께 쓰는 스크립트: 다크모드 토글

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

