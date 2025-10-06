import React from "react";
import { ListTodo } from "./ListTodo";

export const AddTodo = () => {

    const [data, setData] = React.useState([]);
    const [text, setText] = React.useState('');
    const [editId, setEditId] = React.useState(null)

    const handleFunc = () => {
        if (text.trim() === "") return;
        let todo = {
            id: Date.now(),
            text,
        }
        setData([...data, todo])
        setText('');
    };

    const handleDelete = (id) => {
        const newData = data.filter(item => item.id !== id);
        setData(newData);
    };

    const handleEdit = (id) => {
        const toEdit = data.find(item => item.id == id)
            setText(toEdit.text)
            setEditId(id)
    };

    const handleSave = () => {
        if(editId === null) return ;
        const newData = data?.map(item => {
            if(item.id === editId){
                return { ...item, text };

            }
            return item ;
        });

         setData(newData);
        setText('');
        setEditId(null);
    };

    return (
        <>
            <h1>todo</h1>
            <input onChange={(e) => setText(e.target.value)} type="text" placeholder="enter todo" />
            {
                editId ? (<input onClick={handleSave} type="button" value="Save" />):
                (<input onClick={handleFunc} type="button" value="add todo" />)
            }
            <ListTodo data={data} onDelete={handleDelete} onEdit={handleEdit} />
        </>
    )
}