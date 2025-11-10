import React, { useState } from 'react'
import ProductFrom from '../ProductFrom/ProductFrom'
import Container from '../Container/Container'
import ProductsList from '../ProductsList/ProductsList';

const ProductDasboard = () => {
    const localData = JSON.parse(localStorage.getItem('products'));
    const [products, setProducts] = useState(localData || []);
    const addProduct = (product) => {
        setProducts((prev) => [...prev, product]);
    }
    localStorage.setItem('products', JSON.stringify(products));
    const removeProduct = (product) => {
        const index = products.findIndex(item => item.id === product.id);
        products.splice(index, 1);
        setProducts([...products]);
    }
    return (
        <div className='bg-slate-900 min-h-screen text-slate-100'>
            <Container>
                <ProductFrom addProduct={addProduct} />
                <ProductsList products={products} removeProduct={removeProduct} />
            </Container>
        </div>
    )
}

export default ProductDasboard