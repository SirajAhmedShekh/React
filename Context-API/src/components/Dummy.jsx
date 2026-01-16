
// import { useContext } from 'react'
// import { CreateContexts } from '../context/ContextProvider'


// export const Dummy = () => {

// const {count} = useContext(CreateContexts)


//   return (
//     <>
//     <h1>Dummy{count}</h1>

//     </>

//   )
// }





import { useContext } from "react"
import { ContextCreate } from "../context/ContextProvider"

export const Dummy2 = () => {

    const { dummy, setDummy } = useContext(ContextCreate)

    const dummyInc = () => {
        
        setDummy((prev) => prev + 5)

    }

    const dummyDec = () => {

        if(dummy == 0) return;
        
         setDummy((prev) => prev - 5)

    }

    return (
        <>
            <h1>Dummy {dummy}</h1>
            <button onClick={dummyInc}>Increment</button>
            <button onClick={dummyDec}>Decrement</button>

        </>
    )
}
