// import { useRef } from "react"

// export const AddTodo = () => {

// const data = useRef(null);

// const hendleTodo = () => {

// if(data.current.value.trim() === "")  return ;

// let todo = {
// id: Date.now(),
// todo:data.current.value,
// isEdits:false,
// isComplete: false
// };

// sessionStorage.setItem("todo", JSON.stringify(todo));

// };


// return (

// <>
// <h1>Todo</h1>
// <input type="text" placeholder="enter the todo..."  ref={data}/>
// <button onClick={hendleTodo}>Add</button>
// </>

// )

// }