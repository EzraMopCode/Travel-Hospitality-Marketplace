/*
  about-us.js
  Owner: natnaelnuri28
  Feature: About page counter / accordion

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Contact success message + about-us counter/accordion
   2. Test favorites, dashboard and contact, fix bugs
*/
(function () {
  "use strict";
  // Simple DOM only: animated counters or FAQ accordion.
  // Add the ids you need in Pages/about-us.html.
  document.querySelectorAll(".value-card").forEach(function (card) {
    var title = card.querySelector("h2");
    var text = card.querySelector("p");
    text.hidden = true;
    title.style.cursor = "pointer";
    title.textContent += " +";

    title.addEventListener("click", function () {
      text.hidden = !text.hidden;
      title.textContent = title.textContent.slice(0, -1) + (text.hidden ? "+" : "-");
    });
  });
})();
