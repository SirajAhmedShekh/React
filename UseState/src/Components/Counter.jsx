import React from 'react'
// import { useState } from 'react'

export const Counter = () => {

    const [count, setCount] = React.useState(0);

const incrementFunc = () => {
  setCount(count + 1);
}

const decrementFunc = () => {
    setCount(count - 1);
}

  return (
    <body style={{display:"flex", justifyContent:"center", alignItems:"center",height:"100vh", backgroundColor:"#1e6d06ff"}}>
    <div style={{width:"400px", height:"300px",display:"flex", justifyContent:"center", alignItems:"center", flexDirection:"column", backgroundColor:"gray", gap:"70px", borderRadius:"5px", boxShadow:"0, 0, 1, #000"}}>
    <h1 style={{color:"#fff"}}>Counter {count}</h1>
    <div style={{display:"flex", gap:"20px",}}>

    <button 
    style={{fontWeight:"bold", background:"green" , padding:"10px 20px", border:"none", outline:"none", borderRadius:"5px", color:"#fff",fontSize:"18px"}} 
    onClick={incrementFunc} disabled={count == 20}>Increment
    </button>

    <button
    style={{fontWeight:"bold", background:"red" , padding:"10px 20px", border:"none", outline:"none", borderRadius:"5px", color:"#fff",fontSize:"18px"}}
    onClick={decrementFunc} disabled={count == 0}>Decrement
    </button>

    </div>
    </div>
    </body>
  )
}
