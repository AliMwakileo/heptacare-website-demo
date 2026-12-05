const PHARMACY_PHONE = "254793477220";

// Schedule in Nairobi time (EAT, UTC+3), minutes from midnight
const SCHEDULE = {
  0: null, // Sunday: Closed
  1: { open: 8 * 60, close: 20 * 60 + 30, label: "8:30 PM" },
  2: { open: 8 * 60, close: 20 * 60 + 30, label: "8:30 PM" },
  3: { open: 8 * 60, close: 20 * 60 + 30, label: "8:30 PM" },
  4: { open: 8 * 60, close: 20 * 60 + 30, label: "8:30 PM" },
  5: { open: 8 * 60, close: 20 * 60 + 30, label: "8:30 PM" },
  6: { open: 8 * 60 + 30, close: 20 * 60, label: "8:00 PM" }
};

function getNairobiNow() {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Africa/Nairobi",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false
  }).formatToParts(new Date());

  const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
  const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };

  return {
    day: dayMap[map.weekday],
    minutes: Number(map.hour) * 60 + Number(map.minute)
  };
}

function updateLiveStatus() {
  const badge = document.getElementById("statusBadge");
  const statusText = document.getElementById("statusText");
  const { day, minutes } = getNairobiNow();
  const todayHours = SCHEDULE[day];

  // Highlight today's row in the hours table
  document.querySelectorAll(".hours-table tr").forEach((row) => {
    const days = row.dataset.days.split(",").map(Number);
    if (days.includes(day)) {
      row.classList.add("is-today");
    }
  });

  if (todayHours && minutes >= todayHours.open && minutes < todayHours.close) {
    badge.classList.remove("is-closed");
    statusText.textContent = `Open Now • Closes at ${todayHours.label}`;
  } else {
    badge.classList.add("is-closed");
    statusText.textContent =
      day === 0
        ? "Closed Today • Opens Monday 8:00 AM"
        : "Closed Now • Opens at 8:00 AM";
  }
}

function setupStockCheck() {
  const form = document.getElementById("whatsappForm");
  const input = document.getElementById("medInput");
  const chips = document.querySelectorAll(".chip");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      input.value = chip.dataset.item;
      input.focus();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    const message = encodeURIComponent(
      `Hello Heptacare Pharmacy, I'd like to check availability and price for: ${query}`
    );
    window.open(`https://wa.me/${PHARMACY_PHONE}?text=${message}`, "_blank", "noopener");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  updateLiveStatus();
  setupStockCheck();
});
