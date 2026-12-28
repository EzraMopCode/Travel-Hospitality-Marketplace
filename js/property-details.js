/*
  property-details.js
  Owner: AG1640
  Feature: Property details by ?id=, gallery, reviews
*/
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var id = params.get("id");
  var hotels = Array.isArray(window.HOTELS) ? window.HOTELS : [];
  var hotel = hotels.find(function (h) {
    return String(h.id) === String(id);
  });

  function setText(selectors, value) {
    if (value === undefined || value === null || value === "") return;
    var el = document.querySelector(selectors);
    if (el) el.textContent = String(value);
  }

  function showToastSafe(message) {
    if (typeof window.showToast === "function") {
      window.showToast(message);
    }
  }
  