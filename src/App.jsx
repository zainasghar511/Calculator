import React, { useState } from 'react'

function App() {

  const [num, setNum] = useState("")

  const handlePress = (value) => {
    if (value === "=") {
      try {
        if (num !== "") {
          setNum(eval(num).toString());
        }
      } catch (error) {
        setNum("Error");
      }
    } 
    else if (value === "AC") {
    
      setNum("");
    } 
    else if (value === "⌫") {
   
      setNum(num.slice(0, -1));
    } 
    else {

      setNum(num + value);
    }
  }


  const buttons = [
    "AC", "⌫", "%", "/",
    "7",  "8", "9", "*",
    "4",  "5", "6", "-",
    "1",  "2", "3", "+",
    "0",  ".", "="
  ];

  return (
    <div className='h-screen w-full bg-black'>
      <div className='grid h-screen place-items-center'>
        <div className='w-[320px] bg-gray-900 rounded-3xl overflow-hidden shadow-2xl p-4 border border-gray-800'>
          
          <div className='h-[100px] text-right font-mono flex items-end justify-end p-4 text-4xl font-bold text-white break-all mb-4 bg-gray-950 rounded-2xl border border-gray-800'>
            {num || "0"}
          </div>

          <div className='grid grid-cols-4 gap-3 justify-items-center'>
            {buttons.map((btn) => (
              <button
                key={btn}
                onClick={() => handlePress(btn)}
               
                className={`rounded-full h-14 active:scale-95 transition-all text-xl font-semibold shadow-md flex items-center justify-center
                  ${btn === "0" ? 'w-[134px] col-span-2 rounded-2xl' : 'w-14'}
                  ${btn === "=" ? 'bg-green-500 text-white active:bg-green-600' : ''}
                  ${["AC", "⌫", "%"].includes(btn) ? 'bg-gray-400 text-black active:bg-gray-500' : ''}
                  ${["/", "*", "-", "+"].includes(btn) ? 'bg-orange-500 text-white active:bg-orange-600 font-bold' : ''}
                  ${!["=", "AC", "⌫", "%", "/", "*", "-", "+"].includes(btn) ? 'bg-zinc-800 text-white active:bg-zinc-700' : ''}
                `}
              >
                {btn}
              </button>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}

export default App