// import { useState } from 'react'
// import { useLocalStorage } from './Hooks/useLocalStorage';
// import { useToggle } from './Hooks/useToggle';
import './App.css'
import { useFetch } from './Hooks/useFetch';

function App() {
    // const [string, setString] = useState('');

    // const [value, setValue] = useLocalStorage('name', [])

    // const [toggle, setToggle] = useToggle()
    
    const {data} = useFetch('https://fakestoreapi.com/products');
    console.log("🚀 ~ data:", data);

  return (
    <>
      <div>
        {data?.map((el,i)=>(
          <div key={i}>
          <p>{el.title}</p>
          <img src={el.image} />
          </div>

        ))}
      </div>


    {/* <input type="text" onChange={(e) => setString(e.target.value)}/>
    <button onClick={() => setValue(string)}>click</button> */}

      {/* <button onClick={() => setToggle(false)}>Off</button> */}
      {/* {toggle && <h1>i am invoked </h1>}
      <button onClick={() => setToggle()}>On</button> */}

    </>
  );
}

export default App
