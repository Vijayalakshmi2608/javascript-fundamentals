"use strict";

// Small DOM helpers keep the lesson examples readable.
const byId = (id) => document.getElementById(id);
const one = (selector) => document.querySelector(selector);

// Exercise 1: modulo (%) leaves a remainder of zero for even integers.
function checkEvenOrOdd(rawValue) {
  const trimmedValue = String(rawValue).trim();
  if (trimmedValue === "") {
    return { message: "Please enter a whole number first.", kind: "error" };
  }

  const number = Number(trimmedValue);
  if (!Number.isFinite(number) || !Number.isInteger(number)) {
    return { message: "Please enter a valid whole number, such as 8 or −3.", kind: "error" };
  }

  const kind = number % 2 === 0 ? "Even" : "Odd";
  return { message: `${number} is an ${kind} Number.`, kind: "success" };
}

const checkerForm = byId("checker-form");
const numberInput = byId("number-input");
const checkerResult = byId("checker-result");
checkerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = checkEvenOrOdd(numberInput.value);
  checkerResult.className = `result-panel is-${result.kind}`;
  checkerResult.innerHTML = `<span class="result-icon" aria-hidden="true">${result.kind === "success" ? "✓" : "!"}</span><span></span>`;
  checkerResult.querySelector("span:last-child").textContent = result.message;
});

// Exercise 2: a click event updates the button's style through the DOM.
const colorChoices = [
  { name: "Indigo", background: "#6558df", text: "#ffffff" },
  { name: "Ocean", background: "#2386a8", text: "#ffffff" },
  { name: "Orchid", background: "#bd5c9c", text: "#ffffff" },
  { name: "Citrus", background: "#d89b35", text: "#ffffff" },
  { name: "Evergreen", background: "#39876d", text: "#ffffff" },
];
let currentColorIndex = 0;
const colorButton = byId("color-button");
const colorName = byId("color-name");

function showColor(index) {
  const color = colorChoices[index];
  colorButton.style.backgroundColor = color.background;
  colorButton.style.color = color.text;
  colorButton.style.boxShadow = `0 6px 13px ${color.background}45`;
  colorName.textContent = color.name;
  currentColorIndex = index;
}

function changeColor() {
  const nextIndex = (currentColorIndex + 1) % colorChoices.length;
  showColor(nextIndex);
}

colorButton.addEventListener("click", changeColor);
byId("change-color").addEventListener("click", changeColor);
byId("reset-color").addEventListener("click", () => showColor(0));

// Exercise 3: each arithmetic operation has its own small reusable function.
function add(first, second) { return first + second; }
function subtract(first, second) { return first - second; }
function multiply(first, second) { return first * second; }
function divide(first, second) {
  if (second === 0) {
    throw new RangeError("You can’t divide by zero. Try another second number.");
  }
  return first / second;
}

const calculatorOperations = { add, subtract, multiply, divide };
const operationNames = { add: "Addition", subtract: "Subtraction", multiply: "Multiplication", divide: "Division" };
const firstNumberInput = byId("first-number");
const secondNumberInput = byId("second-number");
const calculatorResult = byId("calculator-result");

function formatResult(value) {
  if (!Number.isFinite(value)) {
    throw new RangeError("That result is outside the range JavaScript can display.");
  }
  // Avoid a long trail of binary floating-point digits in familiar calculations.
  const rounded = Number(value.toPrecision(12));
  return new Intl.NumberFormat(undefined, { maximumFractionDigits: 10 }).format(rounded);
}

function calculate(operation) {
  const firstText = firstNumberInput.value.trim();
  const secondText = secondNumberInput.value.trim();
  if (firstText === "" || secondText === "") {
    calculatorResult.classList.add("is-error");
    calculatorResult.querySelector("strong").textContent = "Enter both numbers to calculate.";
    return;
  }

  const first = Number(firstText);
  const second = Number(secondText);
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    calculatorResult.classList.add("is-error");
    calculatorResult.querySelector("strong").textContent = "Please enter two valid numbers.";
    return;
  }

  try {
    const result = calculatorOperations[operation](first, second);
    calculatorResult.classList.remove("is-error");
    calculatorResult.querySelector("span").textContent = operationNames[operation].toUpperCase();
    calculatorResult.querySelector("strong").textContent = `${formatResult(first)} ${operationSymbol(operation)} ${formatResult(second)} = ${formatResult(result)}`;
  } catch (error) {
    calculatorResult.classList.add("is-error");
    calculatorResult.querySelector("strong").textContent = error.message;
  }
}

function operationSymbol(operation) {
  const symbols = { add: "+", subtract: "−", multiply: "×", divide: "÷" };
  return symbols[operation];
}

document.querySelectorAll("[data-operation]").forEach((button) => {
  button.addEventListener("click", () => calculate(button.dataset.operation));
});

byId("clear-calculator").addEventListener("click", () => {
  firstNumberInput.value = "";
  secondNumberInput.value = "";
  calculatorResult.classList.remove("is-error");
  calculatorResult.querySelector("span").textContent = "RESULT";
  calculatorResult.querySelector("strong").textContent = "Ready when you are";
  firstNumberInput.focus();
});

// Exercise 4: the device clock is refreshed every second using the Date object.
const weekdayOutput = byId("date-weekday");
const dateOutput = byId("date-long");
const timeOutput = byId("current-time");
const timezoneOutput = byId("timezone-label");

function refreshDate() {
  const now = new Date();
  weekdayOutput.textContent = new Intl.DateTimeFormat(undefined, { weekday: "long" }).format(now);
  dateOutput.textContent = new Intl.DateTimeFormat(undefined, { month: "long", day: "numeric", year: "numeric" }).format(now);
  timeOutput.textContent = new Intl.DateTimeFormat(undefined, { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }).format(now);
  timeOutput.dateTime = now.toISOString();
  timezoneOutput.textContent = (Intl.DateTimeFormat().resolvedOptions().timeZone || "LOCAL TIME").replaceAll("_", " ").toUpperCase();
}

byId("refresh-date").addEventListener("click", refreshDate);
refreshDate();
window.setInterval(refreshDate, 1000);

// JavaScript fundamentals: actual values, control flow, loops, functions, and arrays.
function describeScore(score) {
  return score >= 70 ? "Ready to move on" : "Keep practising";
}

function renderConceptExamples() {
  // const holds a value that is not reassigned; let is block-scoped and can be updated.
  const learner = "Curious coder";
  let practiceCount = 4;
  practiceCount += 1;
  // var is function-scoped; shown here to recognize it in older examples.
  var legacyLabel = "var still exists";
  const sampleTypes = [
    `string: "${learner}"`,
    `number: ${practiceCount}`,
    `boolean: ${practiceCount >= 1}`,
    `var: "${legacyLabel}"`,
  ];
  byId("variables-output").textContent = sampleTypes.join("\n");

  const score = 82;
  const conditional = score >= 70 ? "passed" : "needs another try";
  // for loop: visit every value and calculate a total.
  const sampleNumbers = [2, 4, 7, 9];
  let sum = 0;
  for (let index = 0; index < sampleNumbers.length; index += 1) {
    sum += sampleNumbers[index];
  }
  // while loop: repeat until the counter reaches zero.
  let countdown = 3;
  const countdownValues = [];
  while (countdown > 0) {
    countdownValues.push(countdown);
    countdown -= 1;
  }
  byId("loops-output").textContent = `if / else: score ${score} → ${conditional}\nfor: total = ${sum}\nwhile: ${countdownValues.join(" → ")} → done\nfunction: ${describeScore(score)}`;

  const doubled = sampleNumbers.map((number) => number * 2);
  const largerThanFour = sampleNumbers.filter((number) => number > 4);
  let visitedNumbers = "";
  sampleNumbers.forEach((number, index) => {
    visitedNumbers += `${index ? ", " : ""}${number}`;
  });
  byId("arrays-output").textContent = `numbers: [${sampleNumbers.join(", " )}]\nmap(×2): [${doubled.join(", " )}]\nfilter(>4): [${largerThanFour.join(", " )}]\nforEach visited: ${visitedNumbers}`;

  // getElementById and querySelector are both used above to find live page elements.
  const selectedById = byId("concepts-title").textContent.trim();
  const selectedByQuery = one("#checker-title").textContent.trim();
  byId("dom-output").textContent = `getElementById → “${selectedById}”\nquerySelector → “${selectedByQuery}”\nclick event → refreshes these examples`;
}

byId("rerun-concepts").addEventListener("click", renderConceptExamples);
renderConceptExamples();

// A compact mobile menu opens, closes on navigation, and supports the Escape key.
const menuToggle = byId("menu-toggle");
const primaryNav = byId("primary-nav");
function setMenuOpen(isOpen) {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  primaryNav.classList.toggle("is-open", isOpen);
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenuOpen(false);
});
