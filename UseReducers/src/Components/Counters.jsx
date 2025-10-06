import { useReducer, useState } from 'react';
import { Reducer } from './Reducers';
import {
    Increment,
    Decrement,
    Reset,
    IncrementByValue,
    DecrementByValue
} from './Action';

const initialstate ={count:0};

export const Counters = () => {

    const [state, dispatch] = useReducer(Reducer, initialstate);
    const [data, setData] = useState("");


    return (
        <>
            <h1>Counter {state.count}</h1>
            <input type="number" onChange={(e)=> setData(Number(e.target.value))} />
            <button onClick={() => dispatch(Increment)}>Increment</button>
            <button disabled={state.count === 0} onClick={() => dispatch(Decrement)}>Decrement</button>
            <button onClick={() => dispatch(Reset)}>Reset</button>

            <button onClick={()=>dispatch(IncrementByValue(data? data:5))}>Increment by vlue</button>
            <button disabled={state.count === 0} onClick={()=>dispatch(DecrementByValue(data? data:5))}>Decrement by value</button>
        </>
    )
}
