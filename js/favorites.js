/*
  favorites.js
  Owner: natnaelnuri28
  Feature: Favorite heart button, save favorites

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Favorite heart click changes color/state
   2. Save/remove favorite hotel ids in localStorage travelFavorites
   3. Load saved favorites on page open (heart stays active)
*/
(function () {
  "use strict";
  var KEY = "travelFavorites";
  // Heart buttons: give each one class="fav-btn" and data-id="HOTEL_ID".
    function paint(btn, on) {
    btn.querySelector("i").className = on ? "fa-solid fa-heart" : "fa-regular fa-heart";
    btn.style.color = on ? "#dc2626" : "";
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".fav-btn");
    if (!btn) return;
    event.preventDefault();
    paint(btn, !btn.querySelector("i").classList.contains("fa-solid"));
  });
})();
