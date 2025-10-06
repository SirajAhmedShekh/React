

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

export const Reducer = (state, action) => {
    console.log(action.type);
    console.log(state);

    switch (action.type) {

        case 'Addtodo':
            return [
                ...state,
                { id: Date.now(), text: action.payload, completed: false, isEdit:false }
            ];

        // case 'Toggletodo':
        //     return state.map(todo =>
        //         todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo
        //     );

        // case 'Deletetodo':
        //     return state.filter(todo => todo.id !== action.payload);

        default:
            return state;
    }
};