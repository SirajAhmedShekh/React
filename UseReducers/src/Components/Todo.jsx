// import { useRef, useState } from 'react';
// import { useReducer } from 'react';
// import { Reducer } from './Reducers';

import { useReducer, useRef } from "react"
import { Reducer } from "./Reducers";
import { InitialValue } from "./store";
import { ADD_TODO, DELETE_TODO, EDIT_TODO, CENCAL_TODO, CONFIRM_TODO } from "./Action";
import { Todo_List } from '../Components/Todo_List';

export const Todo = () => {

  const inputData = useRef(null);
  const [state, dispatch] = useReducer(Reducer, InitialValue);



  const handleTodo = () => {
    if (inputData.current.value === "") return;

    let todos = {
      id: Date.now(),
      todotext: inputData.current.value,
      isEdit: false,
      isComplete: false
    }

    dispatch({ type: ADD_TODO, payload: todos })

    inputData.current.value = "";
  }

  const handleEdit = (id) => {
    dispatch({ type: EDIT_TODO, payload: id });

  }

  const handleDelete = (id) => {
    dispatch({ type: DELETE_TODO, payload: id });
  }

  const handleConfirm = (...value) => {
    dispatch({ type: CONFIRM_TODO, payload: {id: value[0], upadateText: value[1]} })
    
  }

  const handleCencal = (id) => {
    dispatch({ type: CENCAL_TODO, payload: id })

  }

  
  return (
    <>
      <h1>Todo....</h1>
      <input type="text" name="todo_input" ref={inputData} />
      <button onClick={handleTodo}>Add todo</button>
      <Todo_List props={{ state, handleEdit, handleDelete, handleConfirm, handleCencal }} />
    </>
  )
};









// export const Todo = () => {

//   const [state, dispatch] = useReducer(Reducer, []);
//   const [text, setText] = useState("");
//   // console.log("🚀 ~ setText:", setText);
//   const saveValue = useRef(null);

//   const handleAdd = (e) => {
//     if (text) {
//       dispatch({ type: 'Addtodo', payload: text });
//     }
//     setText('');
//   }

//   const handleEdit = (id) => {
//     dispatch({ type: 'isEdit', payload: id });
//   }

//   const handleDelete = (id) => {
//     dispatch({ type: 'Deletetodo', payload: id })
//   }

//   const handleSave = (id) => {
// dispatch({ type: 'isEdit', payload: id });
//   }


//   const handleCencal = (id) => {
// dispatch({ type: 'Deletetodo', payload: id })
//   }




//   return (
//     <>
//       <h1>Todo App</h1>
//       <input type="text" value={text} onChange={(e) => setText(e.target.value)} placeholder='enter todo' />
//       <button onClick={handleAdd}>Add</button>

//       {
//         state?.map((el, id) => (
//           <div key={el.id}>
//             <p >{el.text}</p>
//             {el.isEdit ? (<>
//               <input type="text" ref={saveValue} defaultValue={el.id} />
//               <button onClick={() => handleSave(el.id)}>Save</button>
//               <button onClick={() => handleCencal(el.id)}>Cencal</button>
//             </>) : (<>
//               <button onClick={() => handleEdit(el.id)}>Edit</button>
//               <button onClick={() => handleDelete(el.id)}>Delete</button>
//             </>)
//             }
//           </div>
//         ))
//       }
//     </>
//   )
// };








