let display = document.getElementById("display");

// Add Value
function appendValue(value) {
  display.value += value;
}

// Clear All
function clearDisplay() {
  display.value = "";
}

// Delete Last Digit
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Calculate Result
function calculateResult() {
  try {
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}
