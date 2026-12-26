/*
  hotel-listing.js
  Owner: swftblanket
  Feature: Hotel listing search, filter, sort, view toggle

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Render hotel cards on listing page from HOTELS
   2. Search by city/name from search form + URL query
   3. Filter by price range and guests
   4. Sort by price (low-high, high-low) and rating
   5. Grid/list view toggle + result count
   6. No-result message + test listing, fix bugs
*/
(function () {
  "use strict";
  var grid = document.getElementById("hotel-grid");
  if (!grid) return;
  var hotels = window.HOTELS || [];

  // ---------- TODO 1: render hotel cards ----------

  function safe(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildCard(hotel) {
    return (
      '<article class="hotel-card">' +
        '<div class="hotel-thumb">' +
          '<img src="' + safe(hotel.image) + '" alt="' + safe(hotel.name) + '" />' +
          '<span class="rating-badge"><i class="fa-solid fa-star"></i> ' +
            safe(hotel.rating) + " (" + safe(hotel.reviews) + " reviews)</span>" +
        "</div>" +
        '<div class="hotel-info">' +
          '<div class="hotel-top-row">' +
            "<h3>" + safe(hotel.name) + "</h3>" +
            '<a href="traveler-dashboard.html" class="fav-btn" aria-label="Save ' + safe(hotel.name) + '">' +
              '<i class="fa-regular fa-heart"></i></a>' +
          "</div>" +
          '<p class="hotel-location"><i class="fa-solid fa-location-dot"></i> ' + safe(hotel.city) + "</p>" +
          '<div class="hotel-amenities"><i class="fa-solid fa-wifi"></i><i class="fa-solid fa-car"></i>' +
            '<i class="fa-solid fa-utensils"></i><i class="fa-solid fa-person-swimming"></i></div>' +
          '<div class="hotel-bottom-row">' +
            '<p class="hotel-price"><strong>ETB ' + Number(hotel.price).toLocaleString("en-US") +
              "</strong> / night</p>" +
            // ?id= lets the property details page know which hotel was clicked
            '<a href="property-details.html?id=' + safe(hotel.id) + '" class="btn btn-primary btn-sm">View Details →</a>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  // Draws a list of hotels inside the grid (replaces whatever was there before)
  function renderCards(list) {
    grid.innerHTML = list.map(buildCard).join("");
  }

  // Only replace the cards already in the page if the hotel list has data.
  // This way the page never goes blank while data.js is still empty.
  if (hotels.length > 0) {
    renderCards(hotels);
  }
})();
