import { useRef } from 'react'
import { nanoid } from 'nanoid'
import axios from 'axios';
import { ListTodo } from './ListTodo';
import { useState } from 'react';

export const Todo = () => {
  const [count, setCount] = useState(0)
  let api = 'https://api-database-1.onrender.com/ToDo';

  const dataRef = useRef(null);

  const handleClick = async () => {

    const values = dataRef.current.value;

    let objectData = {
      id: nanoid(),
      todo: values,
      isEdit: false,
      isCompleted: false
    }

    try {
      let res = await axios.post(api, objectData)
      // console.log(res);
      setCount((prev) => prev + 1)

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <h1>Todo</h1>
      <input type="text" placeholder='Add todo....' ref={dataRef} />
      <input type="button" value='add todo' onClick={handleClick} />
      <ListTodo props={count} />
    </>
  )
}
