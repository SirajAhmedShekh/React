
// ===counter code===

// export const Reducer = (state, action) => {

//     switch (action.type) {

//         case 'INCREMENT':
//             return { count: state.count + 1 };

//         case 'DECREMENT':
//             return { count: state.count - 1 };

//         case 'RESET':
//             return { count: 0 };

//         case 'IncrementByValue':
//             return { count: state.count + action.payload };

//         case 'DecrementByValue':
//             return { count: state.count - action.payload }

//         default:
//             return state;
//     }
// };

// === todo code ====

import { ADD_TODO, DELETE_TODO, EDIT_TODO, CENCAL_TODO, CONFIRM_TODO } from "./Action";

export const Reducer = (state, action) => {
    console.log("🚀 ~ action:", action.payload);

    switch (action.type) {

        case ADD_TODO:
            return [...state, action.payload];

        case EDIT_TODO:
            return state.map((todo) => todo.id === action.payload ? { ...todo, isEdit: true } : todo);

        case DELETE_TODO:
            return state.filter((todo) => todo.id !== action.payload);

        case CONFIRM_TODO:
            return state.map((todo) => todo.id === action.payload.id? {
                ...todo, isEdit: false, todotext:action.payload.upadateText
            } : todo);

        case CENCAL_TODO:
           return state.map((todo) => todo.id === action.payload ? { ...todo, isEdit: false } : todo);

        default:
            return state;
    }   
};      

// ==== login code ====

export const Reducer2 = (state,action) => {

    switch(action.type){
        case 'SUCCESS':
            return {...state, username:"", password:"", islogin:true}

            case 'USERNAME':
            return {...state, username:action.value}

            case 'PASSWORD':
            return {...state, password:action.value}

            default:
              return state

    }

};




