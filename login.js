"use strict";

const loginForm = document.querySelector(".auth-form");
const loginErrorBox = document.querySelector(".auth-error");
const demoChips = document.querySelectorAll(".demo-chip");
const loginUserInput = document.getElementById("loginUser");
const loginPinInput = document.getElementById("loginPin");

demoChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    loginUserInput.value = chip.dataset.user;
    loginPinInput.value = chip.dataset.pin;
    loginErrorBox.classList.remove("is-visible");
  });
});

loginForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const username = loginUserInput.value.trim().toLowerCase();
  const pin = loginPinInput.value.trim();

  const account = getAllKnownAccounts().find(
    (acc) => acc.username === username && String(acc.pin) === pin,
  );

  if (!account) {
    loginErrorBox.textContent = "That username and PIN don't match an account.";
    loginErrorBox.classList.add("is-visible");
    return;
  }

  sessionStorage.setItem(
    "bankist_pending_login",
    JSON.stringify({ username, pin }),
  );
  window.location.href = "app.html";
});
