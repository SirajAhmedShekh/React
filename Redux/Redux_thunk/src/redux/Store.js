import {applyMiddleware, legacy_createStore, compose} from "redux"
import {thunk} from "redux-thunk"

import {todoReducer} from "./Reducer"


// const customMiddleware = (store) => (next) => (action) => {
//     return typeof action == 'function' ? action(store.dispatch) :
//     next(action);   
// }


const composeEnhancers =  
(typeof window !== 'undefined' && window._REDUX_DEVTOOLS_EXTENSION_COMPOSE_) || compose;

const enhancer = composeEnhancers(applyMiddleware(thunk));

export const myStore = legacy_createStore(todoReducer, 
    // applyMiddleware(customMiddleware)
    enhancer,
);

