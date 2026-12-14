"use strict";

(function () {
    const formEl = document.getElementById("register-form");
    const nameInput = document.getElementById("full-name");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirm-password");

    const nameFeedback = document.getElementById("full-name-feedback");
    const emailFeedback = document.getElementById("email-feedback");
    const passwordFeedback = document.getElementById("password-feedback");
    const confirmFeedback = document.getElementById("confirm-password-feedback");
    const statusEl = document.getElementById("form-status");

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function setFieldState(inputEl, feedbackEl, isValid, message) {
        inputEl.classList.remove("is-valid", "is-invalid");
        feedbackEl.classList.remove("is-valid", "is-invalid");

        if (isValid) {
            inputEl.classList.add("is-valid");
            inputEl.setAttribute("aria-invalid", "false");
            feedbackEl.classList.add("is-valid");
            feedbackEl.textContent = "✓ Hợp lệ";
        } else {
            inputEl.classList.add("is-invalid");
            inputEl.setAttribute("aria-invalid", "true");
            feedbackEl.classList.add("is-invalid");
            feedbackEl.textContent = "✗ " + message;
        }
    }

    function validateName() {
        const value = nameInput.value.trim();
        if (!value) {
            setFieldState(nameInput, nameFeedback, false, "Họ và tên không được để trống");
            return false;
        }
        if (value.length < 2) {
            setFieldState(nameInput, nameFeedback, false, "Họ và tên phải có ít nhất 2 ký tự");
            return false;
        }
        setFieldState(nameInput, nameFeedback, true);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        if (!value) {
            setFieldState(emailInput, emailFeedback, false, "Email không được để trống");
            return false;
        }
        if (!EMAIL_PATTERN.test(value)) {
            setFieldState(emailInput, emailFeedback, false, "Email không hợp lệ (thiếu tên miền hoặc sai định dạng)");
            return false;
        }
        setFieldState(emailInput, emailFeedback, true);
        return true;
    }

    function validatePassword() {
        const value = passwordInput.value;
        if (value.length < 6) {
            setFieldState(passwordInput, passwordFeedback, false, "Mật khẩu phải có ít nhất 6 ký tự");
            return false;
        }
        setFieldState(passwordInput, passwordFeedback, true);
        return true;
    }

    function validateConfirmPassword() {
        const value = confirmInput.value;
        if (!value) {
            setFieldState(confirmInput, confirmFeedback, false, "Vui lòng nhập lại mật khẩu");
            return false;
        }
        if (value !== passwordInput.value) {
            setFieldState(confirmInput, confirmFeedback, false, "Mật khẩu xác nhận không khớp");
            return false;
        }
        setFieldState(confirmInput, confirmFeedback, true);
        return true;
    }

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    passwordInput.addEventListener("input", function () {
        validatePassword();
        if (confirmInput.value.length > 0 || confirmInput.classList.contains("is-invalid") || confirmInput.classList.contains("is-valid")) {
            validateConfirmPassword();
        }
    });
    confirmInput.addEventListener("input", validateConfirmPassword);

    formEl.addEventListener("submit", function (event) {
        event.preventDefault();
        const checks = [
            { valid: validateName(), el: nameInput },
            { valid: validateEmail(), el: emailInput },
            { valid: validatePassword(), el: passwordInput },
            { valid: validateConfirmPassword(), el: confirmInput }
        ];

        const firstFailed = checks.find((item) => !item.valid);
        if (firstFailed) {
            statusEl.className = "form-status";
            statusEl.textContent = "";
            firstFailed.el.focus();
            return;
        }

        statusEl.className = "form-status is-success";
        statusEl.textContent = "✓ Đăng ký thành công! Tất cả thông tin đều hợp lệ.";
    });
})();
