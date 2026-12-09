(function () {
  'use strict';

  var bar = document.getElementById('progress-bar');
  var article = document.getElementById('article');
  var tocList = document.getElementById('toc-list');
  var readingTime = document.getElementById('reading-time');

  // Estimated reading time from word count (about 220 words per minute).
  if (article && readingTime) {
    var words = (article.innerText || '').trim().split(/\s+/).length;
    var minutes = Math.max(1, Math.round(words / 220));
    readingTime.textContent = 'Reading time: about ' + minutes + ' min';
  }

  // Reading progress indicator.
  if (bar && article) {
    var ticking = false;
    var update = function () {
      var rect = article.getBoundingClientRect();
      var total = article.offsetHeight - window.innerHeight;
      var scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      var pct = total > 0 ? (scrolled / total) * 100 : 0;
      bar.style.width = pct.toFixed(2) + '%';
      ticking = false;
    };
    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }
})();
