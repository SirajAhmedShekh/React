import { useState } from "react"
import PropTypes from 'prop-types';


export const CustomComponent = ({ fields, onSubmit, buttonText }) => {
    // console.log(props)
const [formData, setFormData] = useState(
    fields.reduce((acc, current) => {
        acc[current.name] = '';
        return acc;
},{})
);


const handleChange = (e) => {

    const {name, value } = e.target;
    setFormData((prev) => ({
        ...prev,
        [name]: value,
    }));
};

const handleSubmit = (e) => {
e.preventDefault()
onSubmit(formData);
};

return (
    <form id="form" onSubmit={handleSubmit}>
    {fields && fields.map((el, i) => (
        <div>
            <label htmlFor="el.name">{el.label}</label><br /><br /><br />
            <input 
            type={el.type} 
            name={el.name} 
            id={el.name}
            placeholder={el.placeholder}
            value={formData[el.name]}
            onChange={(e) => handleChange(e)}
            required={el.required}
            /><br /><br />
        </div>


    ))}
    <button type="submit">{buttonText}</button>
    </form>
)
};

CustomComponent.propTypes = {
field: PropTypes.arrayOf(
PropTypes.shape({
    name: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
      placeholder: PropTypes.string,
       label: PropTypes.string.isRequired,
        required: PropTypes.bool,
})
).isRequired,
onSubmit: PropTypes.func.isRequired,
buttonText: PropTypes.string.isRequired,
};




