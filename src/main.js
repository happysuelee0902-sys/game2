// 0) DOM이 만들어진 뒤에 실행되게
window.addEventListener('DOMContentLoaded', () => {

  // 1) ✅ 한 문자열에 콤마로 묶기 (뒤에 쉼표 ❌)
  const items = document.querySelectorAll('#star1, #star2, #star3, #circle1, #circle2, #circle3');
  console.log('items length:', items.length); // 기대: 6

  // 2) 각 요소에 터치 드래그 핸들러 연결
  items.forEach((el) => {
    // 안정화(덮임 방지 + 제스처 충돌 방지)
    el.style.position = el.style.position || 'fixed';
    el.style.zIndex = '9999';
    el.style.touchAction = 'none';
    el.style.willChange = 'transform';

    let startX = 0, startY = 0;
    let baseX  = 0, baseY  = 0;

    el.addEventListener('touchstart', (e) => {
      const t = e.touches[0];
      if (!t) return;

      startX = t.clientX;
      startY = t.clientY;

      // 이미 이동해 있던 translate 누적 반영
      const m = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      baseX = m.m41 || 0;
      baseY = m.m42 || 0;

      console.log('touchstart:', el.id, {startX, startY, baseX, baseY});
    }, { passive: true });

    el.addEventListener('touchmove', (e) => {
      const t = e.touches[0];
      if (!t) return;

      e.preventDefault(); // 드래그 중 화면 스크롤 방지 (passive:false여야 함)

      const dx = t.clientX - startX;
      const dy = t.clientY - startY;

      el.style.transform = `translate(${baseX + dx}px, ${baseY + dy}px)`;
    }, { passive: false });

    el.addEventListener('touchend', () => {
      // 필요시 스냅/충돌 체크 여기에
    });
  });

});
