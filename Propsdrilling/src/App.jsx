import React from 'react'
import './App.css'

import {Child} from './components/child';


export function Parent() {
let [count, setCount] = React.useState(0);
const hendleInc = ()=>{
  setCount((prev)=>prev + 1)
}

const hendleDec = ()=>{
  setCount((prev)=> prev -1)
}

  return (
    <>
      <h1>parent</h1>
      <Child counts={{count,hendleInc,hendleDec}}/>
    </>
  )
}


