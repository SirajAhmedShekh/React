import {Useref} from './Useref.jsx'
import './App.css';
import React from 'react';

function App() {
  // let count = null;
let [count, setcount] = React.useState(0);

  const handleincre = () => {
    setcount((prev)=> prev + 1);
    count += 1
    // console.log(count);
    // document.getElementById("counter").innerText = `counter ${count}`;
  };
  const handledecre = () => {
setcount((prev) => prev - 1);

    // if (count === 0 || count === null) {
    //   return
    // }
    // count -= 1
    // console.log(count);
    // document.getElementById("counter").innerText = `counter ${count}`;
  };

  return (
    <>
      <div style={{ display: "grid", flexDirection: "column", justifyItems: "center", alignContent: "center", height:"90vh"}}>
        <h1 id='counter'>Counter{count}</h1>
        <div style={
          {
            display:"flex",
            gap:"10px"
          }
        }>
        <button className="Btn-1" onClick={handleincre}>+</button>
        <button  disabled={count <= 0} className="Btn-2" onClick={handledecre}>-</button>
        </div>
      </div>
      <Useref/>
    </>
  )
};

export default App;