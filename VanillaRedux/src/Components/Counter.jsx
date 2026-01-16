import React from "react";
import { myStore } from "../Store/Store";
import * as type from "../Reducers/Action"

export const Counter = () => {

    console.log("My Store", myStore);
    console.log("Current state", myStore.getState());
    

    const {getState, dispatch, subscribe} = myStore;

    const [count,setCount] = React.useState(0);

    subscribe(()=>{
        setCount((prev)=> prev+1)
    })

    return (
        <>
        <h1>Counter {getState().count}</h1>
        {/* <h1>Counter{count}</h1> */}
        <button onClick={()=> dispatch({type:type.INCREMENT})}>Increment</button>
        <button onClick={()=> dispatch({type:type.DECREMENT})}>Decrement</button>
        <button onClick={()=> dispatch({type:type.DOUBLE})}>Double</button>
        </>
    )

};


