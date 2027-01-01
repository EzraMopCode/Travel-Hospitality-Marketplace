/*
  Login-page.js
  Owner: nahom03
  Feature: Login/register tabs, validation, save user

  Rules:
  - Write code ONLY in this file (plus small id/class additions in your page).
  - Simple DOM JavaScript only. No backend, no API, no framework.
  - One commit for each finished TODO step below.
  - Test in the browser before you push. Open DevTools Console: no red errors.

  TODO steps (one commit each):
   1. Login/register tab switching
   2. Show/hide password buttons
   3. Login form validation (empty fields, short password)
   4. Register validation (name, phone, password match, terms)
   5. Save user to localStorage key travelUser + success message
   6. Navbar shows user name / logout (with common.js toast)
*/
(function () {
  "use strict";
  var loginForm = document.getElementById("loginForm");
  var registerForm = document.getElementById("registerForm");
  var loginTab = document.getElementById("loginTab");
  var registerTab = document.getElementById("registerTab");
  var loginPanel = document.getElementById("loginPanel");
  var registerPanel = document.getElementById("registerPanel");

  function showPanel(which) {
    if (loginPanel) loginPanel.style.display = which === "login" ? "" : "none";
    if (registerPanel) registerPanel.style.display = which === "register" ? "" : "none";
    if (loginTab) loginTab.classList.toggle("active", which === "login");
    if (registerTab) registerTab.classList.toggle("active", which === "register");
  }
  if (loginTab) loginTab.addEventListener("click", function () { showPanel("login"); });
  if (registerTab) registerTab.addEventListener("click", function () { showPanel("register"); });
})();
  document
    .querySelectorAll("[data-toggle-password]")
    .forEach(function (button) {

      button.addEventListener("click", function () {

        var inputId = button.getAttribute(
          "data-toggle-password"
        );

        var input = document.getElementById(inputId);

        if (input) {
          input.type =
            input.type === "password"
              ? "text"
              : "password";
        }

      });

    });
     if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = document.getElementById("loginIdentity").value;
      var password = document.getElementById("loginPassword").value;
      var message = document.getElementById("loginMessage");
      if (!email || !password) { message.textContent = "Please fill email and password."; return; }
      if (!checkLogin(email, password)) { message.textContent = "Wrong email or password."; return; }
      message.textContent = "Login correct.";
    });
  }
();
if (registerForm) {

    registerForm.addEventListener("submit", function (event) {

      event.preventDefault();


      var nameInput =
        document.getElementById("registerName");

      var phoneInput =
        document.getElementById("registerPhone");

      var passwordInput =
        document.getElementById("registerPassword");

      var confirmInput =
        document.getElementById("confirmPassword");

      var message =
        document.getElementById("registerMessage");


      if (
        !nameInput ||
        !phoneInput ||
        !passwordInput ||
        !confirmInput ||
        !message
      ) {
        return;
      }


      var name = nameInput.value.trim();

      var phone = phoneInput.value.trim();

      var password = passwordInput.value;

      var confirm = confirmInput.value;


      // Check empty fields

      if (!name || !phone || !password || !confirm) {

        message.textContent =
          "Please fill all fields.";

        return;
      }

      if (password.length < 4) {

        message.textContent =
          "Password must be at least 4 characters.";

        return;
      }


      // Confirm password

      if (password !== confirm) {

        message.textContent =
          "Passwords do not match.";

        return;
      };

      localStorage.setItem(
        "travelUser",
        JSON.stringify({
          name: name,
          phone: phone,
          role: "traveler"
        }))
      ;


      message.textContent =
        "Account created. Welcome " + name + "!";


      // Redirect to traveler dashboard

      window.location.href =
        "traveler-dashboard.html";

    });

  }

();

