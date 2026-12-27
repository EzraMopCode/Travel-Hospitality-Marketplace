/* homepage.js - Siham. Featured hotels, search, newsletter, hero, counter. */
(function () {
  "use strict";
  var hotels = window.HOTELS || [];

  // Featured hotels: top 3 by rating, into the homepage hotel grid
  var grid = document.querySelector(".hotel-grid");
  if (grid && hotels.length) {
    var top = hotels.slice().sort(function (a, b) { return b.rating - a.rating; }).slice(0, 3);
    grid.innerHTML = top.map(function (h) {
      var img = h.image.replace("../", "");
      return '<article class="hotel-card"><a href="Pages/property-details.html?id=' + h.id + '">' +
        '<img src="' + img + '" alt="' + h.name + '" /></a><div class="hotel-body"><div class="hotel-top">' +
        '<div><h3><a href="Pages/property-details.html?id=' + h.id + '">' + h.name + "</a></h3>" +
        '<p class="loc"><i class="fa-solid fa-location-dot"></i> ' + h.city + "</p>" +
        '<p class="rate"><i class="fa-solid fa-star"></i> ' + h.rating.toFixed(1) +
        " <span>(" + h.reviews + " reviews)</span></p></div>" +
        '<a href="#" class="heart fav-btn" data-id="' + h.id + '"><i class="fa-regular fa-heart"></i></a></div>' +
        '<p class="price"><strong>ETB ' + h.price.toLocaleString("en-US") + "</strong> / night</p></div></article>";
    }).join("");
  }

  // Search: send chosen city to listing page
  var searchForm = document.querySelector(".search-bar");
  if (searchForm) {
    searchForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var city = searchForm.querySelector("select").value;
      window.location.href = "Pages/hotel-listing.html?city=" + encodeURIComponent(city);
    });
  }

  // Destination cards go to listing filtered by that city
  document.querySelectorAll(".dest-card").forEach(function (card) {
    card.addEventListener("click", function (event) {
      event.preventDefault();
      var city = card.textContent.trim();
      window.location.href = "Pages/hotel-listing.html?city=" + encodeURIComponent(city);
    });
  });

  // Newsletter validation
  var newsForm = document.querySelector(".newsletter-form");
  if (newsForm) {
    newsForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = newsForm.querySelector('input[type="email"]').value.trim();
      if (!email || email.indexOf("@") === -1) {
        if (window.showToast) window.showToast("Please enter a correct email");
        return;
      }
      if (window.showToast) window.showToast("Subscribed! Welcome to StayScape");
      newsForm.reset();
    });
  }

  // Rotating hero text
  var heroSub = document.querySelector(".hero-sub");
  if (heroSub) {
    var lines = [
      "Find the perfect hotel, explore amazing destinations, and enjoy Ethiopian hospitality.",
      "From Lalibela churches to Lake Hawassa - your trip starts here.",
      "Book trusted hotels across Ethiopia in minutes."
    ];
    var i = 0;
    setInterval(function () { i = (i + 1) % lines.length; heroSub.textContent = lines[i]; }, 4000);
  }
})();
(function () {
  "use strict";
  var searchForm = document.querySelector(".search-bar");
  // TODO: featured cards container - add id="featured-hotels" in index.html if missing.
})();
