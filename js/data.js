/*
  data.js
  Owner: sihamsamu40-debug
  Feature: the hotel list every page uses. Loaded SECOND,
  before the page file. Other members read window.HOTELS.

  Hotel fields (do not rename - other files depend on them):
  id, name, city, price (ETB per night), rating, reviews,
  guests, image, description

  TODO steps (one commit each):
   1. HOTELS structure + first 3 hotels
   2. Add remaining hotels (8-9 total)
*/
(function () {
  "use strict";

  var HOTELS = [
    // TODO step 1: add first 3 hotels here, example shape:
    // { id: 1, name: "Sheraton Addis", city: "Addis Ababa", price: 8500,
    //   rating: 4.8, reviews: 320, guests: 2,
    //   image: "../images/Addis-Sheraton-Fountain.jpg",
    //   description: "Luxury hotel in the center of Addis Ababa." },
  ];

  window.HOTELS = HOTELS;
})();
