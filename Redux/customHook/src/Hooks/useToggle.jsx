import { useState } from "react";

export const useToggle = (incomeVal) => {
    const [value, setValue] = useState(incomeVal);
    console.log("🚀 ~ value:", value);

    function toggleValue (val) {
        if (typeof val !== 'boolean'){
            setValue(!val);
        }else{

            setValue(val);
        }
    }
    return [value, toggleValue];
}