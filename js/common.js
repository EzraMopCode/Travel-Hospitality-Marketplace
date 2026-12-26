/*
  common.js
  Owner: EzraMopCode (leader)
  Feature: shared small UI for all pages - active nav link,
  back-to-top button, toast message (window.showToast).
  Loaded FIRST on every page.
*/
(function () {
  "use strict";

  // 1) Highlight the current page link in the navbar
  var page = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("nav a, .navbar a, header a").forEach(function (link) {
    var href = (link.getAttribute("href") || "").split("/").pop();
    if (href && href === page) link.classList.add("active");
  });

  // 2) Toast message other files can use: showToast("Booking saved")
  window.showToast = function (message) {
    var toast = document.createElement("div");
    toast.textContent = message;
    toast.style.cssText =
      "position:fixed;bottom:24px;left:50%;transform:translateX(-50%);" +
      "background:#14532d;color:#fff;padding:12px 20px;border-radius:8px;" +
      "z-index:9999;font-family:sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.25)";
    document.body.appendChild(toast);
    setTimeout(function () { toast.remove(); }, 3000);
  };

  // 3) Back-to-top button
  var btn = document.createElement("button");
  btn.textContent = "↑ Top";
  btn.setAttribute("aria-label", "Back to top");
  btn.style.cssText =
    "position:fixed;bottom:24px;right:24px;display:none;z-index:9998;" +
    "padding:10px 14px;border:none;border-radius:8px;cursor:pointer;" +
    "background:#14532d;color:#fff;font-family:sans-serif";
  document.body.appendChild(btn);
  window.addEventListener("scroll", function () {
    btn.style.display = window.scrollY > 400 ? "block" : "none";
  });
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();
