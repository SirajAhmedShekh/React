import * as types from "./Action"


const initialValue = {count:0};


export const myOwnReducer = (state=initialValue,{type,payload}) => {

    switch (type) {
        case types.INCREMENT:
        return {
            ...state,
            count: state.count + 1,
        }

         case types.DECREMENT:
        return {
            ...state,
            count: state.count - 1,
        }

         case types.INCREMENTBYVALUE:
        return {
            ...state,
            count: state.count + 5,
        }
            
        case types.DECREMENTBYVALUE:
        return {
            ...state,
            count: state.count - 5,
        }


        default:
         return state
    }
}