// 메인 페이지: 스크롤 장면 영상(GSAP), 스크롤 등장 효과(AOS), 섬 확장 연출(GSAP)
gsap.registerPlugin(ScrollTrigger);

// ---------- 스크롤 장면 (섬 도착 · 걷기 · 봉그깅) ----------
// 섹션(section)을 화면에 붙잡아 두고(pin), 스크롤한 만큼 그 안의 영상(videos) 재생 위치를 0초에서 끝(seconds)까지 옮긴다(scrub).
// 거꾸로 스크롤하면 영상도 거꾸로 돌아간다. seconds 는 영상의 길이(초)
function scrollVideo(section, videos, seconds) {
  const timeline = gsap.timeline({
    scrollTrigger: { trigger: section, start: "center center", end: "+=2400", scrub: true, pin: true }
  });
  timeline.to(videos, { currentTime: seconds, ease: "none" });
}

scrollVideo(".arrive", ".arrive video", 8);
scrollVideo(".walk", ".walk video", 8.2);
scrollVideo(".bong", ".bong video", 6.9);

// ---------- 스크롤 등장 효과 (AOS) ----------
// data-aos 를 적은 요소가 화면에 들어올 때 떠오르게 한다.
// 장면을 붙잡아 두면(pin) 아래 내용의 위치가 바뀌므로, GSAP 이 위치를 다시 잴 때마다 AOS 도 다시 재게 한다
AOS.init();
ScrollTrigger.addEventListener("refresh", function () {
  AOS.refresh();
});

// ---------- 섬 확장 (GSAP) ----------

// 섹션이 화면에 들어오면 한 번 재생된다:
// 처음 섬이 뜨고 → 경험치 게이지가 칸칸이 차고 → 화살표가 나오고 → 넓어진 섬이 통 튀어나온다
const expandTimeline = gsap.timeline({ scrollTrigger: { trigger: ".expand", start: "top 55%" } });
expandTimeline.from(".zone-1", { y: 40, opacity: 0, duration: 0.5 });
expandTimeline.from(".zone-up", { opacity: 0, duration: 0.3 });
expandTimeline.from(".up-fill", { scaleX: 0, ease: "steps(10)", duration: 0.8 });
expandTimeline.from(".zone-arrow", { x: -16, opacity: 0, duration: 0.25 });
expandTimeline.from(".zone-2", { scale: 0.7, opacity: 0, ease: "back.out(1.6)", duration: 0.5 });
