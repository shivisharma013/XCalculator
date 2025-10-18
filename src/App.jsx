
import { useState } from 'react';
import './App.css';

function App() {

  const [count, setCount] = useState(0);
  const [result, setResult] = useState(null);
  const [isEqual, setIsEqual] = useState(false);
  const [input, setInput] = useState('')


  const handleButtonclick = (e) => {
    e.preventDefault();
    // console.log(e.target.innerText);

    setInput((prev) => prev + e.target.innerText);
    // console.log(input);
  }

  const handleClear = () => {
    setInput('');
    setResult(0);
    setIsEqual(false);
  }

  const calculate = () => {
    // console.log(input, typeof (input))
    // const bodmasQueue = [];
    // bodmasQueue.push('/', '*', '+', '-');
    // let i = 0;
    // while (i < bodmasQueue.length) {
    //   if (input.includes(bodmasQueue[i])) {
    //     const operatorIdx = input.indexOf(bodmasQueue[i]);
    //     const operatorSymbol = bodmasQueue[i];
    //     const operand1 = Number(input.charAt(operatorIdx - 1));
    //     const operand2 = Number(input.charAt(operatorIdx + 1));
    //     const finalResult = 0;

    //     switch (operatorSymbol) {
    //       case '+':
    //         finalResult += operand1 + operand2;
    //         break;
    //       case '-':
    //         finalResult += operand1 - operand2;
    //         break;
    //       case '*':
    //         finalResult += operand1 * operand2;
    //         break;

    //       case '/':
    //         finalResult += operand1 / operand2;
    //         break;

    //       default:
    //         console.log("Invalid operator");
    //     }

    //     let newInput = "";

    //     if (operatorIdx === 1 && input.length > operatorIdx + 1) {
    //       newInput = finalResult + input.substring(operatorIdx + 2, input.length)
    //     }
    //     else if (operatorIdx == input.length - 2 && input.length > operatorIdx + 1) {
    //       newInput = input.substring(operatorIdx + 2, input.length) + finalResult;
    //     }
    //     else {
    //       newInput = input.substring(0, operatorIdx - 1) + finalResult + input.substring(operatorIdx + 2, input.length);
    //     }

    //     setInput(() => newInput);

    //   } else {
    //     if (i >= bodmasQueue.length) {
    //       setResult(() => Number())
    //     }
    //     i++;
    //   }
    // }
    // console.log(input.indexOf('*'))

    if (input.length === 0) {
      setResult('Error');
      setIsEqual(true);
      return;
    }

    try {

      setResult(eval(input));
      setIsEqual(true)
    } catch (error) {
      setResult("Error");
      // setIsEqual(true)
    }
  }

  return (
    <div className="App">
      <div style={{ display: 'flex', flexDirection: "column", alignItems: 'center', justifyContent: 'center' }}>
        <h1 style={{ textAlign: 'center' }}>React Calculator</h1>
        <input style={{ alignSelf: "center" }} type='text' value={input} />

        {isEqual && <div style={{ padding: "1rem", fontWeight: 400, fontSize: "large", opacity: 0.5, color: "gray", textAlign: "center" }}>{result}</div>}



        <div className='calculator'>
          <button onClick={(e) => handleButtonclick(e)} className='button'>7</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>8</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>9</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>+</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>4</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>5</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>6</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>-</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>1</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>2</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>3</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>*</button>
          <button onClick={handleClear} className='button'>C</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>0</button>
          <button onClick={calculate} className='button'>=</button>
          <button onClick={(e) => handleButtonclick(e)} className='button'>/</button>


        </div>
      </div>

    </div>
  );
}

export default App;