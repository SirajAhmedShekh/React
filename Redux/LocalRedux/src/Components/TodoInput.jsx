import React, { useRef } from 'react'
import { useDispatch} from 'react-redux'
import {addTodo} from '../Reducer/Todos/Action'
import {getLogin} from '../Auth/Action'


export const TodoInput = () => {

  const dispatch = useDispatch();
  const inputData = useRef(null)

const handleAdd = () => {
  const valueText= inputData.current.value;

  dispatch(addTodo(valueText))

  inputData.current.value="";
}

const handleLogout = () => {
  dispatch(getLogin());
}

  return (
    <>
    <button onClick={handleLogout}>Logout</button>
    <div className='todo-input'>
    <h1>Todo</h1>
    <input type="text" ref={inputData}/>
    <button onClick={handleAdd}>Add</button>
    </div>
    </>
  )
}

