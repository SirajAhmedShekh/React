import * as types from "../redux/ActionType"
import axios from "axios"
// import { useDispatch } from 'react-redux';

const getTodosRequest = (payload) => {
    return { type: types.GET_TODOS_REQUEST, payload }
}
const getTodosSuccess = (payload) => {
    return { type: types.GET_TODOS_SUCCESS, payload }
}
const getTodosFailure = (payload) => {
    return { type: types.GET_TODOS_FAILURE, payload }
}

const getApi = (dispatch) => {
    dispatch(getTodosRequest);
      axios 
      .get('http://localhost:8080/todo')
      .then((res) => dispatch(getTodosSuccess(res.data)))
      .catch((err) =>{ 
        dispatch(getTodosFailure)
        console.log(err)
      })
    }



const addTodosRequest = () => {
    return { type: types.ADD_TODOS_REQUEST}
}
const addTodosSuccess = (payload) => {
    return { type: types.ADD_TODOS_SUCCESS, payload }
}
const addTodosFailure = (payload) => {
    return { type: types.ADD_TODOS_FAILURE, payload }
}


export {
    getTodosRequest,
    getTodosSuccess, 
    getTodosFailure, 
    addTodosRequest, 
    addTodosSuccess, 
    addTodosFailure,
    getApi
};