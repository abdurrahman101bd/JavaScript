const form = document.getElementById("bmi-form");
const unitMetricBtn = document.getElementById("unit-metric");
const unitImperialBtn = document.getElementById("unit-imperial");
const metricFields = document.getElementById("metric-fields");
const imperialFields = document.getElementById("imperial-fields");

const heightCmInput = document.getElementById("height-cm");
const weightKgInput = document.getElementById("weight-kg");
const heightFtInput = document.getElementById("height-ft");
const heightInInput = document.getElementById("height-in");
const weightLbsInput = document.getElementById("weight-lbs");

const resetBtn = document.getElementById("reset-btn");
const bmiValueEl = document.getElementById("bmi-value");
const bmiCategoryEl = document.getElementById("bmi-category");
const bmiBadgeEl = document.getElementById("bmi-badge");
const bmiPointerEl = document.getElementById("bmi-pointer");
const healthTipEl = document.getElementById("health-tip");

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

let currentUnit = "metric";
const UNIT_KEY = "bmiUnit";
const THEME_KEY = "bmiTheme";

const CATEGORIES = {
  underweight: {
    label: "Underweight",
    color: "#38bdf8",
    tip: "You may benefit from a nutrient-rich diet. Consider consulting a nutritionist.",
    icon: "fa-arrow-down",
  },
  normal: {
    label: "Normal Weight",
    color: "#22c55e",
    tip: "Great! Your weight is in the healthy range. Keep up your balanced lifestyle.",
    icon: "fa-check",
  },
  overweight: {
    label: "Overweight",
    color: "#f59e0b",
    tip: "Regular exercise and balanced meals can help. Small steps make a big difference.",
    icon: "fa-arrow-up",
  },
  obese: {
    label: "Obese",
    color: "#ef4444",
    tip: "Consider consulting a healthcare professional for a personalized plan.",
    icon: "fa-triangle-exclamation",
  },
};

function setUnit(unit) {
  currentUnit = unit;

  const isMetric = unit === "metric";
  unitMetricBtn.classList.toggle("active", isMetric);
  unitImperialBtn.classList.toggle("active", !isMetric);
  unitMetricBtn.setAttribute("aria-selected", isMetric);
  unitImperialBtn.setAttribute("aria-selected", !isMetric);

  metricFields.classList.toggle("hidden", !isMetric);
  imperialFields.classList.toggle("hidden", isMetric);

  try { localStorage.setItem(UNIT_KEY, unit); } catch {}
}

unitMetricBtn.addEventListener("click", () => setUnit("metric"));
unitImperialBtn.addEventListener("click", () => setUnit("imperial"));

function getCategoryKey(bmi) {
  if (bmi < 18.5) return "underweight";
  if (bmi < 25) return "normal";
  if (bmi < 30) return "overweight";
  return "obese";
}

function updateIndicator(bmi) {
  const clamped = Math.max(0, Math.min(bmi, 40));
  const percent = (clamped / 40) * 100;
  bmiPointerEl.style.left = `${percent}%`;
}

function calculateBmiValue() {
  if (currentUnit === "metric") {
    const heightCm = parseFloat(heightCmInput.value);
    const weightKg = parseFloat(weightKgInput.value);

    if (!heightCm || !weightKg || heightCm <= 0 || weightKg <= 0) return null;
    if (!isFinite(heightCm) || !isFinite(weightKg)) return null;

    const heightM = heightCm / 100;
    return weightKg / (heightM * heightM);
  } else {
    const feet = parseFloat(heightFtInput.value) || 0;
    const inches = parseFloat(heightInInput.value) || 0;
    const weightLbs = parseFloat(weightLbsInput.value);

    const totalInches = feet * 12 + inches;
    if (totalInches <= 0 || !weightLbs || weightLbs <= 0) return null;
    if (!isFinite(weightLbs)) return null;

    return (weightLbs / (totalInches * totalInches)) * 703;
  }
}

function showError(message) {
  bmiValueEl.textContent = "--";
  bmiValueEl.style.color = "var(--obese)";
  bmiCategoryEl.textContent = message;
  bmiBadgeEl.style.borderColor = "var(--obese)";
  bmiBadgeEl.style.color = "var(--obese)";
  bmiBadgeEl.style.background = "rgba(239, 68, 68, 0.08)";

  healthTipEl.innerHTML = `<i class="fas fa-circle-exclamation" style="color: var(--obese);"></i><span>${message}</span>`;
  updateIndicator(0);
}

function showResult(bmi) {
  const rounded = bmi.toFixed(1);
  const key = getCategoryKey(bmi);
  const cat = CATEGORIES[key];

  bmiValueEl.textContent = rounded;
  bmiValueEl.style.color = cat.color;

  bmiCategoryEl.textContent = cat.label;
  bmiBadgeEl.style.borderColor = cat.color;
  bmiBadgeEl.style.color = cat.color;
  bmiBadgeEl.style.background = `${cat.color}18`;

  bmiBadgeEl.innerHTML = `<i class="fas ${cat.icon}"></i><span id="bmi-category">${cat.label}</span>`;
  healthTipEl.innerHTML = `<i class="fas fa-lightbulb" style="color: ${cat.color};"></i><span>${cat.tip}</span>`;

  updateIndicator(bmi);
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const bmi = calculateBmiValue();

  if (bmi === null || Number.isNaN(bmi)) {
    showError("Please enter valid height and weight.");
    return;
  }

  if (bmi < 5 || bmi > 100) {
    showError("BMI seems unrealistic. Please double-check your inputs.");
    return;
  }

  showResult(bmi);
});

resetBtn.addEventListener("click", () => {
  heightCmInput.value = "";
  weightKgInput.value = "";
  heightFtInput.value = "";
  heightInInput.value = "";
  weightLbsInput.value = "";

  bmiValueEl.textContent = "--";
  bmiValueEl.style.color = "var(--accent)";

  bmiBadgeEl.style.borderColor = "var(--border)";
  bmiBadgeEl.style.color = "var(--text-secondary)";
  bmiBadgeEl.style.background = "var(--surface-2)";
  bmiBadgeEl.innerHTML = `<i class="fas fa-circle-info"></i><span id="bmi-category">Waiting for input</span>`;

  healthTipEl.innerHTML = `<i class="fas fa-lightbulb" style="color: var(--accent);"></i><span>Enter your height and weight to see health insights.</span>`;

  updateIndicator(0);

  const firstInput = currentUnit === "metric" ? heightCmInput : heightFtInput;
  firstInput.focus();
});

[heightCmInput, weightKgInput, heightFtInput, heightInInput, weightLbsInput].forEach((input) => {
  input.addEventListener("input", () => {
    const bmi = calculateBmiValue();
    if (bmi && bmi >= 5 && bmi <= 100) {
      updateIndicator(bmi);
    }
  });
});

function applyTheme(isDark) {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  themeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  try { localStorage.setItem(THEME_KEY, isDark ? "dark" : "light"); } catch {}
}

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(!isDark);
});

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(saved ? saved === "dark" : prefersDark);
}

function initUnit() {
  let saved = null;
  try { saved = localStorage.getItem(UNIT_KEY); } catch {}
  setUnit(saved === "imperial" ? "imperial" : "metric");
}

initTheme();
initUnit();