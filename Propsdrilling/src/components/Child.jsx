import React from "react";

// export const Child = ({counts}) => {

//     return (
//         <>npm
//         <h1>child {counts}</h1>
//         </>
//     )
// }

export const Child = (props)=>{

return (
    <>
    <h1>child{props.counts.count}</h1>
    <button onClick={props.counts.hendleInc}>+</button>
    <button onClick={props.counts.hendleDec}>-</button>
    </>
)
}