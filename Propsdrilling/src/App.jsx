import React, { useState } from 'react'
// import './App.css'

// import { Child } from './components/Child';
import {Child2} from './components/Child2'

// export function Parent() {
// let [count, setCount] = React.useState(0);
// const hendleInc = ()=>{
//   setCount((prev)=>prev + 1)
// }

// const hendleDec = ()=>{
//   setCount((prev)=> prev -1)
// }

//   return (
//     <>
//       <h1>parent</h1>
//       <Child counts={{count,hendleInc,hendleDec}}/>
//     </>
//   )
// }

export function App() {
const [number1, setNumber1] = useState("");
const [number2, setNumber2] = useState("");
const [operators, setoperator] = useState("");

  return (
    <>
    <h1>Calculator parent</h1>
      <input type="text" onChange={(e) => setNumber1(e.target.value)} placeholder='please enter the number1 ' /> <br /><br />
        <input type="text" onChange={(e) => setoperator(e.target.value)} placeholder='please enter the operators'/><br /><br />
       <input type="text" onChange={(e) => setNumber2(e.target.value)} placeholder='please enter the number2' /><br /><br />
     <Child2 props = {{number1, operators, number2}} />
    </>
  )
}

