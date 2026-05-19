const { useState } = React;

function Calculator() {
    const [display, setDisplay] = useState('0');
    const [previousValue, setPreviousValue] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);

    const handleNumber = (num) => {
        if (waitingForOperand) {
            setDisplay(String(num));
            setWaitingForOperand(false);
        } else {
            // Handle negative numbers
            if (display === '-') {
                setDisplay('-' + String(num));
                return;
            }
            // Prevent multiple leading zeros (User Story #10)
            if (display === '0' && num === 0) {
                return;
            }
            setDisplay(display === '0' ? String(num) : display + num);
        }
    };

    const handleDecimal = () => {
        if (waitingForOperand) {
            setDisplay('0.');
            setWaitingForOperand(false);
        } else if (!display.includes('.')) {
            // User Story #11: Only one decimal per number
            setDisplay(display + '.');
        }
    };

    const handleOperator = (nextOperator) => {
        // User Story #13: If "-" follows another operator, treat it as negative sign
        if (nextOperator === '-' && operator && waitingForOperand) {
            setDisplay('-');
            setWaitingForOperand(false);
            return;
        }

        // If another operator follows a negative sign, cancel the negative and use the new operator
        if (display === '-' && !waitingForOperand) {
            setDisplay('0');
            setWaitingForOperand(true);
            setOperator(nextOperator);
            return;
        }

        const inputValue = parseFloat(display);

        // User Story #14: Pressing an operator immediately following = should start a new calculation
        // that operates on the result of the previous evaluation
        if (previousValue === null) {
            setPreviousValue(inputValue);
        } else if (operator && !waitingForOperand && !isNaN(inputValue)) {
            const currentValue = previousValue || 0;
            const newValue = calculate(currentValue, inputValue, operator);
            setDisplay(String(formatNumber(newValue)));
            setPreviousValue(newValue);
        } else if (operator && waitingForOperand) {
            // User Story #13: If 2 or more operators are entered consecutively, 
            // the operation performed should be the last operator entered
            setOperator(nextOperator);
            return;
        }

        setWaitingForOperand(true);
        setOperator(nextOperator);
    };

    const calculate = (firstValue, secondValue, op) => {
        switch (op) {
            case '+':
                return firstValue + secondValue;
            case '-':
                return firstValue - secondValue;
            case '*':
                return firstValue * secondValue;
            case '/':
                return firstValue / secondValue;
            default:
                return secondValue;
        }
    };

    const formatNumber = (num) => {
        // User Story #15: Handle decimal precision
        if (Number.isInteger(num)) {
            return num;
        }
        return parseFloat(num.toFixed(10));
    };

    const handleEquals = () => {
        const inputValue = parseFloat(display);

        if (previousValue !== null && operator) {
            const newValue = calculate(previousValue, inputValue, operator);
            setDisplay(String(formatNumber(newValue)));
            setPreviousValue(null);
            setOperator(null);
            setWaitingForOperand(true);
        }
    };

    const handleClear = () => {
        // User Story #7: Clear returns to initialized state with 0
        setDisplay('0');
        setPreviousValue(null);
        setOperator(null);
        setWaitingForOperand(false);
    };

    const handleKeyDown = (e) => {
        if (e.key >= '0' && e.key <= '9') {
            handleNumber(parseInt(e.key));
        } else if (e.key === '.') {
            handleDecimal();
        } else if (e.key === '+') {
            handleOperator('+');
        } else if (e.key === '-') {
            handleOperator('-');
        } else if (e.key === '*') {
            handleOperator('*');
        } else if (e.key === '/') {
            handleOperator('/');
        } else if (e.key === 'Enter' || e.key === '=') {
            handleEquals();
        } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            handleClear();
        }
    };

    return (
        <div className="calculator" onKeyDown={handleKeyDown} tabIndex="0">
            <input 
                id="display" 
                type="text" 
                value={display} 
                readOnly 
            />
            <div className="buttons">
                <button id="clear" onClick={handleClear}>AC</button>
                <button id="divide" className="operator" onClick={() => handleOperator('/')}>/</button>
                <button id="multiply" className="operator" onClick={() => handleOperator('*')}>×</button>
                <button id="subtract" className="operator" onClick={() => handleOperator('-')}>−</button>
                
                <button id="seven" className="number" onClick={() => handleNumber(7)}>7</button>
                <button id="eight" className="number" onClick={() => handleNumber(8)}>8</button>
                <button id="nine" className="number" onClick={() => handleNumber(9)}>9</button>
                <button id="add" className="operator" onClick={() => handleOperator('+')}>+</button>
                
                <button id="four" className="number" onClick={() => handleNumber(4)}>4</button>
                <button id="five" className="number" onClick={() => handleNumber(5)}>5</button>
                <button id="six" className="number" onClick={() => handleNumber(6)}>6</button>
                
                <button id="one" className="number" onClick={() => handleNumber(1)}>1</button>
                <button id="two" className="number" onClick={() => handleNumber(2)}>2</button>
                <button id="three" className="number" onClick={() => handleNumber(3)}>3</button>
                
                <button id="zero" className="number" onClick={() => handleNumber(0)}>0</button>
                <button id="decimal" className="decimal" onClick={handleDecimal}>.</button>
                <button id="equals" onClick={handleEquals}>=</button>
            </div>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<Calculator />);
