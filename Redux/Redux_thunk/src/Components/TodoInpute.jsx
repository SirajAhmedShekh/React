import { useRef } from 'react'
import axios from "axios"

import {useDispatch} from "react-redux"
import{
  getApi,
  addTodosRequest,
  addTodosFailure,
  addTodosSuccess,
} from "../redux/Action"

export const TodosInpute = () => {
  const inputValue = useRef();


  // const data = useSelector((state) => state.todos );
  const dispatch = useDispatch();

  const addTodos = () => {
    dispatch(addTodosRequest);
    if (inputValue && inputValue.current.value.trim() !== "") {
      let data = {
        title: inputValue.current.value,
        status: false,
      };
      return axios 
      .post('http://localhost:8080/todo', data)
      .then ((res) => {
        dispatch(addTodosSuccess)
       return res;
    })
      
      .catch ((err) => {
        console.log(err)    
        dispatch(addTodosFailure)
      });
    }
  };


  const handleAdd = () => {
    addTodos().then(() => dispatch(getApi));
  }

  return (
  <>
  <input type="text" ref={inputValue}/>
  <button onClick={handleAdd}>Add</button>
  </>
  )
}

