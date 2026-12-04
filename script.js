
// ===================================
// STUDYMATE - MAIN JAVASCRIPT
// ===================================

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const notesInput = document.getElementById("notesInput");

// Dashboard elements
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");
const progressPercent = document.getElementById("progressPercent");
const progressBar = document.getElementById("progressBar");
const streakElement = document.getElementById("studyStreak");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// ===================================
// SAVE TASKS
// ===================================

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ===================================
// UPDATE STUDY STREAK
// ===================================

function updateStreak() {
    const streak = Number(
        localStorage.getItem("studyStreak")
    ) || 0;

    if (streakElement) {
        streakElement.textContent =
            streak + (streak === 1 ? " day" : " days");
    }
}

// ===================================
// RECORD A STUDY DAY
// ===================================

function recordStudyDay() {
    const today = new Date().toDateString();
    const lastStudyDate = localStorage.getItem("lastStudyDate");

    // Only count one study day per calendar day
    if (lastStudyDate !== today) {
        let streak = Number(
            localStorage.getItem("studyStreak")
        ) || 0;

        streak++;

        localStorage.setItem("studyStreak", streak);
        localStorage.setItem("lastStudyDate", today);
    }

    updateStreak();
}

// ===================================
// UPDATE DASHBOARD STATISTICS
// ===================================

function updateStats() {
    const total = tasks.length;

    const completed = tasks.filter(
        task => task.completed
    ).length;

    const pending = total - completed;

    const percent = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    progressPercent.textContent = percent + "%";
    progressBar.style.width = percent + "%";

    updateStreak();
}

// ===================================
// DISPLAY TASKS
// ===================================

function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        // Task name
        const span = document.createElement("span");
        span.textContent = task.text;
        span.style.cursor = "pointer";

        if (task.completed) {
            span.style.textDecoration = "line-through";
        }

        // Complete or undo task
        span.addEventListener("click", function () {
            tasks[index].completed =
                !tasks[index].completed;

            // Record a study day when completing a task
            if (tasks[index].completed) {
                recordStudyDay();
            }

            saveTasks();
            displayTasks();
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            tasks.splice(index, 1);

            saveTasks();
            displayTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });

    updateStats();
}

// ===================================
// ADD NEW TASK
// ===================================

addTaskBtn.addEventListener("click", function () {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveTasks();
    displayTasks();

    taskInput.value = "";
});

// ===================================
// SAVE NOTES AUTOMATICALLY
// ===================================

notesInput.value =
    localStorage.getItem("studyNotes") || "";

notesInput.addEventListener("input", function () {
    localStorage.setItem(
        "studyNotes",
        notesInput.value
    );
});

// ===================================
// LOAD EVERYTHING
// ===================================

displayTasks();
updateStreak();

// ===================================
// WEEKLY TIMETABLE PLANNER
// ===================================

const subjectInput = document.getElementById("subjectInput");
const dayInput = document.getElementById("dayInput");
const timeInput = document.getElementById("timeInput");
const addScheduleBtn = document.getElementById("addScheduleBtn");
const timetableList = document.getElementById("timetableList");

// Load saved timetable
let schedules = JSON.parse(
    localStorage.getItem("studySchedules")
) || [];

// Save timetable
function saveSchedules() {
    localStorage.setItem(
        "studySchedules",
        JSON.stringify(schedules)
    );
}

// Display timetable
function displaySchedules() {
    timetableList.innerHTML = "";

    if (schedules.length === 0) {
        timetableList.textContent = "No study sessions added yet.";
        return;
    }

    schedules.forEach((schedule, index) => {
        const card = document.createElement("div");
        card.className = "schedule-card";

        const details = document.createElement("p");
        details.textContent =
            schedule.day + " | " +
            schedule.time + " | " +
            schedule.subject;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function () {
            schedules.splice(index, 1);
            saveSchedules();
            displaySchedules();
        });

        card.appendChild(details);
        card.appendChild(deleteBtn);

        timetableList.appendChild(card);
    });
}

// Add a study session
addScheduleBtn.addEventListener("click", function () {
    const subject = subjectInput.value.trim();
    const day = dayInput.value;
    const time = timeInput.value;

    if (subject === "" || day === "" || time === "") {
        alert("Please enter the subject, day and time!");
        return;
    }

    schedules.push({
        subject: subject,
        day: day,
        time: time
    });

    saveSchedules();
    displaySchedules();

    subjectInput.value = "";
    dayInput.value = "";
    timeInput.value = "";
});

// Load saved timetable
displaySchedules();

 // ===================================
 // DARK MODE
 // ===================================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
let currentTheme = localStorage.getItem("studyMateTheme") || "light";

// Apply theme
function applyTheme() {
    if (currentTheme === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        document.body.classList.remove("dark-mode");
        themeToggle.textContent = "🌙 Dark Mode";
    }
}

// Switch theme when button is clicked
themeToggle.addEventListener("click", function () {
    currentTheme = currentTheme === "light" ? "dark" : "light";

    localStorage.setItem("studyMateTheme", currentTheme);

    applyTheme();
});

// Apply saved theme when page loads
applyTheme();

