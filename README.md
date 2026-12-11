# Assignment 1: BMI Calculator with Routing in Node.js

**Student Name:** Murodyan Mansur
**Group:** SE-2513

---

## Objective

The objective of this assignment is to practice server-side programming fundamentals using Node.js and Express.js. The project implements a web-based Body Mass Index (BMI) calculator that handles HTTP `GET` and `POST` requests, performs server-side input validation, calculates the user's BMI, classifies the result into health categories, and renders a styled response page.

---

## Project Structure

```text
bmi-calculator/
├── public/
│   └── style.css          # Stylesheet for layout, forms, and color-coded results
├── utils/
│   └── bmi-helper.js      # Modular helper functions for validation, BMI calculation, and categorization
├── views/
│   └── index.html         # Main HTML page with the BMI input form
├── .gitignore             # Excludes node_modules from version control
├── package.json           # Project metadata and Express dependency
├── server.js              # Express server configuration and route handlers
└── README.md              # Project documentation and report
```

---

## Step-by-Step Implementation & Screenshots

### Step 1: Project Initialization & Dependencies
Initialized a new Node.js project using `npm init -y` and installed the `express` framework (`npm install express`). Configured `.gitignore` to exclude `node_modules/`.

![Step 1 - Project Setup](screenshots/step1-setup.png)

### Step 2: Express Server & Middleware Setup
Configured `server.js` to run an Express server on port `3000`. Enabled built-in middleware (`express.urlencoded({ extended: true })` and `express.json()`) to parse incoming form data, as well as `express.static()` to serve CSS files from the `public/` directory.

![Step 2 - Server Running](screenshots/step2-server.png)

### Step 3: Modular BMI Logic (`utils/bmi-helper.js`)
Separated the core business logic into `utils/bmi-helper.js`:
- `validateBmiInput()`: Ensures both `weight` and `height` are finite numbers strictly greater than `0`.
- `calculateBmi()`: Computes $\text{BMI} = \frac{\text{weight}}{\text{height}^2}$ rounded to two decimal places.
- `getBmiCategory()`: Categorizes the result into **Underweight** ($< 18.5$), **Normal weight** ($18.5 - 24.9$), **Overweight** ($25 - 29.9$), or **Obese** ($\ge 30$) with corresponding color indicators.

![Step 3 - Helper Module](screenshots/step3-helper.png)

### Step 4: Routing (`GET /` and `POST /calculate-bmi`)
- `GET /`: Serves the main form (`views/index.html`) where users enter their weight (kg) and height (m).
- `POST /calculate-bmi`: Validates user input, calculates the BMI, stores the entry in memory (accessible via `GET /UsersBMI`), and renders a dynamic HTML response displaying the BMI value and category.

![Step 4 - Home Page Form](screenshots/step4-home-form.png)

### Step 5: Validation & Category Testing
Tested the application across invalid inputs and all four BMI categories:
1. **Invalid Input Handling** (zero or negative values returning HTTP `400`).
2. **Underweight & Normal Weight Results** (color-coded indicators).
3. **Overweight & Obese Results** (color-coded indicators).

![Step 5a - Validation Error](screenshots/step5-validation.png)
![Step 5b - Underweight Result](screenshots/step5-underweight.png)
![Step 5c - Normal Weight Result](screenshots/step5-normal.png)
![Step 5d - Overweight Result](screenshots/step5-overweight.png)
![Step 5e - Obese Result](screenshots/step5-obese.png)

---

## How to Run Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/ExhaustedxFoliage/ASSIGNMENT_1_WEB2
   cd bmi-calculator
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Open `http://localhost:3000` in your browser.

---

## Summary & Reflection

During this assignment, I learned how to build a structured web service using Node.js and Express. Implementing `GET` and `POST` routes alongside `express.urlencoded` middleware clarified how HTML form submissions are parsed on the backend. Separating validation and calculation logic into `utils/bmi-helper.js` made the codebase cleaner, easier to debug, and simpler to extend. Finally, adding server-side validation alongside CSS styling reinforced the importance of handling edge cases safely while providing clear visual feedback to the user.

## AI Usage

AI was used to explain something I couldn't understand neither find on the internet.
