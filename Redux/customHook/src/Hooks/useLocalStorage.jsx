import React, { useEffect, useState } from 'react'
import { InitialValue } from './../../../../UseReducers/src/Components/store';

export const useLocalStorage = (key, InitialValue) => {

const [value, setValue] = useState(() => {
    
    const saveData = localStorage.getItem(key);
    return saveData ? JSON.parse(saveData) : InitialValue;
});

    useEffect(() => {
        localStorage.setItem(key, JSON.stringify(value));
    }, [key, value]);

    return [value, setValue]
}
