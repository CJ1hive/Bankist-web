"use strict";

(function autoLogin() {
  let pending = null;
  try {
    pending = JSON.parse(
      sessionStorage.getItem("bankist_pending_login") || "null",
    );
  } catch (err) {
    console.error("Could not read pending login", err);
  }

  if (!pending) return;

  const userInput = document.querySelector(".login__input--user");
  const pinInput = document.querySelector(".login__input--pin");
  const loginBtn = document.querySelector(".login__btn");

  if (!userInput || !pinInput || !loginBtn) return;

  userInput.value = pending.username;
  pinInput.value = pending.pin;
  loginBtn.click();

  sessionStorage.removeItem("bankist_pending_login");
})();
