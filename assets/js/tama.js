/* Progressive enhancement: flip between screens with the left/right arrow keys.
   Everything works without this - the buttons are plain links. */
(function () {
  "use strict";

  var buttons = Array.prototype.slice.call(document.querySelectorAll(".buttons .btn"));
  var brand = document.querySelector(".brand");
  if (!buttons.length || !brand) return;

  // Home first, then the five sections in button order.
  var stops = [brand].concat(buttons);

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

    var step = event.key === "ArrowRight" ? 1 : -1;
    var next = stops[(currentIndex() + step + stops.length) % stops.length];
    window.location.href = next.href;
  });
})();
