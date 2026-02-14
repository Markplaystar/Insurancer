(function () {
  'use strict';

  // 커피챗 버튼: 추후 구글 폼 URL로 교체
  const COFFEE_CHAT_URL = 'https://forms.gle/m96LEEukzLxw56nEA';

  const coffeeChatBtn = document.getElementById('coffeeChatBtn');

  if (coffeeChatBtn) {
    coffeeChatBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (COFFEE_CHAT_URL === '#' || !COFFEE_CHAT_URL) {
        alert('커피챗 신청 링크가 곧 연결됩니다.');
      } else {
        window.open(COFFEE_CHAT_URL, '_blank');
      }
    });
  }

  // 토픽 카드 스크롤 시 부드럽게 표시
  const topics = document.querySelectorAll('.topic');
  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -20px 0px' }
  );

  topics.forEach(function (topic) {
    observer.observe(topic);
  });
})();
