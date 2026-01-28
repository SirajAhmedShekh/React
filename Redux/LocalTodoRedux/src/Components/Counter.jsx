import react from "react"
import { useSelector, useDispatch } from "react-redux"

import * as types from "../Reducer/Counts/Action"

export const Counter = () => {
  const dispatch = useDispatch();
  const value = useSelector((state) => state.Counts.count);
  // console.log("🚀 ~ value:", value);

  const handleInc = () => {
    dispatch({ type: types.INCREMENT });
  };

  const handleDec = () => {
    dispatch({ type: types.DECREMENT });
  };

  const handleIncValue = () => {

    dispatch({type: types.INCREMENTBYVALUE})
  }
  
  const handleDecValue = () => {
    
    dispatch({type: types.DECREMENTBYVALUE})
  }

  return (
    <>
      <h1>Counter {value}</h1>
      <button onClick={handleInc}>Increment</button>
      <button onClick={handleDec}>Decrement</button>
      <button onClick={handleIncValue}>Increment by value</button>
      <button onClick={handleDecValue}>Decrement by value</button>
    </>
  );
};


