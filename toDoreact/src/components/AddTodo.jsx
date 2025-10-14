import React from "react";
import { ListTodo } from "./ListTodo";

export const AddTodo = () => {

    const [data, setData] = React.useState([]);
    const [text, setText] = React.useState('');
    const [editId, setEditId] = React.useState(null)

    const handleAdd = () => {
        if (text.trim() === "") return;
        let todo = {
            id: Date.now(),
            text,
            setEditId : false
        }
        setData([...data, todo])
        setText('');
    };

    const handleDelete = (id) => {
        const newData = data.filter(item => item.id !== id);
        setData(newData);
    };

    const handleEdit = (id) => {
        const editItem = data.map((e)=> {
            if(e.id === id){
                return {...e, setEditId : !e.setEditId}
            }
            return e;
        })
        setData(editItem)
    };

    const handleSave = (updatedData) => {
        if (editId === null) return;
        const newData = data?.map(item => {
            if (item.id === editId) {
                return { ...item, text:updatedData };
            }
            return item;
        });

        setData(newData);
        setText('');
        setEditId(null);
    };

    const hendleCancle = () => {
        
    }

    return (
        <>
            <h1>todo</h1>
            <input onChange={(e) => setText(e.target.value)} type="text" value={text} placeholder="enter todo" />
            {/* {
                editId ? (<>
                <input onClick={handleSave} type="button" value="Save" />
                    <input onClick={hendleCancle} type="button" value="Cencle" />
                </>
                ) :
            } */}
            <input onClick={handleAdd} type="button" value="add todo" />
            <ListTodo data={data} setData={setData} onDelete={handleDelete} onEdit={handleEdit} onSave={handleSave} onCancle={hendleCancle}/>
        </>
    )
}