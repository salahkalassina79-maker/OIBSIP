// 1. Grab the elements
const valueInput = document.getElementById("value");
const unitSelect = document.getElementById("unit");
const convertBtn = document.getElementById("convert");
const errorEl = document.getElementById("error");
const resultC = document.getElementById("result-c");
const resultF = document.getElementById("result-f");
const resultK = document.getElementById("result-k");

// 2. Conversion helpers: everything goes through Celsius
function toCelsius(value, unit) {
  if (unit === "C") return value;
  if (unit === "F") return ((value - 32) * 5) / 9;
  return value - 273.15; // Kelvin
}

function fromCelsius(celsius) {
  return {
    C: celsius,
    F: (celsius * 9) / 5 + 32,
    K: celsius + 273.15,
  };
}

function round(number) {
  return Math.round(number * 100) / 100;
}

// 3. Show or clear messages
function showError(message) {
  errorEl.textContent = message;
  resultC.textContent = "-";
  resultF.textContent = "-";
  resultK.textContent = "-";
}

// 4. Main function
function convert() {
  errorEl.textContent = "";
  const text = valueInput.value.trim();

  // Validate: must be a number such as 25, -4.5 or .5
  if (text === "" || !/^[-+]?(\d+\.?\d*|\.\d+)$/.test(text)) {
    showError("Enter a number, for example 25 or -4.5.");
    return;
  }

  const value = parseFloat(text);
  const unit = unitSelect.value;
  const celsius = toCelsius(value, unit);

  // Absolute zero check (small tolerance for rounding)
  if (celsius < -273.15 - 1e-9) {
    const limits = { C: "-273.15 °C", F: "-459.67 °F", K: "0 K" };
    showError(
      "That is below absolute zero (" + limits[unit] + "). Enter a higher value."
    );
    return;
  }

  const results = fromCelsius(celsius);
  resultC.textContent = round(results.C) + " °C";
  resultF.textContent = round(results.F) + " °F";
  resultK.textContent = round(results.K) + " K";
}

// 5. Events
convertBtn.addEventListener("click", convert);
valueInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") convert();
});