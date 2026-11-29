let display = document.getElementById("display");

// 1. Button dabane par value display me add karna
function appendValue(value) {
  display.value += value;
}

// 2. Saara display clear karna - C button
function clearDisplay() {
  display.value = "";
}

// 3. Aakhri digit delete karna - backspace button
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// 4. Final result nikalna - = button
function calculate() {
  try {
    // * ko × se replace karna zaroori nahi, kyun ke humne value me * hi bheja hai
    display.value = eval(display.value);
  } catch {
    display.value = "Error";
  }
}

// BONUS: Keyboard Support
document.addEventListener("keydown", function(event) {
  if (event.key >= "0" && event.key <= "9") {
    appendValue(event.key);
  } else if (["+", "-", "*", "/", ".", "%"].includes(event.key)) {
    appendValue(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});