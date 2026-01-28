import React from 'react'
// import axios from "axios";
import { TodosInpute } from "./TodoInpute";
import { getApi } from '../redux/Action';
 import {shallowEqual,useSelector, useDispatch} from "react-redux"

export const Todos = () => {
 const { todo, isLoading, isError } =useSelector((state) => {
  return {
      todo: state.todos,
      isLoading: state.isLoading,
      isError: state.isError,
  }
 }, shallowEqual);

 const dispatch = useDispatch();

    React.useEffect (() => {
      dispatch(getApi)
    }, []);
    

  return (
    <>
    <div>Todos</div>
    <TodosInpute />
    {todo?.map((el)=>(
      <p key={el.id}>
        {el.title} - {el.status ? "true" : "false"}
      </p>

    ))}

    {isLoading && <h1>Loading....</h1>}
    {isError && <h1>something went wrong....</h1>}
    </>
  );
};
