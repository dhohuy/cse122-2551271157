"use strict";

(function () {
    const exprEl = document.getElementById("calc-expression");
    const resultEl = document.getElementById("calc-result");
    const keypad = document.getElementById("calc-keypad");

    let expression = "";
    let justEvaluated = false;

    const OPERATORS = new Set(["+", "−", "×", "÷"]);

    function tokenize(raw) {
        const normalized = raw
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/\s+/g, "");

        const tokens = [];
        let i = 0;
        while (i < normalized.length) {
            const ch = normalized[i];
            if ((ch >= "0" && ch <= "9") || ch === ".") {
                let numStr = "";
                let dots = 0;
                while (i < normalized.length && ((normalized[i] >= "0" && normalized[i] <= "9") || normalized[i] === ".")) {
                    if (normalized[i] === ".") {
                        dots += 1;
                        if (dots > 1) {
                            throw new Error("Biểu thức không hợp lệ");
                        }
                    }
                    numStr += normalized[i];
                    i += 1;
                }
                const value = Number(numStr);
                if (!Number.isFinite(value)) {
                    throw new Error("Số không hợp lệ");
                }
                tokens.push({ type: "number", value });
            } else if ("+-*/%()".includes(ch)) {
                tokens.push({ type: "op", value: ch });
                i += 1;
            } else {
                throw new Error("Ký tự không hợp lệ");
            }
        }
        return tokens;
    }

    function evaluateSafe(raw) {
        const tokens = tokenize(raw);
        if (tokens.length === 0) {
            return 0;
        }
        let pos = 0;

        function peek() {
            return tokens[pos];
        }

        function consume() {
            return tokens[pos++];
        }

        function parseExpression() {
            let left = parseTerm();
            while (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const right = parseTerm();
                left = op === "+" ? left + right : left - right;
            }
            return left;
        }

        function parseTerm() {
            let left = parseUnary();
            while (peek() && peek().type === "op" && (peek().value === "*" || peek().value === "/" || peek().value === "%")) {
                const op = consume().value;
                if (op === "%" && (!peek() || (peek().type === "op" && peek().value !== "(" && peek().value !== "-"))) {
                    left = left / 100;
                    continue;
                }
                const right = parseUnary();
                if (op === "*") {
                    left = left * right;
                } else if (op === "/") {
                    if (right === 0) {
                        throw new Error("Lỗi chia 0");
                    }
                    left = left / right;
                } else {
                    if (right === 0) {
                        throw new Error("Lỗi chia 0");
                    }
                    left = left % right;
                }
            }
            return left;
        }

        function parseUnary() {
            if (peek() && peek().type === "op" && (peek().value === "+" || peek().value === "-")) {
                const op = consume().value;
                const operand = parseUnary();
                return op === "-" ? -operand : operand;
            }
            return parsePrimary();
        }

        function parsePrimary() {
            const tok = peek();
            if (!tok) {
                throw new Error("Biểu thức thiếu toán hạng");
            }
            if (tok.type === "number") {
                consume();
                let val = tok.value;
                while (peek() && peek().type === "op" && peek().value === "%") {
                    const nextTok = tokens[pos + 1];
                    if (!nextTok || (nextTok.type === "op" && nextTok.value !== "(" && nextTok.value !== "-")) {
                        consume();
                        val = val / 100;
                    } else {
                        break;
                    }
                }
                return val;
            }
            if (tok.type === "op" && tok.value === "(") {
                consume();
                const val = parseExpression();
                if (!peek() || peek().type !== "op" || peek().value !== ")") {
                    throw new Error("Thiếu dấu ngoặc đóng");
                }
                consume();
                return val;
            }
            throw new Error("Biểu thức không hợp lệ");
        }

        const finalVal = parseExpression();
        if (pos !== tokens.length) {
            throw new Error("Biểu thức không hợp lệ");
        }
        if (!Number.isFinite(finalVal)) {
            throw new Error("Lỗi tính toán");
        }
        return Number(finalVal.toFixed(10));
    }

    function formatDisplay(expr) {
        return expr
            .replace(/([+−×÷%])/g, " $1 ")
            .replace(/\s+/g, " ")
            .trim();
    }

    function renderDisplay(resultText) {
        exprEl.textContent = expression ? formatDisplay(expression) : "0";
        if (resultText !== undefined) {
            resultEl.textContent = resultText;
        }
    }

    function appendValue(val) {
        if (justEvaluated) {
            if (OPERATORS.has(val) || val === "%") {
                expression = resultEl.textContent.startsWith("Lỗi") ? "" : resultEl.textContent;
            } else {
                expression = "";
            }
            justEvaluated = false;
        }

        const lastChar = expression.slice(-1);
        if (OPERATORS.has(val)) {
            if (!expression && val !== "−") {
                return;
            }
            if (OPERATORS.has(lastChar)) {
                expression = expression.slice(0, -1) + val;
                renderDisplay();
                return;
            }
        }

        if (val === ".") {
            const segment = expression.split(/[+−×÷%()]/).pop();
            if (segment && segment.includes(".")) {
                return;
            }
            if (!segment) {
                expression += "0.";
                renderDisplay();
                return;
            }
        }

        expression += val;
        renderDisplay();
    }

    function appendParenthesis() {
        if (justEvaluated) {
            expression = "";
            justEvaluated = false;
        }
        const openCount = (expression.match(/\(/g) || []).length;
        const closeCount = (expression.match(/\)/g) || []).length;
        const lastChar = expression.slice(-1);

        if (openCount > closeCount && lastChar && !OPERATORS.has(lastChar) && lastChar !== "(") {
            expression += ")";
        } else {
            if (lastChar && (/[0-9)]/.test(lastChar))) {
                expression += "×(";
            } else {
                expression += "(";
            }
        }
        renderDisplay();
    }

    function clearAll() {
        expression = "";
        justEvaluated = false;
        renderDisplay("0");
    }

    function backspace() {
        if (justEvaluated) {
            clearAll();
            return;
        }
        expression = expression.slice(0, -1);
        renderDisplay(expression ? resultEl.textContent : "0");
    }

    function compute() {
        if (!expression) {
            renderDisplay("0");
            return;
        }
        try {
            const value = evaluateSafe(expression);
            renderDisplay(String(value));
            justEvaluated = true;
        } catch (err) {
            renderDisplay(err.message === "Lỗi chia 0" ? "Lỗi chia 0" : "Lỗi cú pháp");
            justEvaluated = true;
        }
    }

    keypad.addEventListener("click", function (event) {
        const btn = event.target.closest("button");
        if (!btn) {
            return;
        }
        const action = btn.dataset.action;
        const value = btn.dataset.value;

        if (action === "clear") {
            clearAll();
        } else if (action === "paren") {
            appendParenthesis();
        } else if (action === "equals") {
            compute();
        } else if (value) {
            appendValue(value);
        }
    });

    document.addEventListener("keydown", function (event) {
        const key = event.key;
        if (/^[0-9.]$/.test(key)) {
            appendValue(key);
        } else if (key === "+") {
            appendValue("+");
        } else if (key === "-") {
            appendValue("−");
        } else if (key === "*") {
            appendValue("×");
        } else if (key === "/") {
            event.preventDefault();
            appendValue("÷");
        } else if (key === "%") {
            appendValue("%");
        } else if (key === "(" || key === ")") {
            appendValue(key);
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            compute();
        } else if (key === "Backspace") {
            backspace();
        } else if (key === "Escape" || key.toLowerCase() === "c") {
            clearAll();
        }
    });
})();
