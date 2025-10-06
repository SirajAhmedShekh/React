// import './App.css'
import {useToggle} from './Hooks/useToggle';
import {useFetch} from './Hooks/useFetch';

function App() {
  
  // ===useToggle start===

const [value, toggleValue] = useToggle(true)

   const [data, toggleData] = useToggle(true);

   // ===useFetch start===

   const BASE_URL = `https://jsonplaceholder.typicode.com/posts`;

  const { datas, error, loading } = useFetch(BASE_URL);

  return (
    <>
           {/* ===useToggle start=== */} 

    <button onClick={toggleValue}>Toggle Heading</button>
      <button onClick={() => toggleValue(false)}>Hide Heading</button>
      <button onClick={() => toggleValue(true)}>Show Heading</button>

      {
        value ? <h1>custom hooks</h1> : null
      }
      <hr />

      <button onClick={toggleData}>Toggle Heading</button>
      <button onClick={() => toggleData(false)}>Hide Heading</button>
      <button onClick={() => toggleData(true)}>Show Heading</button>
      {
        data ? <h1>second hooks data</h1> : null
      }

      <hr />
       {/* ===useFetch start=== */}

      <div className="fetch">
        <h1>custom react hook [data fetching]</h1>
        {loading && <h3>loading...</h3>}
        {error && <h3>Error: Somthing went wrong...</h3>}
        {datas.length}
        <pre>
          {
            JSON.stringify(datas, null, 2)
          }
        </pre>
      </div>
    </>
  )
}

export default App
