
"use strict";

// ======================================
// TASK 1: localStorage basics
// ======================================
{
  // Prediction:
  // Saved name page load par welcome message mein dikhega.
  // Forget me button click karne par name remove ho jayega.
  // Missing key ke liye getItem null return karega.

  const name = "Sunny";

 if (localStorage.getItem("username") === null) {
  localStorage.setItem("username", name);
}

  const savedName = localStorage.getItem("username");

  const welcome = document.getElementById("welcome");

  if (savedName !== null) {
    welcome.textContent = "Welcome back, " + savedName;
  } else {
    welcome.textContent = "Hello, stranger";
  }

  console.log("Missing key:", localStorage.getItem("notFound"));

  document.getElementById("forgetBtn").addEventListener("click", () => {
    localStorage.removeItem("username");
    welcome.textContent = "Hello, stranger";
  });
}


// ======================================
// TASK 2: Storage holds text
// ======================================
{
  // Prediction:
  // localStorage number aur boolean ko strings mein store karega.
  // Stored "false" truthy hota hai, isliye direct if check galat hoga.
  // Number() string ko number mein convert karega.

  console.log("\nTASK 2");

  localStorage.setItem("number", 5);
  localStorage.setItem("dark", false);

  const storedNumber = localStorage.getItem("number");
  const storedDark = localStorage.getItem("dark");

  console.log(storedNumber, typeof storedNumber);
  console.log(storedDark, typeof storedDark);

  // Wrong check:
  if (localStorage.getItem("dark")) {
    console.log("Bug: Dark mode considered true");
  }

  // Correct check:
  const isDark = localStorage.getItem("dark") === "true";
  console.log("Correct dark value:", isDark);

  // Convert stored string to number:
  const nextNumber = Number(localStorage.getItem("number")) + 1;
  console.log("Number + 1:", nextNumber);
}


// ======================================
// TASK 3: JSON objects and arrays
// ======================================
{
  // Prediction:
  // Object ko directly store karne par [object Object] milega.
  // JSON.stringify object ko JSON string banayega.
  // JSON.parse string ko wapas object/array banayega.

  console.log("\nTASK 3");

  const user = {
    name: "Asha",
    age: 20
  };

  const subjects = ["HTML", "CSS", "JavaScript"];

  // Wrong way:
  localStorage.setItem("wrongUser", user);
  console.log("Without stringify:", localStorage.getItem("wrongUser"));

  // Correct way:
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("subjects", JSON.stringify(subjects));

  // Read data:
  const savedUser = JSON.parse(localStorage.getItem("user"));
  const savedSubjects = JSON.parse(localStorage.getItem("subjects"));

  console.log("Saved user:", savedUser);
  console.log("Saved subjects:", savedSubjects);

  // Change one value and save again:
  savedUser.age = 21;

  localStorage.setItem("user", JSON.stringify(savedUser));

  console.log("Updated user:", JSON.parse(localStorage.getItem("user")));
}


// ======================================
// TASK 4: try / catch and helpers
// ======================================
{
  // Prediction:
  // Invalid JSON parse karne par SyntaxError aayega.
  // catch error ko handle karega aur program crash nahi hoga.
  // Broken saved JSON par loadJSON fallback return karega.

  console.log("\nTASK 4");

  try {
    JSON.parse("{oops");
  } catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
  }

  function loadJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);

      if (value === null) {
        return fallback;
      }

      return JSON.parse(value);
    } catch (error) {
      console.log("Could not load JSON:", error.message);
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.log("Could not save JSON:", error.message);
      return false;
    }
  }

  saveJSON("profile", {
    name: "Sunny",
    course: "BCA"
  });

  console.log("Loaded profile:", loadJSON("profile", {}));

  // Testing fallback:
  localStorage.setItem("brokenData", "{broken JSON");

  console.log(
    "Fallback result:",
    loadJSON("brokenData", { message: "Default data" })
  );
}


// ======================================
// TASK 5: localStorage vs sessionStorage
// ======================================
{
  // Prediction:
  // localStorage click counter refresh ke baad bhi saved rahega.
  // sessionStorage counter same tab ke session mein saved rahega.
  // Reset button localStorage counter ko zero karega.

  console.log("\nTASK 5");

  const clickCountElement = document.getElementById("clickCount");
  const sessionCountElement = document.getElementById("sessionCount");

  let clickCount = Number(localStorage.getItem("clickCount")) || 0;

  let sessionCount = Number(sessionStorage.getItem("sessionCount")) || 0;

  clickCountElement.textContent = clickCount;
  sessionCountElement.textContent = sessionCount;

  document.getElementById("clickBtn").addEventListener("click", () => {
    clickCount++;

    localStorage.setItem("clickCount", clickCount);
    clickCountElement.textContent = clickCount;
  });

  document.getElementById("resetClickBtn").addEventListener("click", () => {
    clickCount = 0;

    localStorage.setItem("clickCount", clickCount);
    clickCountElement.textContent = clickCount;
  });

  sessionCount++;

  sessionStorage.setItem("sessionCount", sessionCount);
  sessionCountElement.textContent = sessionCount;
}


// ======================================
// TASK 6: Theme persistence
// ======================================
{
  // Prediction:
  // Saved theme load hone par restore hoga.
  // Agar saved theme nahi hai to system preference use hogi.
  // Button click karne par dark/light theme switch hogi.

  console.log("\nTASK 6");

  const themeBtn = document.getElementById("themeBtn");

  const savedTheme = localStorage.getItem("theme");

  let currentTheme;

  if (savedTheme !== null) {
    currentTheme = savedTheme;
  } else {
    currentTheme = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches ? "dark" : "light";
  }

  function applyTheme() {
    document.body.classList.toggle(
      "dark",
      currentTheme === "dark"
    );

    themeBtn.textContent =
      currentTheme === "dark" ? "Switch to Light" : "Switch to Dark";
  }

  applyTheme();

  themeBtn.addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";

    localStorage.setItem("theme", currentTheme);

    applyTheme();
  });
}


// ======================================
// Task 7 completed: Todo add, delete, toggle and filters.
// ======================================
{
  // Prediction:
  // Todo add karne par array aur localStorage update honge.
  // Clicking text toggles done.
  // Delete button selected todo remove karega.
  // Filters All, Active, Done ke according list show karenge.

  console.log("\nTASK 7");

  const todoForm = document.getElementById("todoForm");
  const todoInput = document.getElementById("todoInput");
  const todoList = document.getElementById("todoList");
  const itemsLeft = document.getElementById("itemsLeft");

  let todos = [];

  try {
    const savedTodos = JSON.parse(localStorage.getItem("todos"));

    if (Array.isArray(savedTodos)) {
      todos = savedTodos;
    }
  } catch (error) {
    console.log("Todo data could not be loaded:", error.message);
  }

  let currentFilter = "all";

  function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  function render() {
    todoList.textContent = "";

    const remaining = todos.filter(todo => !todo.done).length;

    itemsLeft.textContent = remaining + " items left";

    const filteredTodos = todos.filter(todo => {
      if (currentFilter === "active") {
        return !todo.done;
      }

      if (currentFilter === "done") {
        return todo.done;
      }

      return true;
    });

    filteredTodos.forEach(todo => {
      const li = document.createElement("li");

      const text = document.createElement("span");
      text.textContent = todo.text;
      text.dataset.id = todo.id;
      text.style.cursor = "pointer";

      if (todo.done) {
        text.classList.add("done");
      }

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.dataset.id = todo.id;
      deleteBtn.dataset.action = "delete";

      li.appendChild(text);
      li.appendChild(deleteBtn);

      todoList.appendChild(li);
    });
  }

  // Add todo:
  todoForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
      return;
    }

    todos.push({
      id: Date.now().toString() + Math.random().toString(16).slice(2),
      text: text,
      done: false
    });

    saveTodos();
    render();

    todoInput.value = "";
  });

  // Event delegation: list ke parent par ek listener.
  todoList.addEventListener("click", event => {
    const id = event.target.dataset.id;

    if (!id) {
      return;
    }

    const todo = todos.find(item => item.id === id);

    if (!todo) {
      return;
    }

    if (event.target.dataset.action === "delete") {
      todos = todos.filter(item => item.id !== id);
    } else {
      todo.done = !todo.done;
    }

    saveTodos();
    render();
  });

  // Filter buttons:
  document.querySelectorAll(".filterBtn").forEach(button => {
    button.addEventListener("click", () => {
      currentFilter = button.dataset.filter;
      render();
    });
  });

  // Clear completed:
  document.getElementById("clearCompletedBtn").addEventListener("click", () => {
    todos = todos.filter(todo => !todo.done);

    saveTodos();
    render();
  });

  render();
}


// ======================================
// TASK 8: Dates
// ======================================
{
  // Prediction:
  // Current date se year, month, day, weekday aur time milega.
  // 31 December tak remaining days calculate honge.
  // Birthday input se age calculate hogi.
  // new Date(2026, 12, 25) January 2027 dega.

  console.log("\nTASK 8");

  const now = new Date();

  const weekdays = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
  ];

  console.log("Year:", now.getFullYear());
  console.log("Month number:", now.getMonth() + 1);
  console.log("Day:", now.getDate());
  console.log("Weekday:", weekdays[now.getDay()]);
  console.log("Time:", now.toLocaleTimeString());

  const formattedDate = now.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  console.log("Formatted today:", formattedDate);

  // Days left until 31 December:
  const endOfYear = new Date(now.getFullYear(), 11, 31);

  const todayStart = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const millisecondsPerDay = 1000 * 60 * 60 * 24;

  const daysLeft = Math.ceil(
    (endOfYear - todayStart) / millisecondsPerDay
  );

  console.log("Days left until 31 December:", daysLeft);

  // Calculate age from birthday input:
  document.getElementById("ageBtn").addEventListener("click", () => {
    const birthdayValue = document.getElementById("birthday").value;
    const ageOutput = document.getElementById("ageOutput");

    if (!birthdayValue) {
      ageOutput.textContent = "Please select your birthday.";
      return;
    }

    const birthday = new Date(birthdayValue + "T00:00:00");

    let age = now.getFullYear() - birthday.getFullYear();

    const birthdayNotReached =
      now.getMonth() < birthday.getMonth() ||
      (
        now.getMonth() === birthday.getMonth() &&
        now.getDate() < birthday.getDate()
      );

    if (birthdayNotReached) {
      age--;
    }

    ageOutput.textContent = "Your age is " + age + " years.";
  });

  // 30 days from today:
  const futureDate = new Date(now);
  futureDate.setDate(futureDate.getDate() + 30);

  console.log("Date after 30 days:", futureDate.toDateString());

  // Month is zero-based: 0 = January, 11 = December.
  const testDate = new Date(2026, 12, 25);

  console.log("Test date:", testDate.toDateString());
  console.log("Month returned:", testDate.getMonth());

  // Output: 0, because month 12 rolls over to January 2027.
}


// ======================================
// TASK 9: Timers
// ======================================
{
  // Prediction:
  // Digital clock har second update hogi.
  // Copied message 2 seconds baad disappear hoga.
  // Countdown 10 se 0 tak jayega.
  // Stop button interval ko stop karega.

  console.log("\nTASK 9");

  const clock = document.getElementById("clock");

  function updateClock() {
    clock.textContent = new Date().toLocaleTimeString();
  }

  updateClock();

  setInterval(updateClock, 1000);

  // Copy current time:
  const copyBtn = document.getElementById("copyBtn");
  const copyMessage = document.getElementById("copyMessage");

  let messageTimer;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(clock.textContent);

      copyMessage.textContent = "Copied!";

      // Clear old timer if button is clicked again.
      clearTimeout(messageTimer);

      messageTimer = setTimeout(() => {
        copyMessage.textContent = "";
      }, 2000);

    } catch (error) {
      copyMessage.textContent = "Clipboard permission unavailable.";
    }
  });

  // Countdown:
  let countdown = 10;
  let countdownTimer = null;

  const countdownElement = document.getElementById("countdown");

  document.getElementById("startBtn").addEventListener("click", () => {
    if (countdownTimer !== null) {
      return;
    }

    if (countdown === 0) {
      countdown = 10;
      countdownElement.textContent = countdown;
    }

    countdownTimer = setInterval(() => {
      countdown--;

      countdownElement.textContent = countdown;

      if (countdown <= 0) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
    }, 1000);
  });

  document.getElementById("stopBtn").addEventListener("click", () => {
    clearInterval(countdownTimer);
    countdownTimer = null;
  });
}


// ======================================
// TASK 10: FormData
// ======================================
{
  // Prediction:
  // Form submit par page reload nahi hogi.
  // FormData form ke values collect karega.
  // getAll("skills") saare selected skills dega.
  // Submission JSON ke form mein localStorage mein save hogi.

  console.log("\nTASK 10");

  const studentForm = document.getElementById("studentForm");
  const formSummary = document.getElementById("formSummary");
  const savedSubmissions = document.getElementById("savedSubmissions");

  let submissions = [];

  try {
    const saved = JSON.parse(localStorage.getItem("submissions"));

    if (Array.isArray(saved)) {
      submissions = saved;
    }
  } catch (error) {
    console.log("Saved submissions could not be loaded:", error.message);
  }

  function renderSubmissions() {
    savedSubmissions.textContent = "";

    submissions.forEach((submission, index) => {
      const li = document.createElement("li");

      li.textContent =
        (index + 1) + ". " +
        submission.name + " - " +
        submission.email + " - " +
        submission.course;

      savedSubmissions.appendChild(li);
    });
  }

  renderSubmissions();

  studentForm.addEventListener("submit", event => {
    event.preventDefault();

    const formData = new FormData(studentForm);

    const data = Object.fromEntries(formData);

    const skills = formData.getAll("skills");

    console.log("Form object:", data);
    console.log("All skills:", skills);

    // Keep all selected skills in the saved object.
    data.skills = skills;

const submission = { ...data };
delete submission.password;

formSummary.textContent = JSON.stringify(submission, null, 2);

submissions.push(submission);

    localStorage.setItem("submissions", JSON.stringify(submissions));

    renderSubmissions();

    studentForm.reset();
  });
}


// ======================================
// TASK 11: Custom validation
// ======================================
{
  // Prediction:
  // Password 8 characters se chhota hoga to tooShort true hoga.
  // Digit missing hone par custom message show hoga.
  // setCustomValidity("") purana custom error clear karega.

  console.log("\nTASK 11");

  const passwordInput = document.getElementById("password");
  const passwordError = document.getElementById("passwordError");

  passwordInput.addEventListener("input", () => {
    const value = passwordInput.value;

    // First clear old custom error.
    passwordInput.setCustomValidity("");

    if (passwordInput.validity.valueMissing) {
      passwordInput.setCustomValidity("Password is required.");
    } else if (passwordInput.validity.tooShort) {
      passwordInput.setCustomValidity(
        "Password must be at least 8 characters."
      );
    } else if (!/\d/.test(value)) {
      passwordInput.setCustomValidity(
        "Password must contain at least one digit."
      );
    }

    passwordError.textContent = passwordInput.validationMessage;
  });

  // Important:
  // setCustomValidity("message") error set karta hai.
  // setCustomValidity("") error clear karta hai.
  // Agar clear nahi karoge, to purana error bana reh sakta hai.
}


// ======================================
// TASK 12: Debug challenge
// ======================================
{
  // Prediction:
  // Object ko stringify karna padega.
  // JSON mein property names aur string values double quotes mein honi chahiye.
  // Stored false ko string comparison se check karna chahiye.
  // Stored count ko Number mein convert karna chahiye.
  // Month 0-based hota hai.
  // Interval ko clear karna chahiye.
  // Missing key ka result null hota hai.

  console.log("\nTASK 12");

  // Mistake 1: Object directly localStorage mein store nahi hota.
  // Fix: JSON.stringify().
  localStorage.setItem(
    "user",
    JSON.stringify({ name: "Asha", age: 20 })
  );

  // Mistake 2: JSON mein single quotes valid nahi hain.
  // Fix: double quotes use kiye.
  const settings = JSON.parse('{ "theme": "dark" }');

  console.log(settings);

  // Mistake 3: localStorage boolean ko string mein store karta hai.
  // Fix: "false" string store ki.
  localStorage.setItem("dark", "false");

  const dark = localStorage.getItem("dark");

  // Mistake 4: Direct if(dark) galat hai, "false" bhi truthy hai.
  // Fix: exact string comparison.
  if (dark === "true") {
    document.body.classList.add("dark");
  } else {
    document.body.classList.remove("dark");
  }

  // Mistake 5: Stored count string hai.
  // Fix: Number() conversion.
  localStorage.setItem("count", 5);

  const count = Number(localStorage.getItem("count")) + 1;

  console.log("Count:", count);

  // Mistake 6: Month 0-based hota hai.
  // December = 11, not 12.
  const d = new Date(2026, 11, 25);

  console.log("Month:", d.getMonth());
  console.log("Date:", d.toDateString());

  // Mistake 7: Missing key returns null; null.length crashes.
  // Fix: null check before accessing length.
  const saved = localStorage.getItem("missing");

  if (saved !== null) {
    console.log(saved.length);
  } else {
    console.log("No saved value found.");
  }

  // Extra timer safety:
  // Original challenge mein interval continuously chalta rehta.
  // Isliye test ke baad clearInterval kar rahe hain.
  const id = setInterval(() => console.log("tick"), 1000);

  setTimeout(() => {
    clearInterval(id);
    console.log("Interval stopped.");
  }, 3100);
}
