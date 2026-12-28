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

  // TODO 1: Load hotel by ?id= and populate core fields
  function renderHotelDetails(item) {
    var notFoundEl = document.querySelector("[data-not-found], #property-not-found, .not-found");
    var contentEl = document.querySelector("[data-property-content], #property-details, .property-details");

    if (!item) {
      if (notFoundEl) notFoundEl.hidden = false;
      if (contentEl && notFoundEl) contentEl.hidden = true;
      setText("[data-hotel-title], #hotel-title, .property-title", "Property not found");
      return;
    }

    if (notFoundEl) notFoundEl.hidden = true;
    if (contentEl) contentEl.hidden = false;

    var priceText = item.priceText
      ? item.priceText
      : item.pricePerNight !== undefined
        ? "$" + item.pricePerNight + " / night"
        : item.price !== undefined
          ? "$" + item.price + " / night"
          : "";

    var ratingText = item.rating !== undefined ? item.rating + " / 5" : "";

    setText("[data-hotel-title], #hotel-title, .property-title", item.name || item.title);
    setText("[data-hotel-city], #hotel-city, .property-city", item.city || item.location || item.region);
    setText("[data-hotel-price], #hotel-price, .property-price", priceText);
    setText("[data-hotel-rating], #hotel-rating, .property-rating", ratingText);
    setText("[data-hotel-description], #hotel-description, .property-description", item.description);
  }

  // TODO 2: Image gallery - clicking a thumbnail updates the main image
  function initGallery(item) {
    var mainImg = document.querySelector("[data-main-image], #main-image, .main-gallery-image");
    var thumbs = Array.prototype.slice.call(
      document.querySelectorAll("[data-thumb], .gallery-thumb, .thumbnail")
    );

    if (!mainImg) return;

    if (item && Array.isArray(item.images) && item.images.length > 0 && !mainImg.getAttribute("src")) {
      mainImg.src = item.images[0];
    }

    if (item && (item.name || item.title)) {
      mainImg.alt = item.name || item.title;
    }

    thumbs.forEach(function (thumb, index) {
      thumb.addEventListener("click", function () {
        var nextSrc =
          thumb.getAttribute("data-src") ||
          thumb.getAttribute("src") ||
          (item && Array.isArray(item.images) ? item.images[index] : "");

        if (!nextSrc) return;

        mainImg.src = nextSrc;
        mainImg.alt = thumb.getAttribute("alt") || (item && (item.name || item.title)) || "Property image";

        thumbs.forEach(function (t) {
          t.classList.remove("active", "is-active");
          t.setAttribute("aria-pressed", "false");
        });
        thumb.classList.add("active");
        thumb.setAttribute("aria-pressed", "true");
      });
    });
  }

  // TODO 3: Add-review form with validation and DOM rendering
  function createReviewCard(review) {
    var card = document.createElement("article");
    card.className = "review-item";

    var header = document.createElement("div");
    header.className = "review-header";

    var authorEl = document.createElement("strong");
    authorEl.textContent = review.author;

    var ratingEl = document.createElement("span");
    ratingEl.className = "review-rating";
    ratingEl.textContent = "Rating: " + review.rating + "/5";

    var commentEl = document.createElement("p");
    commentEl.textContent = review.comment;

    header.appendChild(authorEl);
    header.appendChild(ratingEl);
    card.appendChild(header);
    card.appendChild(commentEl);

    return card;
  }

  function initReviewForm() {
    var form = document.querySelector("[data-review-form], #review-form, .review-form");
    var list = document.querySelector("[data-reviews-list], #reviews-list, .reviews-list");
    var errorEl = document.querySelector("[data-review-error], #review-error, .review-error");

    if (!form || !list) return;

    function setError(msg) {
      if (errorEl) {
        errorEl.textContent = msg || "";
        errorEl.hidden = !msg;
      }
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameInput = form.querySelector('[name="author"], [name="name"], #review-name');
      var ratingInput = form.querySelector('[name="rating"], #review-rating');
      var commentInput = form.querySelector('[name="comment"], [name="review"], #review-comment');

      var author = nameInput ? nameInput.value.trim() : "";
      var rating = ratingInput ? Number(ratingInput.value) : NaN;
      var comment = commentInput ? commentInput.value.trim() : "";

      if (author.length < 2) {
        setError("Please enter your name (at least 2 characters).");
        if (nameInput) nameInput.focus();
        return;
      }

      if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
        setError("Please select a rating between 1 and 5.");
        if (ratingInput) ratingInput.focus();
        return;
      }

      if (comment.length < 5) {
        setError("Please write a short review (at least 5 characters).");
        if (commentInput) commentInput.focus();
        return;
      }

      setError("");
      list.prepend(createReviewCard({ author: author, rating: rating, comment: comment }));
      form.reset();
      showToastSafe("Review added.");
    });
  }

  // TODO 4: Share / copy-link button with clipboard fallback
  function initShareButton() {
    var btn = document.querySelector("[data-share-link], #share-link-btn, .share-link-btn");
    if (!btn) return;

    var originalText = btn.textContent;

    function onCopied() {
      btn.textContent = "Link copied!";
      showToastSafe("Property link copied to clipboard.");
      window.setTimeout(function () {
        btn.textContent = originalText;
      }, 2000);
    }

    btn.addEventListener("click", function () {
      var url = window.location.href;

      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(url).then(onCopied).catch(function () {
          fallbackCopy(url, onCopied);
        });
      } else {
        fallbackCopy(url, onCopied);
      }
    });
  }

  function fallbackCopy(text, callback) {
    var textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      callback();
    } finally {
      document.body.removeChild(textarea);
    }
  }

  function init() {
    renderHotelDetails(hotel);
    initGallery(hotel);
    initReviewForm();
    initShareButton();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

// AG1640 property details complete