"use strict";

const signupForm = document.querySelector(".auth-form");
const signupErrorBox = document.querySelector(".auth-error");
const formPanel = document.querySelector(".auth-form-panel");
const successPanel = document.querySelector(".success-panel");
const successUsername = document.getElementById("successUsername");
const goToAccountBtn = document.getElementById("goToAccountBtn");

let createdCredentials = null;

const showError = (message) => {
  signupErrorBox.textContent = message;
  signupErrorBox.classList.add("is-visible");
};

signupForm.addEventListener("submit", function (e) {
  e.preventDefault();
  signupErrorBox.classList.remove("is-visible");

  const fullName = document.getElementById("signupName").value.trim();
  const pin = document.getElementById("signupPin").value.trim();
  const pinConfirm = document.getElementById("signupPinConfirm").value.trim();

  if (fullName.split(/\s+/).filter(Boolean).length < 2) {
    return showError("Enter your first and last name.");
  }
  if (!/^\d{4}$/.test(pin)) {
    return showError("Your PIN needs to be exactly 4 digits.");
  }
  if (pin !== pinConfirm) {
    return showError("Those PINs don't match.");
  }

  const knownUsernames = getAllKnownAccounts().map((acc) => acc.username);
  const username = uniqueUsername(generateUsername(fullName), knownUsernames);

  const newAccount = {
    owner: fullName,
    movements: [],
    interestRate: 1,
    pin: +pin,
    movementsDates: [new Date().toISOString()],
    currency: "EUR",
    locale: "en-GB",
    username,
  };

  const stored = getCustomAccounts();
  stored.push(newAccount);
  localStorage.setItem(CUSTOM_ACCOUNTS_KEY, JSON.stringify(stored));

  createdCredentials = { username, pin };
  successUsername.textContent = username;
  formPanel.style.display = "none";
  successPanel.classList.add("is-visible");
});

goToAccountBtn.addEventListener("click", () => {
  if (!createdCredentials) return;
  sessionStorage.setItem(
    "bankist_pending_login",
    JSON.stringify(createdCredentials),
  );
  window.location.href = "app.html";
});
