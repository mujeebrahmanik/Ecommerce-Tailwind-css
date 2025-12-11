import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Product_Url } from '../utils/app.constant';

const Products = () => {
    const [product,setProduct]=useState([]);

    const fetchProducts=async ()=> {
        const Response = await axios.get(Product_Url);
        setProduct(Response.data.products)
    }

    useEffect(()=>{
        fetchProducts()
    },[])
  return (
    <div className='flex flex-col w-[80%] m-auto mt-28'>
        <h2 className="text-4xl font-bold">Top Products</h2>
        <div className='flex gap-8 mt-10 overflow-x-scroll no-scrollbar'>
            {product.map((p,index)=>
                <>
                    <div key={index} className='max-w-70 min-w-70 h-80 flex flex-col bg-slate-100 items-center justify-center whitespace-nowrap'>
                        <img src={p.thumbnail} alt={p.title} srcset="" className='w-full h-[80%] object-fit'/>
                        <h5 className='text-pretty text-center'>{p.title}</h5>
                        <h6 className='font-medium'>{p.price}</h6>

                    </div>
                </>
            )}
        </div>
    </div>
  )
}

export default Products