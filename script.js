function generateCalendar(startDateStr, cycleLength) {
  const calendarEl = document.getElementById("calendar");
  calendarEl.innerHTML = "";

  const today = new Date();
  const startDate = new Date(startDateStr);
  const PMS_DAYS = 5;
  const PERIOD_LENGTH = 5;

  // buat tanggal dari awal bulan ini
  const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const lastDayOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

  const totalDays = lastDayOfMonth.getDate();

  for (let day = 1; day <= totalDays; day++) {
    const currentDate = new Date(today.getFullYear(), today.getMonth(), day);
    const dayEl = document.createElement("div");
    dayEl.className = "day";
    dayEl.textContent = day;

    // hitung selisih dari startDate
    const diffDays = Math.floor((currentDate - startDate) / (1000 * 60 * 60 * 24));
    if (diffDays >= 0) {
      const daysSinceStart = diffDays % cycleLength;

      if (daysSinceStart < PERIOD_LENGTH) {
        dayEl.classList.add("pms-day"); // Menstruasi
      } else if (daysSinceStart >= cycleLength - PMS_DAYS) {
        dayEl.classList.add("pms-day"); // PMS
      }
    }

    // highlight hari ini
    if (
      currentDate.getDate() === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear()
    ) {
      dayEl.classList.add("today");
    }

    calendarEl.appendChild(dayEl);
  }
}

document.getElementById("periodForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const startDate = document.getElementById("startDate").value;
  const cycleLength = parseInt(document.getElementById("cycleLength").value);

  localStorage.setItem("pms_startDate", startDate);
  localStorage.setItem("pms_cycleLength", cycleLength);

  generateCalendar(startDate, cycleLength);
});

window.onload = function () {
  const startDate = localStorage.getItem("pms_startDate");
  const cycleLength = localStorage.getItem("pms_cycleLength") || 28;

  if (startDate) {
    document.getElementById("startDate").value = startDate;
    document.getElementById("cycleLength").value = cycleLength;
    generateCalendar(startDate, parseInt(cycleLength));
  }
};
