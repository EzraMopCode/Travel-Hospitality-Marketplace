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
    var price = Number(pricePerNight);


    // Validate dates

    if (
      !checkin ||
      !checkout ||
      isNaN(start.getTime()) ||
      isNaN(end.getTime()) ||
      nights <= 0
    ) {

      return {
        error: "Check-out must be after check-in."
      };

    }


    // Validate hotel price

    if (
      !Number.isFinite(price) ||
      price < 0
    ) {

      return {
        error: "The selected hotel's price is invalid."
      };

    return {

      nights: nights,

      total: nights * price,

      guests: Number(guests) || 1

    };
      function saveBooking(booking) {

    var all;

    try {

      all = JSON.parse(
        localStorage.getItem("travelBookings") || "[]"
      );

      if (!Array.isArray(all)) {
        all = [];
      }

    } catch (error) {

      all = [];

    }
    // Generate unique booking reference

    booking.id =
      "TH-" +
      Date.now().toString(36).toUpperCase() +
      "-" +
      Math.random().toString(36).slice(2, 6).toUpperCase();


    // Set booking status

    booking.status = "confirmed";


    // Add booking to existing bookings

    all.push(booking);
     localStorage.setItem(
      "travelBookings",
      JSON.stringify(all)
    );


    return booking;

  }

  window.calculateBooking = calculateBooking;

  window.saveBooking = saveBooking;
 var form = document.getElementById("booking-form");

  if (!form) {
    return;
  }

  var hotelId = new URLSearchParams(
    window.location.search
  ).get("id");


  // Get hotel information

  var hotels = Array.isArray(window.HOTELS)
    ? window.HOTELS
    : [];
var hotel = hotels.find(function (item) {

    return String(item.id) === String(hotelId);
  if (!hotel && hotels.length > 0) {

    hotel = hotels[0];

  }
 form.addEventListener("submit", function (event) {

    event.preventDefault();


    // Get booking form inputs

    var checkinInput =
      document.getElementById("checkin");

    var checkoutInput =
      document.getElementById("checkout");

    var guestsInput =
      document.getElementById("guests");

    var message =
      document.getElementById("booking-message");
  if (
      !message ||
      !checkinInput ||
      !checkoutInput ||
      !guestsInput
    ) {

      return;

    }


    // Check selected hotel

    if (!hotel) {

      message.textContent =
        "No hotel was found. Please select a hotel and try again.";

      return;

    }
var result = calculateBooking(

      hotel.price,

      checkinInput.value,

      checkoutInput.value,

      guestsInput.value

    );
     if (result.error) {

      message.textContent = result.error;

      return;

    }

    var saved = saveBooking({

      hotelId: hotel.id,

      hotelName: hotel.name,

      checkin: checkinInput.value,

      checkout: checkoutInput.value,

      guests: result.guests,

      nights: result.nights,

      total: result.total

    });

    message.textContent =

      "Booking confirmed! " +

      result.nights +

      " nights, total ETB " +

      result.total.toLocaleString("en-US") +

      ". Reference: " +

      saved.id;

  });

})();


