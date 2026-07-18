# Bankist Frontend Banking Demo

This folder contains a polished front-end banking demo app inspired by a modern digital banking experience. It includes a landing page, authentication flow, account dashboard, money transfers, loan requests, and account closure actions.

## What this project does

Bankist is a static web application that simulates a banking interface. Users can:

- View a landing page and sign up for a new account
- Log in with demo or created credentials
- See account balances and transaction history
- Transfer money between accounts
- Request a loan
- Close an account

## Main files

- [index.html](index.html) — landing page for the product
- [login.html](login.html) — login page
- [signup.html](signup.html) — account creation page
- [app.html](app.html) — main banking dashboard
- [script.js](script.js) — dashboard logic and account actions
- [login.js](login.js) — login form behavior
- [signup.js](signup.js) — signup form behavior
- [autologin.js](autologin.js) — auto-fill login after signup or redirect
- [accounts-data.js](accounts-data.js) — demo account definitions and storage helpers
- [style.css](style.css) and [landing.css](landing.css) — styling for the app and landing page

## Demo accounts

The app includes two built-in demo accounts:

- Username: js | PIN: 1111
- Username: jd | PIN: 2222

You can also create your own account from the signup page.

## How to run locally

Because this is a front-end-only project, you can run it without a build step.

### Option 1: Open directly in a browser
- Open [index.html](index.html) in your browser.

### Option 2: Run a simple local server
From this folder, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Notes

- The app uses browser storage (`localStorage` and `sessionStorage`) to save created accounts and pending login information.
- This is a demo project and does not connect to a real bank or backend service.

## Technologies used

- HTML
- CSS
- JavaScript
- Local browser storage
