"use strict";

(function () {
    const STORAGE_KEY = "cse122_ex16_todos";
    const DEFAULT_TASKS = [
        { id: 1, title: "Đọc chương HTML5 cơ bản", done: true },
        { id: 2, title: "Làm bài tập CSS Grid", done: false },
        { id: 3, title: "Quay video OBS nộp bài", done: false }
    ];

    const formEl = document.getElementById("todo-form");
    const inputEl = document.getElementById("todo-input");
    const listEl = document.getElementById("todo-list");
    const summaryEl = document.getElementById("todo-summary");

    function loadTasks() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) {
                return DEFAULT_TASKS.map((t) => ({ ...t }));
            }
            const parsed = JSON.parse(raw);
            if (Array.isArray(parsed)) {
                return parsed;
            }
        } catch (err) {
            // Ignore storage errors under restricted file:// contexts
        }
        return DEFAULT_TASKS.map((t) => ({ ...t }));
    }

    function saveTasks(items) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (err) {
            // Ignore storage errors
        }
    }

    let tasks = loadTasks();
    let nextId = tasks.reduce((max, item) => Math.max(max, item.id), 0) + 1;

    function updateSummary() {
        const remaining = tasks.filter((item) => !item.done).length;
        summaryEl.textContent = "Còn " + remaining + " việc chưa hoàn thành";
    }

    function renderTasks() {
        listEl.textContent = "";

        if (tasks.length === 0) {
            const emptyLi = document.createElement("li");
            emptyLi.className = "todo-empty";
            emptyLi.textContent = "Chưa có công việc nào. Hãy thêm việc đầu tiên!";
            listEl.appendChild(emptyLi);
            updateSummary();
            return;
        }

        const fragment = document.createDocumentFragment();

        tasks.forEach(function (task) {
            const li = document.createElement("li");
            li.className = task.done ? "todo-item done" : "todo-item";

            const toggleBtn = document.createElement("button");
            toggleBtn.type = "button";
            toggleBtn.className = "todo-toggle";
            toggleBtn.setAttribute("aria-pressed", String(task.done));

            const box = document.createElement("span");
            box.className = "check-box";
            box.setAttribute("aria-hidden", "true");
            box.textContent = task.done ? "✓" : "";

            const titleSpan = document.createElement("span");
            titleSpan.className = "todo-title";
            titleSpan.textContent = task.title;

            toggleBtn.appendChild(box);
            toggleBtn.appendChild(titleSpan);
            toggleBtn.addEventListener("click", function () {
                toggleTask(task.id);
            });

            const deleteBtn = document.createElement("button");
            deleteBtn.type = "button";
            deleteBtn.className = "delete-btn";
            deleteBtn.textContent = "Xoá";
            deleteBtn.setAttribute("aria-label", "Xoá công việc: " + task.title);
            deleteBtn.addEventListener("click", function () {
                deleteTask(task.id);
            });

            li.appendChild(toggleBtn);
            li.appendChild(deleteBtn);
            fragment.appendChild(li);
        });

        listEl.appendChild(fragment);
        updateSummary();
    }

    function addTask(title) {
        const trimmed = title.trim();
        if (!trimmed) {
            return;
        }
        tasks.push({ id: nextId++, title: trimmed, done: false });
        saveTasks(tasks);
        renderTasks();
    }

    function toggleTask(id) {
        tasks = tasks.map(function (item) {
            return item.id === id ? { ...item, done: !item.done } : item;
        });
        saveTasks(tasks);
        renderTasks();
    }

    function deleteTask(id) {
        tasks = tasks.filter(function (item) {
            return item.id !== id;
        });
        saveTasks(tasks);
        renderTasks();
    }

    formEl.addEventListener("submit", function (event) {
        event.preventDefault();
        addTask(inputEl.value);
        inputEl.value = "";
        inputEl.focus();
    });

    renderTasks();
})();
