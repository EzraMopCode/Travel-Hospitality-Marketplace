/*
  traveler-dashboard.js
  Owner: natnaelnuri28
  Feature: Dashboard favorites + bookings lists

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Dashboard: render favorite hotels from data.js
   2. Dashboard: remove favorite button updates list
   3. Dashboard: render my bookings from travelBookings
   4. Dashboard: cancel booking button updates list
   5. Empty-state messages (no favorites / no bookings yet)
*/
(function () {
  "use strict";
  // Add id="favorite-list" and id="booking-list" containers
  // in Pages/traveler-dashboard.html if they are missing.
    var list = document.getElementById("favorite-list");

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)) || []; }
    catch (e) { return []; }
  }

  function showFavorites() {
    var ids = read("travelFavorites").map(String);
    var favorites = (window.HOTELS || []).filter(function (h) {
      return ids.indexOf(String(h.id)) !== -1;
    });
    list.innerHTML = favorites.map(function (h) {
      return '<div class="s-card"><div class="s-img"><img src="' + h.image + '" alt="' + h.name + '">' +
        '<button type="button" data-remove="' + h.id + '" aria-label="Remove favorite"><i class="fa-solid fa-heart"></i></button></div>' +
        '<h4>' + h.name + '</h4><p class="s-price">ETB ' + h.price + ' / night</p></div>';
    }).join("");
        if (favorites.length === 0) list.innerHTML = "<p>No favorites yet.</p>";
  }
  showFavorites();
    list.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-remove]");
    if (!btn) return;
    var ids = read("travelFavorites").filter(function (id) {
      return String(id) !== btn.dataset.remove;
    });
    localStorage.setItem("travelFavorites", JSON.stringify(ids));
    showFavorites();
  });
    var bookingList = document.getElementById("booking-list");

  function showBookings() {
    bookingList.style.display = "block";
    bookingList.innerHTML = read("travelBookings").map(function (b, i) {
      return '<div><h4>' + b.hotelName + '</h4><p>' + b.checkin + ' to ' + b.checkout + '</p>' +
        '<p>ETB ' + b.total + ' | Ref ' + (b.id || b.ref || '-') + '</p>' +
        '<button type="button" class="btn out" data-cancel="' + i + '">Cancel booking</button></div>';
    }).join("");
        if (read("travelBookings").length === 0) bookingList.innerHTML = "<p>No bookings yet.</p>";
  }
  showBookings();
    bookingList.addEventListener("click", function (event) {
    var btn = event.target.closest("[data-cancel]");
    if (!btn) return;
    var bookings = read("travelBookings");
    bookings.splice(Number(btn.dataset.cancel), 1);
    localStorage.setItem("travelBookings", JSON.stringify(bookings));
    showBookings();
  });
})();
