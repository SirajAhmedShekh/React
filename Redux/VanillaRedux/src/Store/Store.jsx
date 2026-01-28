import {legacy_createStore} from "redux";
import { CounterReducer } from '../Reducers/Reducers';
import * as type from "../Reducers/Action"

export const myStore = legacy_createStore(CounterReducer, {count:10});

export const newReducer = (state = {count:100}, action) => {  // only state replace this (state = {count:100})
    // if(action.type.startWith("@@redux/REPLACE")){
    //     return {count:100}
    // }
    // console.log("action", action);
    
    switch(action.type) {

        case type.DOUBLE:
            return {
                ...state,
                count: state.count*2,
            };

        case type.INCREMENT:
            return {
                ...state,
                count: state.count+1,
            };

            case type.DECREMENT:
            return {
                ...state,
                count: state.count-1,
            };

            default:
                state
        }
    };

    setTimeout(() => {
        console.log("this is the invocation of my newReducer");
        myStore.replaceReducer(newReducer);
        myStore.dispatch({type: type.DOUBLE });
        console.log("Reducer Updated With Double");   
    },5000);   

    const observer = myStore['@@observable']();

    const observable = {
        next: (state)=>
            console.log(
                'this is observable state frome the function of obsorvable method: ',
                state
            ),
    }
    observer.subscribe(observable);