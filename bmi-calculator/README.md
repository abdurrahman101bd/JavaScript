<div align="center">
  <img src="https://user-images.githubusercontent.com/73097560/115834477-dbab4500-a447-11eb-908a-139a6edaec5c.gif" alt="Header GIF">
</div>

<p align="center">
  <img src="/assets/bmi-calculator.png" alt="cover">
</p>

<h1 align="center">⚖️ BMI Calculator</h1>

<p align="center">
  A modern, responsive, and accessible Body Mass Index (BMI) calculator built with vanilla HTML, CSS, and JavaScript.
</p>

<p align="center">
  <a href="https://abdurrahman101bd.github.io/JavaScript/bmi-calculator">
    <img src="https://img.shields.io/badge/Live%20Demo-Click%20Here-brightgreen?style=for-the-badge&logo=google-chrome" alt="Live Demo">
  </a>
  <img src="https://img.shields.io/badge/Made%20with-HTML%20%7C%20CSS%20%7C%20JS-orange?style=for-the-badge" alt="Tech">
</p>

> Built while learning JavaScript — focusing on responsive design, clean UI, and smooth UX.

---

## ✨ Features

- ** Dual Unit Support** — Switch seamlessly between Metric (cm/kg) and Imperial (ft·in/lbs).
- ** Visual Indicator Bar** — A color-coded progress bar shows exactly where your BMI falls (Underweight, Normal, Overweight, Obese).
- ** Dynamic Health Tips** — Provides contextual health insights based on your calculated BMI category.
- ** Dark / Light Mode** — Automatically detects system preference and saves your choice in `localStorage`.
- ** State Persistence** — Remembers your preferred unit system (Metric/Imperial) on reload.
- ** Fully Responsive** — 
  - **Portrait Mobile:** Stacked single-column layout.
  - **Landscape Mobile:** Switches to a 2-column side-by-side layout to save vertical space.
  - **Desktop/Laptop:** Expansive 2-column layout (Form on left, Results on right).
- ** Live Preview** — The BMI pointer updates in real-time as you type valid numbers.
- ** Accessible** — Full keyboard navigation, focus states, ARIA labels, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **HTML5** — Semantic markup & ARIA roles.
- **CSS3** — Custom properties (Variables), CSS Grid, Flexbox, `clamp()` for fluid typography, `env()` for safe areas, and media queries for responsive design.
- **Vanilla JavaScript** — Pure DOM manipulation, event handling, and `localStorage` for state management.
- **Font Awesome** — Icons.
- **Google Fonts** — Inter font family.

---

## 🧮 The Math Behind BMI

**Metric System:**
`BMI = Weight (kg) / (Height (m))²`

**Imperial System:**
`BMI = (Weight (lbs) / (Height (in))²) * 703`

**WHO Standard Categories:**
- 🔵 **Underweight:** `< 18.5`
- 🟢 **Normal Weight:** `18.5 – 24.9`
- 🟠 **Overweight:** `25 – 29.9`
- 🔴 **Obese:** `30+`

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
Feel free to check the [issues page](https://github.com/abdurrahman101bd/JavaScript/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

<p align="center">
  Made with ❤️ while learning JavaScript by <a href="https://github.com/abdurrahman101bd">Abdur Rahman</a>
</p>