import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'



function App() {
  const digits = [7,8,9,4,5,6,1,2,3,0]
  const [display, setDisplay] = useState("0")
  const [runningTotal, setRunningTotal] = useState(0)
  const [operand, setOperand] = useState(null)
  const [displaySubTotal, setDisplaySubTotal] = useState(false)
  const [displayTotal,setDisplayTotal] = useState(false)

  const updateDisplay = (e) => {
    if (display === "0" || displaySubTotal || displayTotal){
      
      if (displayTotal){
        setDisplayTotal(false)
        resetMems()
      }
      setDisplaySubTotal(false)
      setDisplay(e.target.id)
      
    }else {
    setDisplay(display + e.target.id)
       }
  }
  
const resetMems = () => {
  setDisplay("0")
  setRunningTotal(0)
  setOperand(null)
  }

  const handleOperandClick = (e) => {
    if (runningTotal === 0){
      setRunningTotal(parseFloat(display))
      setDisplaySubTotal(true)
      setOperand(e.target.value)
      return 
    }
    if (displaySubTotal && e.target.value !== "="){
      setOperand(e.target.value)
      return
    } else if (e.target.value ==="=" && !displaySubTotal && !displayTotal){    
      
      setDisplayTotal(true)
      setDisplay(calculate(operand))
      return
    } else if(e.target.value !== "=" && !displayTotal) {
      let x = calculate(operand);
      setOperand(e.target.value)
      setRunningTotal(x);
      setDisplay(x);
      setDisplaySubTotal(true)
      return
    } else if (displayTotal && e.target.value !== "="){
      setOperand(e.target.value)
      setRunningTotal(display)
      setDisplayTotal(false)
      setDisplaySubTotal(true)
    }

  }

  const calculate = (activeOperand) => {
    switch(activeOperand){
      case "+" : return runningTotal + parseFloat(display)
      case "-" : return runningTotal - parseFloat(display)
      case "*" : return runningTotal * parseFloat(display)
      case "/" : return runningTotal / parseFloat(display)
    }
  }

  return (
       
      <div className = "container mx-auto w-md  border-2 border-solid p-5 border-indigo-500 h-100 my-10 rounded-2xl drop-shadow-xl shadow-2xl shadow-fuchsia-900">
       <div className = "grid grid-cols-4 gap-4">
       <div className = "col-span-4 border-2 border-solid border-red-500" >
          <p>{display}</p>
      
       </div>
       <div className="col-span-4 border-2 border-solid border-red-500">Memory Buttons</div>
       <div className="grid grid-cols-3 col-span-3 gap-2 p-2 border-2 border-solid border-red-500 ">
         

        {digits.map((i,index) => (
          
          <div className={(i === 0 ? "col-span-3 ":"" )+ "border border-solid border-green-700 text-center rounded-3xl" } id={i} key={i} onClick={ (e) => (updateDisplay(e))}>
            {i}
          </div>
        ))}


       </div>
       <div className="row-span-4 border-2 border-solid border-red-500">
        
        <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={() => {
          resetMems();
          setDisplaySubTotal(false);
          setDisplayTotal(false)
        }}>Clear</button>
        <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={(e) => handleOperandClick(e)} value="+">&#10133;</button>
         <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={(e) => handleOperandClick(e)} value="-">&#10134;</button>
          <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={(e) => handleOperandClick(e)} value="*">&#10006;</button>
         <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={(e) => handleOperandClick(e)} value="/">&#10135;</button>
          <button className="bg-sky-500 hover:bg-sky-700 m-3" onClick={(e) => handleOperandClick(e)} value="=">&#129008;</button>
        
        </div>
        
        
        
       </div>
       <p>Running Total - {runningTotal}</p>
       <p>Displaying SubTotal? {displaySubTotal?"Yes":"No"}</p>
       <p>Displaying Total? {displayTotal?"Yes":"No"}</p>
       <p>Operand = {operand}</p>
      </div>
      
    
  )
}

export default App
