# JavaScript Interactive Learning Dashboard

A responsive, hands-on Week 3 JavaScript fundamentals project built with HTML5, CSS3, and plain browser JavaScript. Four practical labs demonstrate conditionals and modulo, click events and DOM manipulation, calculator functions, and the live `Date` object. A fifth section makes variables, data types, loops, arrays, and array methods visible.

## Project structure

```text
javascript-fundamentals/
├── index.html                 # Semantic page structure and accessible controls
├── style.css                  # Responsive layout, colors, cards, and interaction states
├── script.js                  # Vanilla JavaScript for each lab and learning examples
├── README.md                  # Setup, concept guide, testing checklist, and demo script
├── TODO.md                    # Assignment outcomes tracked during implementation
└── public/
    └── manus-routes.json      # Root route manifest used by the managed preview
```

## Run on Windows 10 with Google Chrome

**Quickest option:** Open File Explorer, open the `javascript-fundamentals` folder, and double-click `index.html`. When Windows asks which application to use, choose Google Chrome. The project uses no external libraries, APIs, or network-loaded assets, so the interactive examples also work directly from the local file.

**Optional local web-server option:** If Python 3 is installed, open Command Prompt in the project folder and run:

```bat
py -m http.server 8000
```

Then visit `http://localhost:8000` in Chrome. Keep the Command Prompt window open while using the site; press `Ctrl+C` to stop the server.

## What each practical question demonstrates

1. **Even or odd checker:** Submit a whole number to calculate `number % 2`. A remainder of zero is even; other remainders are odd. The checker rejects empty, non-finite, and non-integer input, while zero and negative integers work normally.
2. **Button color changer:** Click **Change My Color** or **Change color** to cycle through Indigo, Ocean, Orchid, Citrus, and Evergreen. A click event updates the button background through the DOM, the current color name is shown beside it, and **Reset** returns the button to Indigo. CSS provides the smooth color transition.
3. **Calculator:** Enter two numbers and choose `+`, `−`, `×`, or `÷`. Each operation has its own reusable function. Empty or invalid values are explained, division by zero is blocked, and decimal/negative inputs are supported. **Clear calculator** resets the inputs and result.
4. **Dynamic date and time:** `new Date()` reads the current device clock. Day of week, month, day, and year are displayed, while the local time refreshes every second. **Refresh date** updates the display immediately.

## JavaScript concepts used

- **Variables:** `const` is used for values that are not reassigned; `let` is used for values that change; a small `var` example helps identify the older function-scoped declaration.
- **Data types:** The concepts card displays a string, number, and boolean value (as well as the `var` example).
- **Conditional statements:** The parity checker uses `if` validation and the modulo operator. A conditional expression also describes a sample score.
- **Loops:** A `for` loop visits the sample numbers and adds them; a `while` loop counts down from three.
- **Reusable functions:** The project uses named functions for parity checking, calculator operations, date refreshing, color changes, result formatting, and score descriptions.
- **Events:** `addEventListener()` responds to form submission, color/calculator/date/example buttons, navigation, and Escape.
- **DOM selection and manipulation:** `getElementById()` and `querySelector()` find page elements; their text, attributes, class names, and inline styles update the page.
- **Arrays:** `[2, 4, 7, 9]` is the sample-number array. `map()` doubles its values; `filter()` selects values above four; `forEach()` visits every value.

Select **Run examples again** to regenerate the visible fundamentals outputs.

## Testing checklist

- [ ] **Parity:** Try `10` (even), `7` (odd), `0` (even), and `-3` (odd). Submit blank input and try a decimal such as `2.5`; both should show useful validation.
- [ ] **Color changer:** Click the demo button repeatedly and verify multiple named colors appear. Click **Reset** and verify the button and label return to Indigo.
- [ ] **Calculator:** Try all four operations, including `20` and `10`. Verify decimal inputs such as `2.5` and `1.2`, negative inputs such as `-8` and `3`, blank input fields, and division by zero. Click **Clear calculator**.
- [ ] **Date and time:** Compare the date with the device’s system date. Watch the seconds change, then click **Refresh date**.
- [ ] **Fundamentals:** Check that the four concept cards display outputs for variable/data types, conditions and loops, `map()`/`filter()`/`forEach()`, and DOM selection/events. Click **Run examples again**.
- [ ] **Layout and controls:** Resize Chrome to desktop, tablet, and mobile widths. On mobile, open the navigation, follow a link, and verify the menu closes. Test keyboard focus and the Escape key.
- [ ] **Links and errors:** Follow every navigation link. In Chrome, open Developer Tools with `F12`, choose **Console**, and confirm there are no errors after using each interactive control.

## Short faculty demonstration script

“Good morning. This is my JavaScript Interactive Learning Dashboard for Week 3. I built it with separate HTML, CSS, and vanilla JavaScript files. First, I’ll enter a negative number in the parity checker to show conditionals and the modulo operator, then I’ll cycle through the color changer to show click events and DOM styling. Next, I’ll use the calculator to demonstrate separate reusable functions, including decimal inputs. The date card uses the device’s `Date` object and updates the time every second. Finally, the concepts panel displays variables and data types, a conditional, `for` and `while` loops, and an array processed with `map()`, `filter()`, and `forEach()`. The layout also adapts to mobile screens.”
