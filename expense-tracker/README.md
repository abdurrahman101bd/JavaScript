<img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif">

<p align="center">
  <img src="/assets/expense-tracker.png" alt="cover">
</p>

<h1 align="center">💰 Expense Tracker</h1>

<p align="center">
  A clean, responsive, and offline-first expense tracker built with vanilla HTML, CSS & JavaScript.
</p>

<p align="center">
  <a href="https://abdurrahman101bd.github.io/JavaScript/expense-tracker">
    <img src="https://img.shields.io/badge/Live%20Demo-Click%20Here-brightgreen?style=for-the-badge&logo=google-chrome" alt="Live Demo">
  </a>
  <img src="https://img.shields.io/badge/Made%20with-HTML%20%7C%20CSS%20%7C%20JS-orange?style=for-the-badge" alt="Tech">
  <img src="https://img.shields.io/badge/License-MIT-blue?style=for-the-badge" alt="License">
</p>

> Built while learning JavaScript — no frameworks, no build step, just the fundamentals done right.

---

## ✨ Features

### 💵 Core
- **Add transactions** — income or expense, with description, amount, and category
- **Edit / delete** any transaction inline
- **Live stats** — total balance, total income, total expenses update instantly
- **Category breakdown** — interactive doughnut chart (Chart.js) of spending per category
- **Filter** transactions by category or type (income / expense)
- **Clear all** with a confirmation prompt

### 🎨 UI / UX
- **Fully responsive** — desktop, tablet, and mobile (with dedicated `≤640px` and `≤400px` breakpoints)
- **Dark mode** — toggle with persistence + auto-detects OS preference
- **Custom confirm dialog** — promise-based modal with variants (`danger`, `warning`, `info`), focus trap, Esc/Enter keys, and backdrop click to cancel
- **Toast notifications** — non-blocking success/error/info messages instead of `alert()`
- **Color-coded categories** — consistent colors across the list and the chart
- **Empty states** — friendly messages for "no data" and "no filter matches"
- **Smooth animations** — hover lifts, edit-mode highlight, reduced-motion support

### 📱 Mobile-friendly details
- 16px input font size (prevents iOS auto-zoom)
- Tap-highlight removed
- `min-height: 100dvh` for correct mobile viewport
- `clamp()` fluid typography
- Wrap-friendly transaction cards on narrow screens

---

## 🐛 Robustness

| Concern | How it's handled |
|---|---|
| **XSS** | `escapeHTML()` sanitizes all user input before `innerHTML` |
| **Storage failures** | `localStorage` writes wrapped in `try/catch`; user warned via toast |
| **Corrupt data** | `loadData()` validates parsed JSON is an array |
| **Invalid input** | Amount must be finite, `> 0`, and `≤ 1B`; description trimmed & required |
| **Invalid dates** | `dateToTS()` returns `0` for unparseable dates |
| **Chart memory** | Previous `Chart` instance destroyed before re-render |
| **Modal race** | Double-open resolves the previous promise as `false` |
| **Accessibility** | Focus trap, `aria-modal`, `aria-labelledby`, focus restore on close |
| **Reduced motion** | `prefers-reduced-motion` disables animations |

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Markup | Semantic HTML5 |
| Styles | Vanilla CSS (custom properties, `:has()`, grid, flex) |
| Logic | Vanilla JavaScript (ES2020+, no dependencies) |
| Charting | [Chart.js 4.4](https://www.chartjs.org/) |
| Icons | [Font Awesome 6.5](https://fontawesome.com/) |
| Storage | `localStorage` |

**No build tools. No frameworks.**

---


## 🎯 Usage

1. **Add a transaction** — type a description, enter an amount, pick a category, choose *Expense* or *Income*, hit **Add**.
2. **Edit** — click the ✏️ pencil on any transaction; the form enters edit mode (highlighted amber). Hit **Update** or **Cancel**.
3. **Delete** — click the ✕ button; confirm in the custom modal.
4. **Filter** — use the two dropdowns above the list.
5. **Theme** — click the 🌙 / ☀️ button; your choice is remembered.
6. **Clear all** — the trash icon in the header, with confirmation.

All data is stored locally in your browser — nothing is sent anywhere.

---

## 🔮 Future Ideas

- [ ] Custom date picker for backdating transactions
- [ ] Search bar to find transactions by description
- [ ] Export / import JSON (backup & restore)
- [ ] Monthly trend line chart
- [ ] Budget limits per category with progress bars
- [ ] Multi-currency support
- [ ] Keyboard shortcuts (e.g. `Ctrl+K` to focus search)
- [ ] PWA — installable + offline
- [ ] Unit tests for the data layer

Have an idea? [Open an issue](https://github.com/abdurrahman101bd/JavaScript/issues/new).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create a branch: `git checkout -b feat/your-feature`
3. Commit: `git commit -m "feat: add your feature"`
4. Push: `git push origin feat/your-feature`
5. Open a Pull Request

Please keep the code vanilla — no frameworks or bundlers unless discussed first.

---

<p align="center">
  Made with ❤️ while learning JavaScript by <a href="https://github.com/abdurrahman101bd">Abdur Rahman</a>
</p>