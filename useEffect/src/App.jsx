
import React from 'react';
import './App.css'

export const App = () => {
const [count, setCount] = React.useState(0);
const [count2, setCount2] = React.useState(10);

React.useEffect(()=>{
  console.log('always run',count);
  
});
React.useEffect(()=>{
  console.log('have empty dependency', count2);
  
}, []);

React.useEffect(()=>{
  console.log('have some dependency', count2);
  
}, [count2]);



return (
  <>
  <h1>count_1</h1>
  <h1>count_2</h1>
  <button onClick={()=>setCount((prev) => prev - 1)}>-</button>
  <button onClick={()=>setCount((prev) => prev + 1)}>+</button>
  <button onClick={()=>setCount2((prev) => prev - 1)}>count2 decrement</button>
  <button onClick={()=>setCount2((prev) => prev + 1)}>count2 increment</button>
  </>
);
};


export default App
