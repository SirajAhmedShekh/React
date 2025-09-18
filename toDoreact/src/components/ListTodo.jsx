import React from "react";

export const ListTodo = ({props}) => {



return (
    <>
    <h1>List Todo</h1>
    {
        props.map((el,i) => (
            <div key={i}>
            <p>{el.text}</p>
            <button>edit</button>
            <button>delete</button>
            </div>
        ))
    }
    </>
)

}