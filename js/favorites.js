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

  function getFavorites() {
    try { return JSON.parse(localStorage.getItem(KEY)) || []; }
    catch (e) { return []; }
  }

  // Find which hotel this heart belongs to, using the button's label
  function getId(btn) {
    var label = btn.getAttribute("aria-label");
    var hotel = (window.HOTELS || []).find(function (h) { return "Save " + h.name === label; });
    return hotel ? String(hotel.id) : "";
  }

  document.addEventListener("click", function (event) {
    var btn = event.target.closest(".fav-btn");
    if (!btn) return;
    event.preventDefault();
    var id = getId(btn);
    if (!id) return;
    var favorites = getFavorites();
    var index = favorites.indexOf(id);
    if (index === -1) favorites.push(id);
    else favorites.splice(index, 1);
    localStorage.setItem(KEY, JSON.stringify(favorites));
    paint(btn, index === -1);
  });
    function loadHearts() {
    var favorites = getFavorites();
    document.querySelectorAll(".fav-btn").forEach(function (btn) {
      paint(btn, favorites.indexOf(getId(btn)) !== -1);
    });
  }
  loadHearts();

  // Search and sort redraw the cards, so paint the hearts again
  var grid = document.getElementById("hotel-grid");
  if (grid) new MutationObserver(loadHearts).observe(grid, { childList: true });
  
})();