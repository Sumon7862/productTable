import React, { useState } from 'react'

const useInputField = (defaultVale) => {
    const [field, setField] = useState(defaultVale);
    const fieldOnchange = (event) => {
        setField(event.target.value);
    }
    const resetField = ()=>{
        setField('');
    }
    return [field, fieldOnchange,resetField];
}

export default useInputField;