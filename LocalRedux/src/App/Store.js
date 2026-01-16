import {combineReducers, legacy_createStore} from "redux"
import {myOwnReducer} from "../Reducer/Counts/Reducer"
import {todoReducer} from '../Reducer/Todos/Reducer'
import{authReducer} from "../Auth/Reducer"


const terminalReducer = combineReducers({
    todos: todoReducer,
    Counts: myOwnReducer,
    auths: authReducer,

})

export const myOwnStore = legacy_createStore(
    terminalReducer,
    window._REDUX_DEVTOOLS_EXTENSION_ && window._REDUX_DEVTOOLS_EXTENSION_()
);