"use strict";

(function () {
    const STORAGE_KEY = "cse122_ex22_color_scheme";
    const toggleBtn = document.getElementById("theme-toggle");
    const statusEl = document.getElementById("theme-status");
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    function getStoredScheme() {
        try {
            const val = localStorage.getItem(STORAGE_KEY);
            if (val === "dark" || val === "light") {
                return val;
            }
        } catch (err) {
            // Ignore storage access errors
        }
        return null;
    }

    function saveScheme(scheme) {
        try {
            if (scheme) {
                localStorage.setItem(STORAGE_KEY, scheme);
            } else {
                localStorage.removeItem(STORAGE_KEY);
            }
        } catch (err) {
            // Ignore storage access errors
        }
    }

    function applyTheme(isDark, storedOverride) {
        document.body.classList.toggle("toi", isDark);
        document.documentElement.dataset.theme = isDark ? "dark" : "light";
        toggleBtn.setAttribute("aria-checked", String(isDark));
        if (colorSchemeMeta) {
            colorSchemeMeta.setAttribute("content", storedOverride || "light dark");
        }
        statusEl.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang bật).";
    }

    function syncFromEnvironment() {
        const stored = getStoredScheme();
        const isDark = stored ? stored === "dark" : mediaQuery.matches;
        applyTheme(isDark, stored);
    }

    toggleBtn.addEventListener("click", function () {
        const currentlyDark = document.body.classList.contains("toi");
        const targetDark = !currentlyDark;
        const targetScheme = targetDark ? "dark" : "light";
        const systemScheme = mediaQuery.matches ? "dark" : "light";
        const nextStored = targetScheme === systemScheme ? null : targetScheme;

        saveScheme(nextStored);
        applyTheme(targetDark, nextStored);
    });

    mediaQuery.addEventListener("change", function () {
        if (!getStoredScheme()) {
            applyTheme(mediaQuery.matches, null);
        }
    });

    window.addEventListener("storage", function (event) {
        if (event.key === STORAGE_KEY) {
            syncFromEnvironment();
        }
    });

    syncFromEnvironment();
})();
