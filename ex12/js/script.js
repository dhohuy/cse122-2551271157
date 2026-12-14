"use strict";

(function () {
    const form = document.getElementById("calendar-form");
    const dayInput = document.getElementById("input-day");
    const monthInput = document.getElementById("input-month");
    const yearInput = document.getElementById("input-year");

    const yearEl = document.getElementById("cal-year");
    const monthEl = document.getElementById("cal-month");
    const dayEl = document.getElementById("cal-day");
    const weekdayEl = document.getElementById("cal-weekday");
    const greetingEl = document.getElementById("greeting-text");
    const errorEl = document.getElementById("form-error");

    const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

    function formatVietnameseWeekday(date) {
        const raw = weekdayFormatter.format(date);
        return raw.replace(/(^|\s)\S/g, (ch) => ch.toUpperCase());
    }

    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng!";
        }
        if (hour < 18) {
            return "Chào buổi chiều!";
        }
        return "Chào buổi tối!";
    }

    function updateGreeting() {
        const currentHour = new Date().getHours();
        greetingEl.textContent = getGreetingByHour(currentHour);
    }

    function renderCalendar(day, month, year) {
        const date = new Date(year, month - 1, day);
        date.setFullYear(year);

        const isValid =
            Number.isInteger(day) &&
            Number.isInteger(month) &&
            Number.isInteger(year) &&
            year >= 1 &&
            year <= 9999 &&
            month >= 1 &&
            month <= 12 &&
            day >= 1 &&
            day <= 31 &&
            date.getFullYear() === year &&
            date.getMonth() === month - 1 &&
            date.getDate() === day;

        if (!isValid) {
            errorEl.textContent = "Ngày, tháng hoặc năm không hợp lệ. Vui lòng kiểm tra lại.";
            return;
        }

        errorEl.textContent = "";
        yearEl.textContent = String(year);
        monthEl.textContent = "Tháng " + month;
        dayEl.textContent = String(day);
        weekdayEl.textContent = formatVietnameseWeekday(date);
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const day = Number.parseInt(dayInput.value, 10);
        const month = Number.parseInt(monthInput.value, 10);
        const year = Number.parseInt(yearInput.value, 10);
        renderCalendar(day, month, year);
    });

    updateGreeting();
    const initialDay = Number.parseInt(dayInput.value, 10);
    const initialMonth = Number.parseInt(monthInput.value, 10);
    const initialYear = Number.parseInt(yearInput.value, 10);
    renderCalendar(initialDay, initialMonth, initialYear);
})();
