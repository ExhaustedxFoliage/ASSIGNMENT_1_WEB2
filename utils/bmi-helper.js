function validateBmiInput({weight, height }) {
  const numWeight = Number(weight);
  const numHeight = Number(height);

  if (
    !Number.isFinite(numWeight) ||
    !Number.isFinite(numHeight) ||
    numWeight <= 0 ||
    numHeight <= 0
  ) {
    return {
      ok: false,
      error: 'Weight and height must be finite numbers greater than 0.'
    };
  }

  return {
    ok: true,
    data: {
      weight: numWeight,
      height: numHeight
    }
  };
}

function calculateBmi(weight, height) {
  const rawBmi = weight / (height * height);
  return Number(rawBmi.toFixed(2));
}

function getBmiCategory(bmi) {
  if (bmi < 18.5) {
    return { category: 'Underweight', color: 'blue' };
  }
  if (bmi < 25) {
    return { category: 'Normal weight', color: 'green' };
  }
  if (bmi < 30) {
    return { category: 'Overweight', color: 'orange' };
  }
  return { category: 'Obese', color: 'red' };
}

module.exports = {
  validateBmiInput,
  calculateBmi,
  getBmiCategory
};