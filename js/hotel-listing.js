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

  // Makes text safe to put inside HTML (stops names with < or " from breaking the page)
  function safe(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Builds the HTML for ONE hotel card. It copies the same structure as the
  // cards already in the page, so the CSS styles it the same way.
  function buildCard(hotel) {
    return (
      '<article class="hotel-card">' +
        '<div class="hotel-thumb">' +
          '<img src="' + safe(hotel.image) + '" alt="' + safe(hotel.name) + '" />' +
          '<span class="rating-badge"><i class="fa-solid fa-star"></i> ' +
            Number(hotel.rating).toFixed(1) + " (" + safe(hotel.reviews) + " reviews)</span>" +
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

  // If a hotel photo cannot be loaded, show the StayScape logo instead
  // of a broken-image icon.
  var FALLBACK_IMAGE = "../images/StayScape Ethiopia Travel Logo.png";

  function useFallbackImage(event) {
    var img = event.target;
    img.removeEventListener("error", useFallbackImage); // avoid an endless loop
    img.src = FALLBACK_IMAGE;
  }

  // Draws a list of hotels inside the grid (replaces whatever was there before)
  function renderCards(list) {
    grid.innerHTML = list.map(buildCard).join("");

    var images = grid.querySelectorAll("img");
    for (var i = 0; i < images.length; i++) {
      images[i].addEventListener("error", useFallbackImage);
    }
  }

  // ---------- TODO 2: search by city or name ----------

  // The word we are searching for. "" means: show every hotel.
  var searchText = "";

  // The city drop-down in the search form (may be missing, so we check later)
  var citySelect = document.getElementById("dest-select");

  // ---------- TODO 3: filter by price and guests ----------

  // Cheapest and most expensive price we accept. These start wide open.
  var minPrice = 0;
  var maxPrice = Infinity;

  // How many guests need a room. 0 means: do not filter by guests.
  var guestsNeeded = 0;

  // The guests drop-down in the search form
  var guestsSelect = document.getElementById("guests-select");

  // The price drop-down we create below (null until then)
  var priceSelect = null;

  // ---------- TODO 4: sort ----------

  // The "Sort by" drop-down that is already in the page
  var sortSelect = document.getElementById("sort-select");

  // Reads the search word from the page address, for example:
  // hotel-listing.html?q=Lalibela  or  hotel-listing.html?city=Lalibela
  function readUrlSearch() {
    var params = new URLSearchParams(window.location.search);
    return params.get("q") || params.get("city") || params.get("destination") || "";
  }

  // Answers yes/no: does this hotel match the search word?
  // We compare in lowercase so "lalibela" and "Lalibela" are the same.
  function matchesSearch(hotel) {
    if (searchText === "") return true;
    var text = searchText.toLowerCase();
    return (
      String(hotel.name).toLowerCase().indexOf(text) !== -1 ||
      String(hotel.city).toLowerCase().indexOf(text) !== -1
    );
  }

  // Yes/no: is the hotel price inside the chosen range?
  function matchesPrice(hotel) {
    var price = Number(hotel.price);
    return price >= minPrice && price <= maxPrice;
  }

  // Yes/no: can the hotel take enough guests?
  // (hotel.guests is the number of guests the hotel can take)
  function matchesGuests(hotel) {
    if (guestsNeeded === 0) return true;
    return Number(hotel.guests) >= guestsNeeded;
  }

  // Turns the drop-down text into a number of people.
  // "2 Adults" -> 2,  "2 Adults, 1 Child" -> 3,  "4 Guests" -> 4
  function countGuests(text) {
    var numbers = String(text).match(/\d+/g) || [];
    var total = 0;
    for (var i = 0; i < numbers.length; i++) {
      total = total + Number(numbers[i]);
    }
    return total;
  }

  // ---------- TODO 5: grid / list view and result count ----------

  // The "Showing 9 hotels" line. It is created below (null until then).
  var countText = null;

  // Creates the result count line under "Discover premium stays across Ethiopia"
  function addResultCount() {
    var subtitle = document.querySelector(".subtitle");
    if (!subtitle) return;
    countText = document.createElement("p");
    countText.className = "subtitle";
    // Tells screen readers to announce the new number when it changes
    countText.setAttribute("aria-live", "polite");
    subtitle.parentNode.appendChild(countText);
  }

  // Writes how many hotels are being shown.
  // All of them:  "Showing 9 hotels".   Only some:  "Showing 3 of 9 hotels".
  function updateResultCount(total) {
    if (!countText) return;
    var word = hotels.length === 1 ? "hotel" : "hotels";
    if (total === hotels.length) {
      countText.textContent = "Showing " + total + " " + word;
    } else {
      countText.textContent = "Showing " + total + " of " + hotels.length + " " + word;
    }
  }

  // Switches between grid view (several columns) and list view (one column).
  // We change the column setting directly here. An empty value "" gives the
  // original CSS back, so the normal phone/tablet/computer layout still works.
  function setView(mode) {
    var buttons = document.querySelectorAll(".view-btn");
    grid.style.gridTemplateColumns = mode === "list" ? "1fr" : "";

    // Only the chosen button looks "active" (dark green)
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.remove("active");
      buttons[i].setAttribute("aria-pressed", "false");
    }
    var chosen = mode === "list" ? buttons[1] : buttons[0];
    if (chosen) {
      chosen.classList.add("active");
      chosen.setAttribute("aria-pressed", "true");
    }

    // Remember the choice for next time. try/catch: some browsers block
    // storage, and the page must still work then.
    try {
      localStorage.setItem("hotelView", mode);
    } catch (error) {
      // do nothing
    }
  }

  // Puts a list of hotels in the order chosen in the "Sort by" drop-down.
  // We sort a COPY (slice) so the original HOTELS list is never changed.
  function sortHotels(list) {
    var mode = sortSelect ? sortSelect.value : "";
    var sorted = list.slice();

    sorted.sort(function (a, b) {
      if (mode === "Price: Low to High") {
        return Number(a.price) - Number(b.price);
      }
      if (mode === "Price: High to Low") {
        return Number(b.price) - Number(a.price);
      }
      if (mode === "Highest Rated") {
        // best rating first; if equal, the one with more reviews first
        if (Number(b.rating) !== Number(a.rating)) {
          return Number(b.rating) - Number(a.rating);
        }
        return Number(b.reviews) - Number(a.reviews);
      }
      // "Most Popular": the hotel with the most reviews comes first
      return Number(b.reviews) - Number(a.reviews);
    });

    return sorted;
  }

  // ---------- TODO 6: message when nothing matches ----------

  // Clears the search, price and guests filters and shows every hotel again
  function resetFilters() {
    searchText = "";
    minPrice = 0;
    maxPrice = Infinity;
    guestsNeeded = 0;
    if (citySelect) citySelect.value = "All Ethiopia";
    if (priceSelect) priceSelect.value = "0-999999";
    applyFilters();
  }

  // Shows a friendly message (instead of an empty page) when no hotel matches.
  // "grid-column: 1 / -1" makes the message stretch across all the columns.
  function showNoResults() {
    grid.innerHTML =
      '<div class="no-results" style="grid-column:1/-1;text-align:center;padding:40px 16px;">' +
        "<h3>No hotels found</h3>" +
        "<p>Try a different city, price range or number of guests.</p>" +
        '<button type="button" id="reset-filters" class="btn btn-primary btn-sm" style="margin-top:14px;">' +
          "Show all hotels</button>" +
      "</div>";

    var resetButton = document.getElementById("reset-filters");
    if (resetButton) {
      resetButton.addEventListener("click", resetFilters);
    }
  }

  // Keeps only the hotels that pass every filter, puts them in order, draws them.
  function applyFilters() {
    var result = hotels.filter(function (hotel) {
      return matchesSearch(hotel) && matchesPrice(hotel) && matchesGuests(hotel);
    });
    result = sortHotels(result);

    if (result.length === 0) {
      showNoResults();
    } else {
      renderCards(result);
    }
    updateResultCount(result.length);
  }

  // Adds a "Price" drop-down next to "Sort by". We build it here in JavaScript,
  // so the page HTML does not need to change.
  function addPriceFilter() {
    var controls = document.querySelector(".listing-controls");
    if (!controls) return;

    var box = document.createElement("div");
    box.className = "sort-box";
    box.innerHTML =
      '<label for="price-select">Price:</label>' +
      '<select id="price-select">' +
        '<option value="0-999999">Any price</option>' +
        '<option value="0-5000">Under ETB 5,000</option>' +
        '<option value="5000-7000">ETB 5,000 - 7,000</option>' +
        '<option value="7000-999999">Over ETB 7,000</option>' +
      "</select>";
    controls.insertBefore(box, controls.firstChild);
    priceSelect = box.querySelector("select");

    // When the visitor picks a range, save the two numbers and redraw
    box.querySelector("select").addEventListener("change", function (event) {
      var parts = event.target.value.split("-");
      minPrice = Number(parts[0]);
      maxPrice = Number(parts[1]);
      applyFilters();
    });
  }

  // Only run when data.js has hotels. Otherwise the page keeps its normal cards.
  if (hotels.length > 0) {
    // 1) Use the search word from the address, if there is one
    searchText = readUrlSearch();
    if (searchText.toLowerCase() === "all ethiopia") searchText = "";

    // 2) Show that city in the drop-down too
    if (citySelect && searchText !== "") {
      for (var i = 0; i < citySelect.options.length; i++) {
        if (citySelect.options[i].value.toLowerCase() === searchText.toLowerCase()) {
          citySelect.value = citySelect.options[i].value;
        }
      }
    }

    // 3) When the visitor presses "Search Hotels", filter without reloading the page
    var searchForm = document.querySelector(".search-bar");
    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        var chosen = citySelect ? citySelect.value : "";
        searchText = chosen === "All Ethiopia" ? "" : chosen;
        // Also use the number of guests picked in the form
        guestsNeeded = guestsSelect ? countGuests(guestsSelect.value) : 0;
        applyFilters();
        // On a phone the results are below the screen, so scroll down to them
        if (grid.scrollIntoView) {
          grid.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    // 4) Add the price drop-down
    addPriceFilter();

    // 5) Re-draw in the new order whenever "Sort by" changes
    if (sortSelect) {
      sortSelect.addEventListener("change", applyFilters);
    }

    // 6) Add the "Showing N hotels" line
    addResultCount();

    // 7) Make the grid / list buttons work (first button = grid, second = list)
    var viewButtons = document.querySelectorAll(".view-btn");
    if (viewButtons.length >= 2) {
      viewButtons[0].addEventListener("click", function () {
        setView("grid");
      });
      viewButtons[1].addEventListener("click", function () {
        setView("list");
      });
    }

    // 8) Start in the view the visitor used last time (grid if none)
    var savedView = "grid";
    try {
      if (localStorage.getItem("hotelView") === "list") savedView = "list";
    } catch (error) {
      // do nothing
    }
    setView(savedView);

    // 9) Draw the cards for the first time
    applyFilters();
  }

  // ---------- Extra: check-out must be after check-in ----------
  var checkinInput = document.getElementById("checkin-date");
  var checkoutInput = document.getElementById("checkout-date");

  function fixDates() {
    if (!checkinInput || !checkoutInput) return;
    if (checkinInput.value === "" || checkoutInput.value === "") return;

    // The calendar will not let the visitor pick a day before check-in
    checkoutInput.min = checkinInput.value;

    // Dates look like "2026-12-12", so comparing them as text works.
    if (checkoutInput.value <= checkinInput.value) {
      // Move check-out to the day after check-in
      var next = new Date(checkinInput.value);
      next.setUTCDate(next.getUTCDate() + 1);
      checkoutInput.value = next.toISOString().slice(0, 10);
      if (window.showToast) {
        window.showToast("Check-out must be after check-in. Date updated.");
      }
    }
  }

  if (checkinInput && checkoutInput) {
    checkinInput.addEventListener("change", fixDates);
    checkoutInput.addEventListener("change", fixDates);
    fixDates();
  }
})();
