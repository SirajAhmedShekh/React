import { CustomComponent } from './CustomComponent'

export const Form = () => {


    const fields = [
        {
            name: "username",
            placeholder: "enter your username",
            type: "text",
            label: "username",
            required: true
        },
        {
            name: "email",
            placeholder: "enter your email",
            type: "email",
            label: "email",
            required: true
        },
        {
            name: "password",
            placeholder: "enter your password",
            type: "password",
            label: "password",
            required: true
        },
        {
            name: "confirmpassword",
            placeholder: "enter your ConfirmPassword",
            type: "password",
            label: "confirmpassword",
            required: true
        },
        {
            name: "phone",
            placeholder: "enter your phone",
            type: "tel",
            label: "phone",
            required: true
        },
    ];

    const handleFormSubmit = (data) => {
console.log(data);

    }


    return (
        <>
        <h1>React form with Props Validation</h1>
            <CustomComponent 
            fields={fields}
            onSubmit = {handleFormSubmit}
            buttonText = "Register"
            />
        </>
    )
}
