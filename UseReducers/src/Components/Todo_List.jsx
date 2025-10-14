import { useRef } from "react";


export const Todo_List = (props) => {

  const { state, handleDelete, handleEdit, handleConfirm, handleCencal } = props.props;

  const confirmVal = useRef(null);
  

  return (
    <>
      <h1>todo list</h1>
      {
        state.map((el) => (
          <div key={el.id}>           
            {
              el.isEdit ? (<>
                <input type="text" defaultValue={el.todotext}  ref={confirmVal}/>
                <button onClick={()=>handleConfirm(el.id, confirmVal.current.value)}>Confirm</button>
                <button onClick={()=>handleCencal(el.id)}>Cencal</button>
              </>) :
                (<>
                <p>{el.todotext}</p>
                  <button onClick={() => handleEdit(el.id)}>Edit</button>
                  <button onClick={() => handleDelete(el.id)}>Delete</button>
                </>)


            }
          </div>

        ))
      }
    </>
  )
}
