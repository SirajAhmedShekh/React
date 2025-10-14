import { useRef } from "react"


export const ListTodo = ({ data, onDelete, onEdit, onSave, onCancle,setData }) => {


    const inputVal = useRef(null);

    const handleInput = (id) => {
        let texts = inputVal.current.value;
        onSave(id,texts)
        // console.log("🚀 ~ text:", texts);
    }

    return (
        <>
            {/* <h1>List Todo</h1> */}
            {
                data && data.map((el) => (
                    <div key={el.id}>
                        <p>{el.text}</p>

                        {el.setEditId ?
                            <>
                            {/* onChange={(e) => setData((prev) => prev.map((item) => item.id === el.id ? { ...item, text: e.target.value } : item))} */}
                                <input type="text" ref={inputVal} defaultValue={el.text} />
                                <button onClick={() => handleInput(el.id)}>Save</button>
                                <button onClick={() => onCancle(el.id)}>Cencal</button>

                            </>
                            :
                            <>
                                <button onClick={() => onEdit(el.id)}>edit</button>
                                <button onClick={() => onDelete(el.id)} >delete</button>

                            </>
                        }


                    </div>
                ))
            }
        </>
    )

}