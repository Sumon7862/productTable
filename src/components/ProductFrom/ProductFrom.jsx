import { useRef, useState } from "react";
import useInputField from "../../customHooks/useInputField/useInputField";
import { nanoid } from "nanoid";

const ProductFrom = ({ addProduct }) => {
    const [name, setName, resetName] = useInputField('');
    const [price, setPrice, resetPrice] = useInputField('');
    const [category, setCategory, resetCategory] = useInputField('');
    const [quantity, setQuantity, resetQuantity] = useInputField('');
    const [error, setError] = useState('');
    const handleFrom = (event) => {
        event.preventDefault();
        if (isNaN(price)||price<1) {
            setError('Please input valid price');
            return;
        } else{
            setError('')
        }
        if (isNaN(quantity)||price<1) {
            setError('Please input valid quantity');
            return;
        } else{
            setError('')
        }
        const newProduct = { name, price, category, quantity, id: nanoid() };
        addProduct(newProduct);
        resetName(); 
        resetPrice(); 
        resetCategory(); 
        resetQuantity();
    }
    return (
        <div className='py-5'>
            <form onSubmit={handleFrom} className='max-w-lg w-full mx-auto space-y-2'>

                <input type="text" name="name" value={name} onChange={setName} placeholder='Product Name' className='bg-slate-800 w-full rounded-md py-2 px-5 outline-0 border border-slate-500' required/>

                <input type="text" name="price" value={price} onChange={setPrice} placeholder='Product Price' className='bg-slate-800 w-full rounded-md py-2 px-5 outline-0 border border-slate-500' required/>

                <input type="text" name="price" value={category} onChange={setCategory} placeholder='Category' className='bg-slate-800 w-full rounded-md py-2 px-5 outline-0 border border-slate-500' required/>

                <input type="text" name="price" value={quantity} onChange={setQuantity} placeholder='Quantity' className='bg-slate-800 w-full rounded-md py-2 px-5 outline-0 border border-slate-500' />

                <input type="submit" value="Submit" className='bg-slate-100 w-full text-slate-900 rounded-md border border-slate-500 py-2 cursor-pointer font-medium duration-300 hover:bg-slate-800 hover:text-slate-100' required/>

            </form>
            <p className="text-center mt-2 text-red-500">{error}</p>
        </div>
    )
}

export default ProductFrom;