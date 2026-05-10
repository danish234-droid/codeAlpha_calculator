const display = document.getElementById('display');

// Append numbers and operators to display
function appendValue(value) {
    display.value += value;
}

// Clear the entire display
function clearDisplay() {
    display.value = '';
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the final result
function calculateResult() {
    try {
        // Using eval() is common for beginner projects to evaluate math expressions
        display.value = eval(display.value);
    } catch (error) {
        display.value = 'Error';
    }
}

// Bonus: Add keyboard support
document.addEventListener('keydown', function(event) {
    const key = event.key;
    
    // Check if the pressed key is a number or an operator
    if ((key >= '0' && key <= '9') || key === '+' || key === '-' || key === '*' || key === '/' || key === '.') {
        appendValue(key);
    } 
    // Calculate when Enter or = is pressed
    else if (key === 'Enter' || key === '=') {
        calculateResult();
    } 
    // Delete last character when Backspace is pressed
    else if (key === 'Backspace') {
        deleteLast();
    } 
    // Clear everything when Escape is pressed
    else if (key === 'Escape') {
        clearDisplay();
    }
});
