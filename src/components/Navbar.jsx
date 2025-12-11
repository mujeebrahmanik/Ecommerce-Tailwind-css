import React from 'react'
import CartIcon from '/assets/cart-icon.svg'

const Navbar = () => {
  return (
    <div className='bg-black text-white flex justify-between py-4 px-16'>
        <div className='flex items-center justify-center gap-5'>
            <a href="" className='text-lg font-bold cursor-pointer'>ShopEase</a>
            <a href="" className='text-sm hover:underline cursor-pointer'>Shop</a>
            <a href="" className='text-sm hover:underline cursor-pointer'>Best Sellers</a>
            <a href="" className='text-sm hover:underline cursor-ponter'>Deals</a>
        </div>

        <div className='md:flex justify-center items-center gap-5 hidden'>
            <div className='flex gap-1 items-center justify-center'>
                <img src={CartIcon} alt="cart icon" />
                <a href="" className='text-sm hover:underline cursor-pointer'>Cart</a>
            </div>

                <a href="" className='text-sm hover:underline cursor-pointer'>Help</a>
                <a href="" className='text-sm hover:underline cursor-pointer'>Login</a>
                <a href="" className='text-sm text-black cursor-pointer bg-white rounded-full py-2 px-3 hover:bg-slate-500 font-medium'>Sign Up</a>
            
        </div>
    </div>
  )
}

export default Navbar