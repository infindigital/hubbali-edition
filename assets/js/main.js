(function () {
  "use strict";

  document.documentElement.classList.add("js");

  // Saturday, 19 December 2026, 10:30 IST
  var START = new Date("2026-12-19T10:30:00+05:30").getTime();

  // ---- Background music: starts with the tap that opens the card ----
  var music = document.getElementById("music");
  var musicBtn = document.getElementById("music-btn");
  var VOLUME = 0.4;
  var fadeTimer;
  var syncMusicBtn = function () {
    if (!music || !musicBtn) return;
    var on = !music.paused;
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    musicBtn.setAttribute("aria-label", document.documentElement.lang === "en" ? (on ? "Mute music" : "Play music") : (on ? "ಸಂಗೀತ ನಿಲ್ಲಿಸಿ / Mute music" : "ಸಂಗೀತ ಆರಂಭಿಸಿ / Play music"));
  };
  var playMusic = function () {
    if (!music) return;
    clearInterval(fadeTimer);
    music.volume = 0;
    var p = music.play();
    if (p && p.catch) p.catch(function () {});
    fadeTimer = setInterval(function () {
      music.volume = Math.min(VOLUME, music.volume + 0.02);
      if (music.volume >= VOLUME) clearInterval(fadeTimer);
    }, 80);
  };
  if (music && musicBtn) {
    musicBtn.hidden = false;
    music.addEventListener("play", syncMusicBtn);
    music.addEventListener("pause", syncMusicBtn);
    musicBtn.addEventListener("click", function () {
      if (music.paused) playMusic(); else { clearInterval(fadeTimer); music.pause(); }
    });
    // don't keep playing in a background tab
    var wasPlaying = false;
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { wasPlaying = !music.paused; music.pause(); }
      else if (wasPlaying) playMusic();
    });
  }

  // ---- Opening: stays closed until tapped (or Enter / Space) ----
  var intro = document.getElementById("intro");
  if (intro) {
    var open = function () {
      if (document.documentElement.classList.contains("opened")) return;
      document.documentElement.classList.add("opened");
      playMusic();
      setTimeout(function () { intro.remove(); }, 1800);
    };
    intro.addEventListener("click", open);
    intro.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
    });
  } else {
    document.documentElement.classList.add("opened");
  }

  // ---- Scroll-down arrow: shown only near the top ----
  var cue = document.getElementById("scroll-cue");
  if (cue) {
    var onScroll = function () {
      cue.classList.toggle("is-hidden", window.scrollY > 120);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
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
    var text = document.documentElement.lang === "en"
      ? "Official Launch of VARTHA BHARATI Uttara Karnataka Edition\n" +
        "Saturday, December 19, 2026 at 10:30 am\n" +
        "Sawai Gandharwa Kala Mandir, Deshpande Nagar, Hubballi"
      : "ವಾರ್ತಾಭಾರತಿ — ಉತ್ತರ ಕರ್ನಾಟಕ ಆವೃತ್ತಿ ಲೋಕಾರ್ಪಣೆ\n" +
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
