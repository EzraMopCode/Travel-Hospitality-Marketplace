/*
  property-details.js
  Owner: AG1640
  Feature: Property details by ?id=, gallery, reviews

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Load correct hotel by ?id= from HOTELS, fill title/city/price/rating/description
   2. Image gallery: click thumbnail changes main image
   3. Add-review form: validation + show new review on page
   4. Share/copy-link button + test details page, fix bugs
*/
(function () {
  "use strict";
  var id = new URLSearchParams(window.location.search).get("id");
  var hotel = (window.HOTELS || []).find(function (h) { return String(h.id) === String(id); });
})();
