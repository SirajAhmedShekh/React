import './App.css';
import { useState } from 'react';
import { Counter } from './components/Counter';
import { Dummy2 } from './components/Dummy';
// import { Dummy } from './components/Dummy';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>hello</h1>
     <Counter/>
    <Dummy2/>
    </>
  )
}

export default App
