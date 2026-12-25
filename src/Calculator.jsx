import { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("");

  const buttons = [
    "7",
    "8",
    "9",
    "+",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "*",
    "C",
    "0",
    "=",
    "/",
  ];

  function handleClick(value) {
    if (value === "C") {
      setExpression("");
      setResult("");
    } else if (value === "=") {
      try {
        if (!expression.trim()) {
          setResult("Error");
          return;
        }

        if (!/^[0-9+\-*/().\s]+$/.test(expression)) {
          throw new Error("Invalid expression");
        }

        // eslint-disable-next-line no-eval
        const answer = eval(expression);
        setResult(String(answer));
      } catch (err) {
        setResult("Error");
      }
    } else {
      setExpression((prev) => prev + value);
    }
  }

  return (
    <div className="calculator">
      <h1>React Calculator</h1>

      <input type="text" value={expression} readOnly />

      <div className="result">{result}</div>

      <div className="calculator-buttons">
        {buttons.map((button) => (
          <button key={button} onClick={() => handleClick(button)}>
            {button}
          </button>
        ))}
      </div>
    </div>
  );
}
