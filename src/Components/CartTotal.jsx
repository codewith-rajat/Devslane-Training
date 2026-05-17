import React, { useEffect, useState } from 'react';
import { getProductData } from './api';

function CartTotal({cartData}){

    const[items,setItems] = useState([]);
    const [loading,setLoading] = useState(true);
    
    useEffect(()=>{
        const ids = Object.keys(cartData);
        const promises = ids.map(id=>getProductData(id));
        Promise.all(promises).then(products=>{
            setItems(products);
            setLoading(false);
        })
    },[cartData]);

    function totalAmount(){
        return items.reduce((total,item)=>{
            const quantity = cartData[item.id] || 0;
            return total + quantity * item.price;
        },0).toFixed(2);
    }

    return <div className='border-2 border-gray-300 font-medium'>
    <div className='border-2 border-gray-300 font-medium px-2 py-2'>
        Cart Totals
    </div>
    <div className='border-2 border-gray-300 font-medium px-2 py-2 flex justify-between'>
        Sub Total: 
        <p>${(totalAmount())}</p>
    </div>
    <div className='border-2 border-gray-300 font-medium px-2 py-2 flex justify-between'>
        Total:
        <p>${(totalAmount())}</p>
    </div>
    <div className='p-4'>
        <button className='bg-red-500 text-white px-8 py-2 rounded-md'>PROCEED TO CHECKOUT</button>
    </div>
    </div>
}

export default CartTotal