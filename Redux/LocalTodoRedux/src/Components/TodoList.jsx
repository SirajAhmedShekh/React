import { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import * as types from '../Reducer/Todos/Action'


export const TodoList = () => {

  const dispatch = useDispatch();

  const value = useSelector((xyz) => {
    return xyz.todos.todo
  })

  const confirmVal = useRef(null);

  const handleEdit = (id) => {
    dispatch({ type: types.EDITTODOS, payload: id })

  }

  const handleDelete = (id) => {
    dispatch({ type: types.DELETETODOS, payload: id })

  }

  const handleConfirm = (id) => {
    dispatch({ type: types.CONFIRMTODOS, payload: { id: id, upadateText: confirmVal.current.value } })
  }


  const handleCencal = (id) => {
    dispatch({ type: types.CENCALTODOS, payload: id })
  }


  return (
    <>
      <div className='todo-list-contaner'>
    <h1>Fake token</h1>
        <h3>{value.token}</h3>
        <h1>Todo List</h1>
        {value?.map((el) => {
          return (
            <div key={el.id} className='list-div'>
              <input className='checkbox-input' type="checkbox" />
              <h3>{el.id}</h3>
              <h4>{el.text}</h4>
              {
                el.isEdit ? (<>
                  <input className='text-input' type="text" defaultValue={el.text} ref={confirmVal} />
                  <button className='btn-1' onClick={() => handleConfirm(el.id)}>Confirm</button>
                  <button className='btn-2' onClick={() => handleCencal(el.id)}>Cencal</button>
                </>)
                  :
                  (<>
                    <div>
                      <button className='btn-1' onClick={() => handleEdit(el.id)}>Edit</button>
                      <button className='btn-2' onClick={() => handleDelete(el.id)}>Delete</button>
                    </div>
                  </>)
              }
            </div>
          )
        })}
      </div>
    </>
  );
};
