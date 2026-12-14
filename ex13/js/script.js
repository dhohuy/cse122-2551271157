"use strict";

(function () {
    const clockPanel = document.getElementById("digital-clock");
    const hourTensEl = document.getElementById("hour-tens");
    const hourOnesEl = document.getElementById("hour-ones");
    const minTensEl = document.getElementById("min-tens");
    const minOnesEl = document.getElementById("min-ones");
    const secTensEl = document.getElementById("sec-tens");
    const secOnesEl = document.getElementById("sec-ones");
    const greetingEl = document.getElementById("greeting-text");

    function setDigitImage(imgEl, digit) {
        const src = "images/0" + digit + ".gif";
        if (imgEl.getAttribute("src") !== src) {
            imgEl.setAttribute("src", src);
            imgEl.setAttribute("alt", String(digit));
        }
    }

    function getGreetingByHour(hour) {
        if (hour < 12) {
            return "Chào buổi sáng";
        }
        if (hour < 18) {
            return "Chào buổi chiều";
        }
        return "Chào buổi tối";
    }

    function updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();

        const hTens = Math.floor(hours / 10);
        const hOnes = hours % 10;
        const mTens = Math.floor(minutes / 10);
        const mOnes = minutes % 10;
        const sTens = Math.floor(seconds / 10);
        const sOnes = seconds % 10;

        setDigitImage(hourTensEl, hTens);
        setDigitImage(hourOnesEl, hOnes);
        setDigitImage(minTensEl, mTens);
        setDigitImage(minOnesEl, mOnes);
        setDigitImage(secTensEl, sTens);
        setDigitImage(secOnesEl, sOnes);

        const formattedTime =
            String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");
        clockPanel.setAttribute("aria-label", "Thời gian hiện tại: " + formattedTime);
        greetingEl.textContent = getGreetingByHour(hours);
    }

    updateClock();
    setInterval(updateClock, 1000);
})();
