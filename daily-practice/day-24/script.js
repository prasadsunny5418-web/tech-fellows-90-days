
"use strict";

// ======================================
// TASK 1: Selecting elements
// ======================================
{
  // Prediction:
  // getElementById and querySelector will select the title.
  // querySelectorAll will return a NodeList containing 3 notes.
  // Missing element will return null.
  // NodeList does not have map() method.

  console.log("\nTASK 1");

  const title = document.getElementById("title");
  const titleAgain = document.querySelector("#title");

  console.log(title);
  console.log(titleAgain);

  const notes = document.querySelectorAll(".note");

  console.log("Notes length:", notes.length);

  notes.forEach(note => {
    console.log(note.textContent);
  });

  const missing = document.querySelector(".notFound");
  console.log("Missing element:", missing);

  try {
    notes.map(note => console.log(note));
  } catch (error) {
    console.log("Expected map error:", error.message);
  }
}


// ======================================
// TASK 2: textContent and innerHTML
// ======================================
{
  // Prediction:
  // textContent will insert plain text.
  // innerHTML will interpret HTML tags.
  // Input value can be read and changed.

  console.log("\nTASK 2");

  document.getElementById("title").textContent =
    "DOM and JavaScript Events";

  const contentOne = document.getElementById("contentOne");
  contentOne.innerHTML = "Learn <strong>JavaScript</strong> today";

  const contentTwo = document.getElementById("contentTwo");
  const contentThree = document.getElementById("contentThree");

  contentTwo.textContent = "<b>Hello</b>";
  contentThree.innerHTML = "<b>Hello</b>";

  const input = document.getElementById("task2Input");

  console.log("Old input:", input.value);

  document.getElementById("changeInputBtn").addEventListener("click", () => {
    input.value = "New value";
    console.log("New input:", input.value);
  });
}


// ======================================
// TASK 3: Attributes and dataset
// ======================================
{
  // Prediction:
  // Image src and alt will change.
  // Link attributes will be updated.
  // Button will become disabled.
  // Dataset will return string values.

  console.log("\nTASK 3");

  const image = document.getElementById("demoImage");

  image.src = "https://placehold.co/150x100";
  image.alt = "Placeholder image";

  const link = document.getElementById("demoLink");

  link.setAttribute("href", "https://example.com");
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");

  document.getElementById("disabledButton").disabled = true;

  const userBox = document.getElementById("userBox");

  userBox.dataset.id = "5";
  userBox.dataset.userName = "Asha";

  console.log(userBox.dataset.id);
  console.log(userBox.dataset.userName);
}


// ======================================
// TASK 4: Styles and classes
// ======================================
{
  // Prediction:
  // classList will add, remove and toggle classes.
  // contains will return true or false.
  // Dark mode button will toggle body class.

  console.log("\nTASK 4");

  const text = document.getElementById("styleText");

  text.classList.add("highlight");
  text.classList.add("big");

  console.log("Has highlight:", text.classList.contains("highlight"));

  text.classList.remove("big");

  text.classList.toggle("hidden");

  console.log("Has hidden:", text.classList.contains("hidden"));

  const box = document.getElementById("colorBox");

  box.style.backgroundColor = "lightblue";

  document.getElementById("darkModeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
  });
}


// ======================================
// TASK 5: Click counter
// ======================================
{
  // Prediction:
  // Every click will increase count by 1.
  // At 10, plus button will be disabled.
  // Reset will bring count back to 0.
  // If count is declared inside the handler,
  // it will reset on every click.

  console.log("\nTASK 5");

  let count = 0;

  const plusBtn = document.getElementById("plusBtn");
  const countDisplay = document.getElementById("count");
  const resetBtn = document.getElementById("resetBtn");
  const counterMessage = document.getElementById("counterMessage");

  plusBtn.addEventListener("click", () => {
    count++;

    countDisplay.textContent = count;

    if (count >= 10) {
      plusBtn.disabled = true;
      counterMessage.textContent = "Maximum count reached!";
    }
  });

  resetBtn.addEventListener("click", () => {
    count = 0;

    countDisplay.textContent = count;
    plusBtn.disabled = false;
    counterMessage.textContent = "";
  });
}


// ======================================
// TASK 6: Create and remove elements
// ======================================
{
  // Prediction:
  // Empty input will show an error.
  // Valid input will create an li.
  // Delete will remove the selected li.
  // Input will clear and receive focus.

  console.log("\nTASK 6");

  const newItemInput = document.getElementById("newItemInput");
  const addItemBtn = document.getElementById("addItemBtn");
  const newItemList = document.getElementById("newItemList");
  const itemError = document.getElementById("itemError");

  addItemBtn.addEventListener("click", () => {
    const value = newItemInput.value.trim();

    if (value === "") {
      itemError.textContent = "Please enter an item.";
      return;
    }

    itemError.textContent = "";

    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = value;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => {
      li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    newItemList.appendChild(li);

    newItemInput.value = "";
    newItemInput.focus();
  });
}


// ======================================
// TASK 7: Events and event object
// ======================================
{
  // Prediction:
  // Click event will show event.type and event.target.
  // Keydown will show the pressed key.
  // Enter will add an item.
  // Mouseover and mouseout will change box color.
  // stopPropagation will prevent parent click listener.

  console.log("\nTASK 7");

  const eventButton = document.getElementById("eventButton");

  eventButton.addEventListener("click", event => {
    console.log("Event type:", event.type);
    console.log("Event target:", event.target);
  });

  const keyInput = document.getElementById("keyInput");
  const keyList = document.getElementById("keyList");

  keyInput.addEventListener("keydown", event => {
    console.log("Pressed key:", event.key);

    if (event.key === "Enter") {
      const value = keyInput.value.trim();

      if (value !== "") {
        const li = document.createElement("li");
        li.textContent = value;
        keyList.appendChild(li);

        keyInput.value = "";
      }
    }
  });

  const hoverBox = document.getElementById("hoverBox");

  hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.backgroundColor = "orange";
  });

  hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.backgroundColor = "lightgray";
  });

  const parentBox = document.getElementById("parentBox");
  const childBox = document.getElementById("childBox");

  parentBox.addEventListener("click", event => {
    console.log("Parent listener");
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);
  });

  childBox.addEventListener("click", event => {
    console.log("Child listener");
    console.log("Target:", event.target);
    console.log("Current Target:", event.currentTarget);

    event.stopPropagation();
  });
}


// ======================================
// TASK 8: Live input
// ======================================
{
  // Prediction:
  // Character count will update on every input.
  // Warning class will appear when fewer than
  // 10 characters remain.
  // Checkbox will show or hide password.

  console.log("\nTASK 8");

  const messageInput = document.getElementById("messageInput");
  const charCount = document.getElementById("charCount");

  messageInput.addEventListener("input", () => {
    const length = messageInput.value.length;
    const remaining = 100 - length;

    charCount.textContent = length + " / 100";

    if (remaining < 10) {
      charCount.classList.add("warning");
    } else {
      charCount.classList.remove("warning");
    }
  });

  const passwordInput = document.getElementById("passwordInput");
  const showPassword = document.getElementById("showPassword");

  showPassword.addEventListener("change", () => {
    passwordInput.type = showPassword.checked ? "text" : "password";
  });
}


// ======================================
// TASK 9: Event delegation
// ======================================
{
  // Prediction:
  // Clicking any li will toggle done class.
  // Newly added li will also work with the
  // same parent event listener.

  console.log("\nTASK 9");

  const delegationList = document.getElementById("delegationList");

  delegationList.addEventListener("click", event => {
    const li = event.target.closest("li");

    if (li && delegationList.contains(li)) {
      li.classList.toggle("done");
    }
  });

  let newItemNumber = 1;

  document.getElementById("addDelegationBtn").addEventListener("click", () => {
    const li = document.createElement("li");

    li.textContent = "New item " + newItemNumber;
    newItemNumber++;

    delegationList.appendChild(li);
  });
}


// ======================================
// TASK 10: Build from data
// ======================================
{
  // Prediction:
  // Five product cards will be created.
  // Search will filter products by name.
  // Search will ignore uppercase/lowercase.
  // No results will appear if nothing matches.

  console.log("\nTASK 10");

  const products = [
    { name: "Laptop", price: 50000, category: "Electronics" },
    { name: "Mobile", price: 20000, category: "Electronics" },
    { name: "Shoes", price: 2500, category: "Fashion" },
    { name: "Watch", price: 3000, category: "Accessories" },
    { name: "Keyboard", price: 1500, category: "Electronics" }
  ];

  const productContainer = document.getElementById("productContainer");
  const searchInput = document.getElementById("searchInput");
  const noResults = document.getElementById("noResults");

  const cards = [];

  products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "Price: ₹" + product.price;

    const category = document.createElement("p");
    category.textContent = "Category: " + product.category;

    card.appendChild(name);
    card.appendChild(price);
    card.appendChild(category);

    productContainer.appendChild(card);

    cards.push({
      element: card,
      name: product.name.toLowerCase()
    });
  });

  searchInput.addEventListener("input", () => {
    const searchValue = searchInput.value.trim().toLowerCase();

    let visibleCount = 0;

    cards.forEach(card => {
      const matches = card.name.includes(searchValue);

      card.element.hidden = !matches;

      if (matches) {
        visibleCount++;
      }
    });

    noResults.hidden = visibleCount !== 0;
  });
}


// ======================================
// TASK 11: Debug challenge
// ======================================
{
  // Prediction:
  // All seven mistakes will be fixed.
  // Button click will display Hello.
  // Items will receive seen class.
  // Input value will be printed.
  // Form submission will be prevented and logged.

  console.log("\nTASK 11");

  // Mistake 1 fixed:
  // CSS selector needs # to select an element by ID.
  const btn = document.querySelector("#btn");

  // Mistake 2 fixed:
  // Pass the function reference, don't call it immediately.
  btn.addEventListener("click", showMessage);

  function showMessage() {
    // Mistake 3 fixed:
    // innerHTML uses capital HTML letters.
    document.getElementById("out").innerHTML = "Hello";
  }

  const items = document.querySelectorAll(".item");

  // Mistake 4 fixed:
  // NodeList supports forEach, not map.
  items.forEach(item => item.classList.add("seen"));

  const input = document.querySelector("#name");

  // Mistake 5 fixed:
  // value is a property, not a method.
  console.log(input.value);

  // Mistake 6 fixed:
  // Prevent default form submission to stop page reload.
  document.querySelector("#debugForm").addEventListener("submit", event => {
    event.preventDefault();

    console.log("sent");
  });
}

// Mistake 7 fixed:
// Script is loaded in the head with defer in index.html.
// defer ensures HTML is parsed before JavaScript executes.
