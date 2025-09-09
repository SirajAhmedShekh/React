import React from 'react'

//==== React.useState way =====

// export const Useref = () => {
// const [textVal, setTextVal] = React.useState("");
// let [count, setCount] = React.useState(0);

// const handleCheng = (value) => {
//     setCount ((prev) => prev + 1)
//     console.log(value,count);
    
// }
//   return (
//     <>
//     <div>Useref</div>
//     <input type="text" onChange={(e) => handleCheng(e.target.value)}/>
//     </>
//   )
// }

//==== React.useRef way =====

export const Useref = () => {
const refData = React.useRef(null);

const hendleClick = () => {
  let value = refData.current.value;
  
}
  return (
    <>
    <div>Useref hook's</div>
    {/* <input type="text" onChange={(e) => handleCheng(e.target.value)}/> */}
    <input type="text" ref={refData} />
    <button onClick={hendleClick}>Click me</button>
    </>
  )
}
