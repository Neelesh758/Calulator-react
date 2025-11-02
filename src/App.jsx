import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [data , setData] = useState("")
//Funtion for changing screen value
  const handleClick = (e)=>{
    setData(data.concat(e.target.value))
    console.log(data)
  }
  //AC Function
  const clearFnc = () =>{
    setData("")
  }
  //function for correct btn
  const handleCorr = (e)=>{
    e.preventDefault()
    setData(data.slice(0,-1))
  }

  //evaluation function

  const evalValue = ()=>{
    setData(eval(data).toString())
  }

  return (
    <>
      <div className='bg-blue-400 w-full h-screen py-5 flex justify-center items-center flex-col gap-4'>
        <h1 className='font-extrabold text-center text-lg '>Welcome to my calculator</h1>
        <div className='bg-blue-800 w-1/4 h-1/2 p-5'>
          <div className='bg-yellow-600 h-1/4 flex justify-center items-center rounded-md'>
            <input type="text" placeholder='Hii.....Guys' className='h-[90%] w-[97%] text-[70px] text-yellow-600 rounded-md text-right' value={data}/>
          </div>
          <div className='grid gap-2 grid-cols-4 grid-rows-4 h-2/4 mt-6'>
            <button className='bg-green-500 px-3 py-2' value={1} onClick={handleClick}>1</button>
            <button className='bg-green-500 px-3 py-2' value={2} onClick={handleClick}>2</button>
            <button className='bg-green-500 px-3 py-2' value={3} onClick={handleClick}>3</button>
            <button className='bg-green-500 px-3 py-2' value={"A/C"} onClick={clearFnc}>A/C</button>
            <button className='bg-green-500 px-3 py-2' value={4} onClick={handleClick}>4</button>
            <button className='bg-green-500 px-3 py-2' value={5} onClick={handleClick}>5</button>
            <button className='bg-green-500 px-3 py-2' value={6} onClick={handleClick}>6</button>
            <button className='bg-green-500 px-3 py-2' value={"+"} onClick={handleClick}>+</button>
            <button className='bg-green-500 px-3 py-2' value={7} onClick={handleClick}>7</button>
            <button className='bg-green-500 px-3 py-2' value={8} onClick={handleClick}>8</button>
            <button className='bg-green-500 px-3 py-2' value={9} onClick={handleClick}>9</button>
            <button className='bg-green-500 px-3 py-2' value={"-"}>-</button>
            <button className='bg-green-500 px-3 py-2' value={0} onClick={handleClick}>0</button>
            <button className='bg-green-500 px-3 py-2'value={"/"} onClick={handleClick}>/</button>
            <button className='bg-green-500 px-3 py-2' value={"*"} onClick={handleClick}>*</button>
            <button className='bg-green-500 px-3 py-2' value={"Correct"} onClick={handleCorr}>Correct</button>
          </div>
          <button className='bg-green-500 px-3 py-2 w-full mt-3' onClick={evalValue}>=</button>
        </div>
      </div>
    </>
  )
}

export default App
