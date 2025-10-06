import React from "react"

export const ListTodo = ({ data, onDelete, onEdit }) => {


    return (
        <>
            {/* <h1>List Todo</h1> */}
            {
              data && data.map((el) => (
                    <div key={el.id}>
                        <p>{el.text}</p>
                        <button onClick={()=>onEdit(el.id)}>edit</button>
                        <button onClick={()=>onDelete(el.id)} >delete</button>
                    </div>
                ))
            }
        </>
    )

}