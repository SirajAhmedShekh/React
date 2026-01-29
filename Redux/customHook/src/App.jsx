import { useState } from 'react'
import './App.css'
import { useLocalStorage } from './Hooks/useLocalStorage';
import { useToggle } from './Hooks/useToggle';

function App() {
    const [string, setString] = useState('');

    const [value, setValue] = useLocalStorage('name', [])

    const [toggle, setToggle] = useToggle()

  return (
    <>
    <input type="text" onChange={(e) => setString(e.target.value)}/>
    <button onClick={() => setValue(string)}>click</button>

      {/* <button onClick={() => setToggle(false)}>Off</button> */}
      {toggle && <h1>i am invoked </h1>}
      <button onClick={() => setToggle()}>On</button>
    </>
  );
}

export default App
