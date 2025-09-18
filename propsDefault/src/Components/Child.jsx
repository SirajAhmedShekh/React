import React from "react"

export const Card = ({
    name = 'not provide',
    age = 'not given',
    email = 'not specify',
}) => {

    return (
        <>
            <div style={{

            }}>

                <h1>name: {name}</h1>
                <h4>email: {email}</h4>
                <h5>age: {age}</h5>
            </div>
        </>
    )
}