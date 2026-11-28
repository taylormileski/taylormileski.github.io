/* Progressive enhancement: left/right arrow-key navigation and retro button
   sound effects. Everything works without this - the buttons are plain links. */
(function () {
  "use strict";

  var stops = document.querySelectorAll(".buttons .btn");
  if (!stops.length) return;

  /* ---------- Sound effects (synthesised with Web Audio, no audio files) ---------- */

  var AudioCtx = window.AudioContext || window.webkitAudioContext;
  var STORAGE_KEY = "tama-sound";
  var VOLUME = 0.07;
  var NAV_DELAY = 150; // let the chirp be heard before the page unloads
  // Pentatonic-ish steps above C5, so each button has its own pitch.
  var SCALE = [0, 2, 4, 7, 9, 12, 14, 16];

  var audio = null;
  var muted = readMuted();
  var leaving = false;

  function readMuted() {
    try {
      return window.localStorage.getItem(STORAGE_KEY) === "off";
    } catch (e) {
      return false;
    }
  }

  function saveMuted() {
    try {
      window.localStorage.setItem(STORAGE_KEY, muted ? "off" : "on");
    } catch (e) {
      /* private mode: the choice just lasts for this page */
    }
  }

  function getAudio() {
    if (!AudioCtx) return null;
    if (!audio) {
      try {
        audio = new AudioCtx();
      } catch (e) {
        return null;
      }
    }
    if (audio.state === "suspended") audio.resume();
    return audio;
  }

  function tone(ctx, freq, start, length) {
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(VOLUME, start + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + length + 0.02);
  }

  // Two quick square-wave blips (a rising fifth) at a pitch chosen by button.
  function chirp(index) {
    if (muted) return false;
    var ctx = getAudio();
    if (!ctx) return false;
    var base = 523.25 * Math.pow(2, SCALE[index % SCALE.length] / 12);
    var t = ctx.currentTime + 0.005;
    tone(ctx, base, t, 0.05);
    tone(ctx, base * 1.5, t + 0.055, 0.08);
    return true;
  }

  // Rising three-note arpeggio, played when sound is switched back on.
  function jingle() {
    var ctx = getAudio();
    if (!ctx) return;
    var t = ctx.currentTime + 0.005;
    [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, i) {
      tone(ctx, freq, t + i * 0.06, 0.07);
    });
  }

  function isPlainClick(event, link) {
    return (
      !event.defaultPrevented &&
      event.button === 0 &&
      !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey &&
      (!link.target || link.target === "_self")
    );
  }

  function goAfterChirp(href) {
    leaving = true;
    window.setTimeout(function () {
      window.location.href = href;
    }, NAV_DELAY);
  }

  function bindPress(link, index) {
    link.addEventListener("click", function (event) {
      if (leaving) {
        event.preventDefault();
        return;
      }
      if (!chirp(index)) return;
      // Open-in-new-tab clicks keep their default behaviour; only the chirp plays.
      if (!isPlainClick(event, link)) return;
      event.preventDefault();
      goAfterChirp(link.href);
    });
  }

  Array.prototype.forEach.call(stops, bindPress);
  var brand = document.querySelector(".brand");
  if (brand) bindPress(brand, 0);

  document.querySelectorAll(".pet-care [data-care]").forEach(function (button, index) {
    button.addEventListener("click", function () { chirp(index); });
  });

  // Back/forward cache can restore a page that was mid-navigation.
  window.addEventListener("pageshow", function () {
    leaving = false;
  });

  function buildSoundToggle() {
    var row = document.querySelector(".lcd__icons");
    if (!row || !AudioCtx) return;

    var button = document.createElement("button");
    button.type = "button";
    button.className = "lcd__sound";
    button.setAttribute("aria-label", "Sound effects");
    button.innerHTML =
      '<svg class="lcd__icon lcd__icon--on" aria-hidden="true" focusable="false"><use href="#i-sound"/></svg>' +
      '<svg class="lcd__icon lcd__icon--off" aria-hidden="true" focusable="false"><use href="#i-mute"/></svg>';

    function sync() {
      button.setAttribute("aria-pressed", muted ? "false" : "true");
    }

    button.addEventListener("click", function () {
      muted = !muted;
      saveMuted();
      sync();
      if (!muted) jingle();
    });

    sync();
    row.appendChild(button);
  }

  buildSoundToggle();

  /* ---------- Arrow-key navigation ---------- */

  function currentIndex() {
    for (var i = 0; i < stops.length; i++) {
      if (stops[i].getAttribute("aria-current") === "page") return i;
    }
    // Diary posts and other pages with no matching button: treat as home.
    return 0;
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  }

  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    if (isTypingTarget(event.target)) return;

    if (leaving) return;
    var step = event.key === "ArrowRight" ? 1 : -1;
    var nextIndex = (currentIndex() + step + stops.length) % stops.length;
    var next = stops[nextIndex];
    if (chirp(nextIndex)) {
      goAfterChirp(next.href);
    } else {
      window.location.href = next.href;
    }
  });
})();
