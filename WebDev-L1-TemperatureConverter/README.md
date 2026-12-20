# Temperature Converter

An interactive web tool that converts temperatures between Celsius, Fahrenheit and Kelvin, with input validation. Built as **Level 1, Task 3** of the Web Development and Designing track at Oasis Infobyte.

## Features
- Numeric input field that rejects non-numeric values with a clear error message
- Dropdown to choose the input unit (Celsius, Fahrenheit or Kelvin)
- Convert button, plus the Enter key, to run the conversion
- Results shown for all three units at once, with correct unit labels
- Absolute zero check that warns when a value is below -273.15 °C, -459.67 °F or 0 K
- Clean, centred layout with clear labels
- Responsive design for desktop and mobile

## How It Works
Every input is first converted to Celsius, then from Celsius to the other units:
- °C to °F: multiply by 9/5, then add 32
- °F to °C: subtract 32, then multiply by 5/9
- °C to K: add 273.15
- K to °C: subtract 273.15

Results are rounded to 2 decimal places.

## Technologies
- HTML5
- CSS3 (Flexbox, Grid, media queries, custom properties)
- JavaScript (vanilla)

## How to Run
1. Download or clone this repository.
2. Open the `WebDev-L1-TemperatureConverter` folder.
3. Open `index.html` in any web browser.

## Project Structure
```
WebDev-L1-TemperatureConverter/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author
Salah Kalassina, Web Development and Designing Intern at Oasis Infobyte
