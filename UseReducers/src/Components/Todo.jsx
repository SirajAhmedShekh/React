import { useState } from 'react';
import { useReducer } from 'react';
import { Reducer } from './Reducers';


export const Todo = () => {

    const [state, dispatch] = useReducer(Reducer,[]);
    const [text, setText] = useState("");
    const handleAdd = (e) => {
      e.preventDefault()
      if(text){
        dispatch({type: 'Addtodo', payload:text});
      }
      setText('');

    }


  return (
    <>
    <h1>Todo App</h1>
    <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder='enter todo'/>
    <button onClick={handleAdd}>Add</button>
    
    <ul>
    {
      state?.map((el,id) =>{
        <li key={el.id}>{el.text}</li>
      })
    }
    </ul>
    </>
  )
};


