const express = require('express');
const app = express();
const port = 3000;
const path = require('path');

const {
  validateBmiInput,
  calculateBmi,
  getBmiCategory
} = require('./utils/bmi-helper');

app.use(express.json()); // parsing JSON request bodies
app.use(express.static('public')); // static files CSS
app.use(express.urlencoded({ extended: true })); // middleware
app.use(express.static(path.join(__dirname, 'public')));

function renderResultPage({ bmi, category, color }) {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <title>BMI Result</title>
      <link rel="stylesheet" href="/style.css" />
    </head>
    <body>
      <main class="card">
        <h1>BMI Result</h1>
        <p><strong>BMI:</strong> ${bmi}</p>
        <p class="category" style="color: ${color};">${category}</p>
        <a href="/">Back to calculator</a>
      </main>
    </body>
    </html>
  `;
}

const usersBMI = []; // BMI data storage

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.get('/UsersBMI', (req, res) => {
  res.json(usersBMI);
});

app.post('/calculate-bmi', (req, res) => {
    const validation = validateBmiInput(req.body ?? {});

  if (!validation.ok) {
    return res.status(400).send(`
      <h1>Invalid Input</h1>
      <p>${validation.error}</p>
      <a href="/">Go back</a>
    `);
  }
    const {weight, height } = validation.data;

    // BMI Calculation
    const bmi = calculateBmi(weight, height);
    const { category, color } = getBmiCategory(bmi);

    usersBMI.push({
    weight,
    height,
    bmi,
    category,
    color
    });

    res.send(renderResultPage({bmi, category, color }));
});