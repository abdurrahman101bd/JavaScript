let transactions = [];
let editingId = null;
let chartInstance = null;
const STORAGE_KEY = "expenseTrackerData";
const THEME_KEY = "expenseTrackerTheme";

const CATEGORY_COLORS = {
  food: "#f97316",
  transport: "#06b6d4",
  shopping: "#ec4899",
  bills: "#8b5cf6",
  entertainment: "#f59e0b",
  health: "#10b981",
  education: "#6366f1",
  salary: "#14b8a6",
  other: "#6b7280",
};

const FALLBACK_COLORS = [
  "#6366f1", "#10b981", "#ef4444", "#8b5cf6", "#f59e0b",
  "#06b6d4", "#ec4899", "#14b8a6", "#f97316", "#6b7280",
];

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    transactions = Array.isArray(parsed) ? parsed : [];
  } catch {
    transactions = [];
  }
}

function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    return true;
  } catch {
    toast("Storage full — data not saved!", "error");
    return false;
  }
}

function generateId() {
  return Date.now() + "_" + Math.random().toString(36).substring(2, 9);
}

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));
}

function formatDate(dateString) {
  const d = new Date(dateString);
  if (isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function dateToTS(t) {
  const d = new Date(t.date).getTime();
  return isNaN(d) ? 0 : d;
}

function toast(msg, type = "info") {
  const el = document.createElement("div");
  el.className = `toast toast-${type}`;
  const icon = type === "error"
    ? "fa-exclamation-circle"
    : type === "success"
    ? "fa-check-circle"
    : "fa-info-circle";
  el.innerHTML = `<i class="fas ${icon}"></i><span>${escapeHTML(msg)}</span>`;
  document.body.appendChild(el);

  requestAnimationFrame(() => el.classList.add("show"));
  setTimeout(() => {
    el.classList.remove("show");
    setTimeout(() => el.remove(), 400);
  }, 2200);
}

const form = document.getElementById("add-form");
const formTitle = document.getElementById("form-title");
const descInput = document.getElementById("description-input");
const amountInput = document.getElementById("amount-input");
const categorySelect = document.getElementById("category-select");
const addBtn = document.getElementById("add-button");
const cancelEditBtn = document.getElementById("cancel-edit");
const expensesList = document.getElementById("expenses-list");
const filterCategory = document.getElementById("filter-category");
const filterType = document.getElementById("filter-type");
const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpense = document.getElementById("total-expense");
const transactionCount = document.getElementById("transaction-count");
const clearAllBtn = document.getElementById("clear-all");
const themeToggle = document.getElementById("theme");
const themeIcon = document.getElementById("theme-icon");

const modalOverlay = document.getElementById("confirm-modal");
const modalIcon = document.getElementById("modal-icon");
const modalTitle = document.getElementById("modal-title");
const modalMessage = document.getElementById("modal-message");
const modalCancel = document.getElementById("modal-cancel");
const modalConfirm = document.getElementById("modal-confirm");

let modalResolver = null;
let lastFocusedElement = null;

function confirmDialog(opts = {}) {
  const {
    title = "Are you sure?",
    message = "This action cannot be undone.",
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "danger",
  } = opts;

  if (modalResolver) {
    modalResolver(false);
    modalResolver = null;
  }

  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalConfirm.textContent = confirmText;
  modalCancel.textContent = cancelText;

  modalIcon.className = "modal-icon";
  if (variant === "danger") {
    modalIcon.classList.add("danger");
    modalIcon.innerHTML = '<i class="fas fa-trash-alt"></i>';
  } else if (variant === "info") {
    modalIcon.classList.add("info");
    modalIcon.innerHTML = '<i class="fas fa-info-circle"></i>';
  } else {
    modalIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
  }

  modalConfirm.classList.toggle("modal-btn-confirm", true);
  modalConfirm.style.background = variant === "info" ? "var(--accent)" : "";
  modalConfirm.style.borderColor = variant === "info" ? "var(--accent)" : "";

  lastFocusedElement = document.activeElement;

  modalOverlay.hidden = false;
  void modalOverlay.offsetWidth;
  modalOverlay.classList.add("show");

  setTimeout(() => modalConfirm.focus(), 120);

  document.body.style.overflow = "hidden";

  return new Promise((resolve) => {
    modalResolver = resolve;
  });
}

function closeModal(result) {
  if (!modalResolver) return;
  const resolve = modalResolver;
  modalResolver = null;

  modalOverlay.classList.remove("show");
  document.body.style.overflow = "";

  setTimeout(() => {
    modalOverlay.hidden = true;
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
    lastFocusedElement = null;
    resolve(result);
  }, 180);
}

modalConfirm.addEventListener("click", () => closeModal(true));
modalCancel.addEventListener("click", () => closeModal(false));
modalOverlay.addEventListener("click", (e) => {
  if (e.target === modalOverlay) closeModal(false);
});

document.addEventListener("keydown", (e) => {
  if (modalOverlay.hidden) return;
  if (e.key === "Escape") {
    e.preventDefault();
    closeModal(false);
  } else if (e.key === "Enter") {
    if (document.activeElement === modalConfirm || document.activeElement === modalCancel) {
      e.preventDefault();
      closeModal(document.activeElement === modalConfirm);
    }
  } else if (e.key === "Tab") {
    const focusables = [modalCancel, modalConfirm];
    const idx = focusables.indexOf(document.activeElement);
    e.preventDefault();
    const next = e.shiftKey
      ? focusables[(idx - 1 + focusables.length) % focusables.length]
      : focusables[(idx + 1) % focusables.length];
    next.focus();
  }
});

function renderAll() {
  renderStats();
  renderList();
  renderChart();
}

function renderStats() {
  const total = transactions.reduce(
    (sum, t) => (t.type === "income" ? sum + Number(t.amount) : sum - Number(t.amount)),
    0
  );
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + Number(t.amount), 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + Number(t.amount), 0);

  totalBalance.textContent = `$${total.toFixed(2)}`;
  totalIncome.textContent = `$${income.toFixed(2)}`;
  totalExpense.textContent = `$${expense.toFixed(2)}`;
  transactionCount.textContent = transactions.length;
}

function getFilteredTransactions() {
  const category = filterCategory.value;
  const type = filterType.value;

  return transactions.filter((t) => {
    if (category !== "all" && t.category !== category) return false;
    if (type !== "all" && t.type !== type) return false;
    return true;
  });
}

function renderList() {
  const filtered = getFilteredTransactions();

  if (filtered.length === 0) {
    const isFiltered = filterCategory.value !== "all" || filterType.value !== "all";
    expensesList.innerHTML = `
      <div class="no-expenses">
        <i class="fas fa-receipt"></i>
        <p>${isFiltered ? "No matching transactions" : "No transactions yet"}</p>
        <small>${isFiltered ? "Try changing filters" : "Add your first expense to get started"}</small>
      </div>
    `;
    return;
  }

  const sorted = [...filtered].sort((a, b) => dateToTS(b) - dateToTS(a));

  let html = "";
  sorted.forEach((t) => {
    const isIncome = t.type === "income";
    const amountClass = isIncome ? "income-amount" : "";
    const sign = isIncome ? "+" : "-";
    const color = CATEGORY_COLORS[t.category] || "#6b7280";

    html += `
      <div class="expense-item" data-id="${t.id}">
        <div class="expense-info">
          <strong>${escapeHTML(t.description)}</strong>
          <div class="expense-meta">
            <span class="meta-category" style="background:${color}22;color:${color}">
              ${escapeHTML(t.category)}
            </span>
            <span>${formatDate(t.date)}</span>
          </div>
        </div>
        <div class="expense-amount ${amountClass}">
          ${sign}$${Number(t.amount).toFixed(2)}
        </div>
        <div class="expense-actions">
          <button class="edit-btn" data-id="${t.id}" title="Edit" aria-label="Edit">
            <i class="fas fa-pen"></i>
          </button>
          <button class="delete-btn" data-id="${t.id}" title="Delete" aria-label="Delete">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    `;
  });

  expensesList.innerHTML = html;

  expensesList.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const ok = await confirmDialog({
        title: "Delete transaction?",
        message: "This transaction will be permanently removed. This cannot be undone.",
        confirmText: "Delete",
        cancelText: "Cancel",
        variant: "danger",
      });
      if (!ok) return;

      transactions = transactions.filter((t) => t.id !== id);
      saveData();
      if (editingId === id) exitEditMode();
      renderAll();
      toast("Transaction deleted", "success");
    });
  });

  expensesList.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const t = transactions.find((tr) => tr.id === id);
      if (!t) return;

      editingId = id;
      descInput.value = t.description;
      amountInput.value = t.amount;
      categorySelect.value = t.category;

      document.querySelectorAll('input[name="type"]').forEach((r) => {
        r.checked = r.value === t.type;
      });

      addBtn.innerHTML = `<i class="fas fa-save"></i> Update`;
      addBtn.style.background = "var(--warning)";
      formTitle.textContent = "Edit Transaction";
      form.classList.add("editing");
      cancelEditBtn.hidden = false;

      form.scrollIntoView({ behavior: "smooth", block: "center" });
      descInput.focus();
    });
  });
}

function renderChart() {
  const canvas = document.getElementById("category-chart");
  if (!canvas || typeof Chart === "undefined") return;

  const ctx = canvas.getContext("2d");
  const expenses = transactions.filter((t) => t.type === "expense");

  const categoryMap = {};
  expenses.forEach((t) => {
    categoryMap[t.category] = (categoryMap[t.category] || 0) + Number(t.amount);
  });

  const labels = Object.keys(categoryMap);
  const data = Object.values(categoryMap);

  const textColor =
    getComputedStyle(document.documentElement).getPropertyValue("--text").trim() ||
    "#1a1a2e";
  const surfaceColor =
    getComputedStyle(document.documentElement).getPropertyValue("--surface").trim() ||
    "#ffffff";

  if (chartInstance) chartInstance.destroy();

  if (labels.length === 0) {
    chartInstance = new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["No Data"],
        datasets: [{ data: [1], backgroundColor: ["#e5e7eb"], borderWidth: 0 }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        cutout: "70%",
      },
    });
    return;
  }

  const colors = labels.map(
    (label, idx) => CATEGORY_COLORS[label] || FALLBACK_COLORS[idx % FALLBACK_COLORS.length]
  );

  chartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: labels.map((l) => l.charAt(0).toUpperCase() + l.slice(1)),
      datasets: [
        {
          data,
          backgroundColor: colors,
          borderWidth: 2,
          borderColor: surfaceColor,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            boxWidth: 10,
            boxHeight: 10,
            usePointStyle: true,
            font: { size: 11 },
            padding: 10,
            color: textColor,
          },
        },
        tooltip: {
          callbacks: {
            label: (c) => ` ${c.label}: $${Number(c.raw).toFixed(2)}`,
          },
        },
      },
      cutout: "65%",
    },
  });
}

function exitEditMode() {
  editingId = null;
  addBtn.innerHTML = `<i class="fas fa-plus"></i> Add`;
  addBtn.style.background = "";
  formTitle.textContent = "Add Transaction";
  form.classList.remove("editing");
  cancelEditBtn.hidden = true;
}

function clearForm() {
  descInput.value = "";
  amountInput.value = "";
  categorySelect.value = "food";
  const expenseRadio = document.querySelector('input[name="type"][value="expense"]');
  if (expenseRadio) expenseRadio.checked = true;
  exitEditMode();
}

function handleAdd(e) {
  if (e) e.preventDefault();

  const description = descInput.value.trim();
  const amount = parseFloat(amountInput.value);
  const category = categorySelect.value;
  const typeEl = document.querySelector('input[name="type"]:checked');
  const type = typeEl ? typeEl.value : "expense";

  if (!description) {
    toast("Please enter a description", "error");
    descInput.focus();
    return;
  }

  if (!isFinite(amount) || amount <= 0) {
    toast("Please enter a valid amount greater than 0", "error");
    amountInput.focus();
    return;
  }

  if (amount > 1e9) {
    toast("Amount is too large", "error");
    return;
  }

  if (editingId) {
    const idx = transactions.findIndex((t) => t.id === editingId);
    if (idx !== -1) {
      transactions[idx] = {
        ...transactions[idx],
        description,
        amount,
        category,
        type,
        updated: new Date().toISOString(),
      };
    }
    toast("Transaction updated", "success");
  } else {
    transactions.push({
      id: generateId(),
      description,
      amount,
      category,
      type,
      date: new Date().toISOString(),
      created: new Date().toISOString(),
    });
    toast("Transaction added", "success");
  }

  saveData();
  clearForm();
  renderAll();
}

async function clearAll() {
  if (transactions.length === 0) {
    toast("Nothing to clear", "info");
    return;
  }

  const ok = await confirmDialog({
    title: "Clear all transactions?",
    message: `All ${transactions.length} transaction${
      transactions.length === 1 ? "" : "s"
    } will be permanently deleted. This cannot be undone.`,
    confirmText: "Clear All",
    cancelText: "Cancel",
    variant: "danger",
  });
  if (!ok) return;

  transactions = [];
  saveData();
  clearForm();
  renderAll();
  toast("All transactions cleared", "success");
}

function applyTheme(isDark) {
  document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  if (themeIcon) themeIcon.className = isDark ? "fas fa-sun" : "fas fa-moon";
  try {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  } catch {}
  renderChart();
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch {}
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = saved ? saved === "dark" : prefersDark;
  applyTheme(isDark);
}

form.addEventListener("submit", handleAdd);
cancelEditBtn.addEventListener("click", () => {
  clearForm();
  toast("Edit cancelled", "info");
});
clearAllBtn.addEventListener("click", clearAll);
filterCategory.addEventListener("change", renderList);
filterType.addEventListener("change", renderList);
themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  applyTheme(!isDark);
});

loadData();
initTheme();
renderAll();