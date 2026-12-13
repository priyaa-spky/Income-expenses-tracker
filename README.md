# PocketTrack — Income & Expense Tracker

A responsive, browser-based personal finance tracker built using **HTML5, CSS3 and vanilla JavaScript (ES6+)**. No frameworks or build tools are required.

## Features

### Core requirements
- Add income and expense transactions with description, amount, type, category and date.
- Live total income, total expenses and balance.
- Income and expenses have distinct colours and signs.
- Delete individual transactions.
- Validate required fields and ensure the amount is a positive number.
- Friendly empty state and transaction filtering.
- Save transactions in browser `localStorage`, so they remain after refresh.

### Bonus features
- Light/dark theme toggle (preference is saved).
- Category-wise expense breakdown using CSS bars.
- Export transactions to CSV.

## Run locally

1. Download and extract the project folder.
2. Open `index.html` in a modern browser.
3. Add a transaction. Refresh the page to confirm that data persists.

You can also use the VS Code **Live Server** extension, but it is not required.

## Project structure

```text
student-income-expense-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How it works

- `index.html` contains semantic page structure, labelled form controls and the summary/list regions.
- `style.css` contains the visual design, CSS Grid/Flexbox layouts, focus states and responsive breakpoints (900px, 640px and 380px).
- `script.js` validates the form, stores transactions, updates the DOM and calculates totals with `filter()` and `reduce()`.
- `localStorage` stores data only in the current browser on the current device. Clearing browser storage or using another browser/device will not sync the data.

## JavaScript concepts demonstrated

`const` / `let`, arrow functions, template literals, destructuring, array methods (`filter`, `reduce`, `sort`, `map`), DOM selection and creation, event listeners, `localStorage`, `Blob`, and `URL.createObjectURL()`.

## Manual testing checklist

- [ ] Submit the form empty: required-field messages should appear.
- [ ] Enter zero or a negative amount: the amount error should appear.
- [ ] Add income: income and balance should increase.
- [ ] Add expense: expenses should increase and balance should decrease.
- [ ] Delete a transaction: list and summary should update.
- [ ] Refresh the browser: transactions should remain.
- [ ] Filter by Income and Expenses.
- [ ] Toggle dark mode and refresh: theme should remain.
- [ ] Export CSV and open the downloaded file.
- [ ] Test at mobile, tablet and desktop widths.

## Git and GitHub submission

Suggested commands:

```bash
git init
git add .
git commit -m "Build responsive PocketTrack interface"
git add script.js style.css
git commit -m "Add transaction management and live summaries"
git add README.md
git commit -m "Document features and testing"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

To deploy free with GitHub Pages: push the project to GitHub, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/ (root)`, then save. GitHub will provide the live URL after deployment.

## AI assistance disclosure

AI was used to help plan the feature structure, generate an initial implementation, and draft documentation. The student should review, run, test, and understand the code before submission, and should be prepared to explain the validation, DOM rendering, summary calculations, `localStorage`, and CSV export during the viva.
