
// import { CreateContexts } from "../context/ContextProvider";


// export const Counter = () => {
    
    //     const {count, setCount } = useContext(CreateContexts);
    
    // return (
        //     <>
        //     <h1>count {count}</h1>
        //     <button onClick={() => setCount((prev) => prev + 1)}>+</button>
//     <button onClick={() => setCount((prev) => prev - 1)}>-</button>
//     </>
// )
// }




import { useContext } from "react";
import { ContextCreate } from "../context/ContextProvider";

export const Counter = () => {

    const {count, setCount} = useContext(ContextCreate)

    const handleInc = () => {

        setCount((prev) => prev + 1);
        
    };

    const handleDec = () => {
        
        if(count == 0) return;
            setCount((prev) => prev - 1)

    };


return (
    <>
    <h1>counter {count}</h1>
    <button onClick= {handleInc}>Increment</button>
    <button onClick= {handleDec}>Decrement</button>
    </>
)
}

