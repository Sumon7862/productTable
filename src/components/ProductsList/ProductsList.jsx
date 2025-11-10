import React from 'react'
import './ProductList.css'
const ProductsList = ({ products, removeProduct }) => {
    return (
        <div className='overflow-auto'>
            {
                products.length >= 1
                &&
                <table className='w-full border border-slate-500 border-collapse text-center'>
                    <thead>
                        <tr>
                            <th className='py-1 px-2 border border-slate-500'>#</th>
                            <th className='py-1 px-2 border border-slate-500'>Product</th>
                            <th className='py-1 px-2 border border-slate-500'>Price</th>
                            <th className='py-1 px-2 border border-slate-500'>Category</th>
                            <th className='py-1 px-2 border border-slate-500'>Quantity</th>
                            <th className='py-1 px-2 border border-slate-500'>Actions</th>
                        </tr>
                    </thead>
                    <tbody className='productsTable'>
                        {
                            products.map((product, index) => (
                                <tr key={product.id}>
                                    <td className='py-1 px-2 border border-slate-500'> {index + 1} </td>
                                    <td className='py-1 px-2 border border-slate-500'> {product.name} </td>
                                    <td className='py-1 px-2 border border-slate-500'> {product.price} </td>
                                    <td className='py-1 px-2 border border-slate-500'> {product.category} </td>
                                    <td className='py-1 px-2 border border-slate-500'> {product.quantity} </td>
                                    <td className='py-1 px-2 border border-slate-500'> <button onClick={() => removeProduct(product)} className='cursor-pointer text-red-500'>Delete</button> </td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            }
        </div>
    )
}

export default ProductsList