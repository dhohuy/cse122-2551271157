"use strict";

(function () {
    const photoEl = document.getElementById("demo-photo");
    const effectBar = document.getElementById("effect-bar");
    const statusEl = document.getElementById("active-status");
    const buttons = Array.from(effectBar.querySelectorAll(".effect-btn"));

    const EFFECT_CLASSES = buttons.map((btn) => "effect-" + btn.dataset.effect);

    function applyEffect(selectedBtn) {
        const effectKey = selectedBtn.dataset.effect;
        if (!effectKey) {
            return;
        }

        photoEl.classList.remove(...EFFECT_CLASSES);
        photoEl.classList.add("effect-" + effectKey);

        buttons.forEach(function (btn) {
            const isCurrent = btn === selectedBtn;
            btn.classList.toggle("is-active", isCurrent);
            btn.setAttribute("aria-pressed", String(isCurrent));
        });

        statusEl.textContent = "Hiệu ứng đang bật: " + selectedBtn.textContent.trim();
    }

    effectBar.addEventListener("click", function (event) {
        const btn = event.target.closest(".effect-btn");
        if (!btn) {
            return;
        }
        applyEffect(btn);
    });
})();
