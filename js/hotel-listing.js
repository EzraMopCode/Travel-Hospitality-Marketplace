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
})();
