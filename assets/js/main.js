(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // Saturday, 19 December 2026, 10:30 IST
  var START = new Date("2026-12-19T10:30:00+05:30").getTime();

  // ---- Opening animation: tap / key to skip, then remove ----
  var intro = document.getElementById("intro");
  if (intro) {
    var skip = function () {
      intro.classList.add("is-skipped");
      document.documentElement.classList.add("intro-skipped");
      setTimeout(function () { intro.remove(); }, 800);
      document.removeEventListener("keydown", skip);
    };
    intro.addEventListener("click", skip);
    document.addEventListener("keydown", skip);
    setTimeout(function () {
      document.removeEventListener("keydown", skip);
      if (intro.parentNode) intro.remove();
    }, 3700);
  }

  // ---- Countdown ----
  var box = document.getElementById("countdown");
  var done = document.getElementById("countdown-done");
  if (box) {
    var cells = {
      d: box.querySelector("[data-d]"),
      h: box.querySelector("[data-h]"),
      m: box.querySelector("[data-m]"),
      s: box.querySelector("[data-s]"),
    };
    var pad = function (n) { return n < 10 ? "0" + n : "" + n; };
    var timer;
    var tick = function () {
      var left = START - Date.now();
      if (left <= 0) {
        box.hidden = true;
        if (done) done.hidden = false;
        clearInterval(timer);
        return;
      }
      var s = Math.floor(left / 1000);
      cells.d.textContent = Math.floor(s / 86400);
      cells.h.textContent = pad(Math.floor((s % 86400) / 3600));
      cells.m.textContent = pad(Math.floor((s % 3600) / 60));
      cells.s.textContent = pad(s % 60);
    };
    tick();
    timer = setInterval(tick, 1000);
  }

  // ---- Share ----
  var shareBtn = document.getElementById("share");
  if (shareBtn) {
    var text =
      "ವಾರ್ತಾಭಾರತಿ — ಉತ್ತರ ಕರ್ನಾಟಕ ಆವೃತ್ತಿ ಲೋಕಾರ್ಪಣೆ\n" +
      "ಶನಿವಾರ, 19 ಡಿಸೆಂಬರ್ 2026, ಬೆಳಗ್ಗೆ 10:30ಕ್ಕೆ\n" +
      "ಸ್ಥಳ: ಸವಾಯಿ ಗಂಧರ್ವ ಕಲಾ ಮಂದಿರ, ದೇಶಪಾಂಡೆ ನಗರ, ಹುಬ್ಬಳ್ಳಿ";
    var url = location.href.split("#")[0];
    shareBtn.href = "https://wa.me/?text=" + encodeURIComponent(text + "\n" + url);
    shareBtn.addEventListener("click", function (e) {
      if (!navigator.share) return; // fall back to the WhatsApp link
      e.preventDefault();
      navigator.share({ title: document.title, text: text, url: url }).catch(function () {});
    });
  }

  // ---- Reveal on scroll ----
  var items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("is-in"); });
    return;
  }
  var io = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  items.forEach(function (el) { io.observe(el); });
})();
