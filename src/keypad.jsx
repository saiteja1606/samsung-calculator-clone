import React from "react";

function Keypad({ handleClick }) {

  const buttons = [
    "C","()","%","/",
    "7","8","9","*",
    "4","5","6","-",
    "1","2","3","+",
    "+/-","0",".","="
  ];

  return (
    <div className="keypad">
      {buttons.map((btn,index)=>(
        <button
          key={index}
          className={
            btn === "="
              ? "equal"
              : btn === "C"
              ? "clear"
              : ["+","-","*","/","%"].includes(btn)
              ? "operator"
              : ""
          }
          onClick={()=>handleClick(btn)}
        >
          {btn}
        </button>
      ))}
    </div>
  );
}

export default Keypad;