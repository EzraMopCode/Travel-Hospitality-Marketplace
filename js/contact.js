/*
  contact.js
  Owner: natnaelnuri28
  Feature: Contact form validation

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Contact form validation (name, email, message)
   2. Contact success message + about-us counter/accordion
*/
(function () {
  "use strict";
  // Add id="contact-form", id="contact-name", id="contact-email",
  // id="contact-message", id="contact-result" in Pages/contact.html if missing.
  var form = document.getElementById("contact-form");
  if (!form) return;
  form.noValidate = true; // show our own messages

  var result = document.createElement("p");
  result.id = "contact-result";
  form.appendChild(result);

  function show(text, color) {
    result.textContent = text;
    result.style.color = color;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("contact-name").value.trim();
    var email = document.getElementById("contact-email").value.trim();
    var message = document.getElementById("contact-message").value.trim();
    var subject = form.elements.subject.value.trim();

    if (name.length < 2) return show("Please enter your name.", "red");
    if (!/^\S+@\S+\.\S+$/.test(email)) return show("Please enter a valid email.", "red");
    if (!subject) return show("Please enter a subject.", "red");
    if (message.length < 10) return show("Message must be at least 10 characters.", "red");
        show("Thank you! Your message was sent.", "green");
    if (window.showToast) window.showToast("Message sent");
    form.reset();
  });
})();
