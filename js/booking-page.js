/*
  booking-page.js
  Owner: nahom03
  Feature: Booking dates, total price, save booking

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Booking: read hotel id from URL (?id=) and show hotel name/price
   2. Booking date validation (check-out after check-in, not past dates)
   3. Booking total calculation (nights x price, guests)
   4. Save booking to localStorage key travelBookings
   5. Booking success message with reference number (TH-...)
   6. Test login + booking, fix bugs
*/
(function () {
  "use strict";
   function calculateBooking(
    pricePerNight,
    checkin,
    checkout,
    guests
  ) {

    var start = new Date(checkin);

    var end = new Date(checkout);

    var nights = Math.round(
      (end - start) / 86400000
    );