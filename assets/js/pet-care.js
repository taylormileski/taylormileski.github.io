(function () {
  "use strict";

  var game = document.querySelector(".pet-care");
  var panel = game.querySelector(".pet-care__panel");
  var message = game.querySelector(".pet-care__message");
  var prop = game.querySelector(".pet-care__prop use");
  var meters = panel.querySelectorAll("[data-stat]");
  var key = "taylorgotchi-care-v1";
  var hour = 60 * 60 * 1000;
  var max = 4;
  var reactionTimer;
  var storage;
  var now = Date.now();
  // Each timestamp is when that meter will be empty, including time away.
  var pet = { fullness: now + hour, happiness: now + 2 * hour };

  try {
    storage = window.localStorage;
    var saved = JSON.parse(storage.getItem(key));
    if (saved && Number.isFinite(saved.fullness) && Number.isFinite(saved.happiness)) {
      pet.fullness = Math.min(saved.fullness, now + max * hour);
      pet.happiness = Math.min(saved.happiness, now + max * hour);
    }
  } catch (error) {
    console.warn("Could not load saved pet care.", error);
  }

  function save() {
    if (!storage) return;
    try {
      storage.setItem(key, JSON.stringify(pet));
    } catch (error) {
      console.warn("Pet care will last for this visit only.", error);
      storage = null;
    }
  }

  function hearts(stat, time) {
    return Math.max(0, Math.min(max, Math.ceil((pet[stat] - time) / hour)));
  }

  function add(stat, count, time) {
    pet[stat] = Math.min(time + max * hour, Math.max(time, pet[stat]) + count * hour);
  }

  function render(time, reply) {
    var changed = false;
    meters.forEach(function (meter) {
      var value = hearts(meter.dataset.stat, time);
      if (meter.getAttribute("aria-valuenow") !== String(value)) changed = true;
      meter.setAttribute("aria-valuenow", value);
      meter.querySelectorAll("svg").forEach(function (heart, index) {
        heart.classList.toggle("filled", index < value);
      });
    });
    if (reply || changed) {
      message.textContent = reply || (hearts("fullness", time) < 2 ? "My tummy is rumbling!" :
        hearts("happiness", time) < 2 ? "Can we play with yarn?" : "Happy to see you!");
    }
  }

  panel.querySelectorAll("[data-care]").forEach(function (button) {
    button.addEventListener("click", function () {
      var time = Date.now();
      var action = button.dataset.care;
      var reply;
      if (action !== "play" && hearts("fullness", time) === max) {
        render(time, "I'm full! Let's play instead.");
        return;
      }
      if (action === "meal") {
        add("fullness", 2, time);
        reply = "Munch, munch. Thanks!";
      } else if (action === "treat") {
        add("fullness", 1, time);
        add("happiness", 1, time);
        reply = "A cookie! My favorite.";
      } else {
        add("happiness", 1, time);
        reply = "Pounce! I caught the yarn!";
      }
      save();
      prop.setAttribute("href", "#i-" + action);
      game.dataset.reaction = action;
      clearTimeout(reactionTimer);
      reactionTimer = setTimeout(function () { delete game.dataset.reaction; }, 1200);
      render(time, reply);
    });
  });

  save();
  render(now);
  panel.hidden = false;
  window.setInterval(function () { render(Date.now()); }, 60000);
})();
