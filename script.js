const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");

buttons.forEach(button => {
    button.addEventListener("click", () => handleInput(button.dataset.value));
});

equals.addEventListener("click", calculate);
clear.addEventListener("click", () => display.value = "");

function handleInput(value) {
    if (value !== undefined) {
        display.value += value;
    }
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "خطا";
    }
}

// پشتیبانی از کیبورد
document.addEventListener("keydown", (e) => {
    if (!isNaN(e.key) || ["+", "-", "*", "/", "."].includes(e.key)) {
        display.value += e.key;
    } else if (e.key === "Enter") {
        calculate();
    } else if (e.key === "Backspace") {
        display.value = display.value.slice(0, -1);
    } else if (e.key.toLowerCase() === "c") {
        display.value = "";
    }
});
