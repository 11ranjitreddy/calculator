async function calculate(operation) {
    const num1 = document.getElementById('num1').value;
    const num2 = document.getElementById('num2').value;
    const resultDisplay = document.getElementById('result-value');

    if (num1 === '' || num2 === '') {
        resultDisplay.textContent = 'Enter numbers';
        resultDisplay.style.color = '#ef4444'; // Red for error
        return;
    }

    try {
        const response = await fetch(`/api/${operation}?a=${num1}&b=${num2}`);
        const data = await response.json();

        if (response.ok) {
            resultDisplay.textContent = data.result;
            resultDisplay.style.color = '#38bdf8'; // Accent color for success
        } else {
            resultDisplay.textContent = data.error || 'Error';
            resultDisplay.style.color = '#ef4444'; // Red for error
        }
    } catch (error) {
        console.error('Error:', error);
        resultDisplay.textContent = 'Server Error';
        resultDisplay.style.color = '#ef4444';
    }
}
