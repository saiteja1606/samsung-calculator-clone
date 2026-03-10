import { useState } from "react";
import Keypad from "./keypad";
import "./App.css";

function App() {

  const [value, setValue] = useState("");

  const operators = ["+", "-", "*", "/", "%"];

  const handleClick = (btn) => {

    if (btn === "C") {
      setValue("");
      return;
    }

    if (btn === "=") {
      try {
        setValue(eval(value).toString());
      } catch {
        setValue("Error");
      }
      return;
    }

    if (btn === "+/-") {
      if (!value) return;
      setValue((parseFloat(value) * -1).toString());
      return;
    }

    if (btn === "%") {
      if (!value) return;
      setValue((parseFloat(value) / 100).toString());
      return;
    }

   if (btn === "()") {

  const open = (value.match(/\(/g) || []).length;
  const close = (value.match(/\)/g) || []).length;
  const last = value.slice(-1);

  // If empty OR last char is operator → open bracket
  if (value === "" || ["+", "-", "*", "/", "%", "("].includes(last)) {
    setValue(prev => prev + "(");
    return;
  }

  // If last char is number or ")" and we still have unclosed "(" → close bracket
  if (!isNaN(last) || last === ")") {
    if (open > close) {
      setValue(prev => prev + ")");
    } else {
      // auto multiplication case like 7()
      setValue(prev => prev + "*(");
    }
    return;
  }

  // default
  setValue(prev => prev + "(");
  return;
}
    const last = value.slice(-1);

    if (operators.includes(last) && operators.includes(btn)) {
      return;
    }

    setValue(prev => prev + btn);
  };

  return (
    <div className="calculator">
      <div className="display">{value || 0}</div>
      <Keypad handleClick={handleClick}/>
    </div>
  );
}

export default App;