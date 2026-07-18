"use strict";

const DEMO_ACCOUNTS = [
  { owner: "Jonas Schmedtmann", username: "js", pin: 1111 },
  { owner: "Jessica Davis", username: "jd", pin: 2222 },
];
const CUSTOM_ACCOUNTS_KEY = "bankist_custom_accounts";

function getCustomAccounts() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOM_ACCOUNTS_KEY) || "[]");
  } catch (err) {
    console.error("Could not read stored accounts", err);
    return [];
  }
}
function getAllKnownAccounts() {
  return [...DEMO_ACCOUNTS, ...getCustomAccounts()];
}
function generateUsername(fullName) {
  return fullName
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .map((name) => name[0])
    .join("");
}
function uniqueUsername(base, existingUsernames) {
  let candidate = base;
  let suffix = 2;
  while (existingUsernames.includes(candidate)) {
    candidate = `${base}${suffix}`;
    suffix++;
  }
  return candidate;
}
