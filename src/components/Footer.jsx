import React from 'react'
import { APP_STORE_IMG_URL, PLAY_STORE_IMG_URL } from '../utils/app.constant'

const Footer = () => {
  return (
    <div className='flex flex-col mt-16 bg-black text-white p-20 md:px-36'>
        <div className='flex flex-col gap-3'>
            <h2 className='text-lg font-bold'>ShopEase</h2>
            <a href="" className='text-sm hover:underline cursor-pointer'>Visit help center</a>
        </div>

        <div className='flex mt-8 gap-2 justify-between flex-wrap'>
            <div className='flex flex-col gap-3'>
                <h2 className='text-lg font-medium'>Company</h2>
                <ul className='text-sm flex flex-col gap-2 text-slate-100 mt-2'>
                    <li>About Us</li>
                    <li>Our Offerings</li>
                    <li>Newsroom</li>
                    <li>Investors</li>
                </ul>
            </div>

            <div className='flex flex-col gap-3'>
                <h2 className='text-lg font-medium'>Quick Links</h2>
                <ul className='text-sm flex flex-col gap-2 text-slate-100 mt-2'>
                    <li>Home</li>
                    <li>shop</li>
                    <li>Best Sellers</li>
                    <li>Deals</li>
                </ul>
            </div>


            <div className='flex flex-col gap-3'>
                <h2 className='text-lg font-medium'>Support</h2>
                <ul className='text-sm flex flex-col gap-2 text-slate-100 mt-2'>
                    <li>FAQs</li>
                    <li>Shipping & delivery</li>
                    <li>Returns & Refund</li>
                    <li>Privacy Policy</li>
                </ul>
            </div>

            <div className='flex flex-col gap-3'>
                <h2 className='text-lg font-medium'>Follow us</h2>
                <ul className='text-sm flex flex-col gap-2 text-slate-100 mt-2'>
                    <li>Facebook</li>
                    <li>Twitter / X</li>
                    <li>Instagram</li>
                    <li>LinkedIn</li>
                </ul>
            </div>

        </div>

        <div className='mt-8 flex gap-2 items-center justify-start'>
            <img src={APP_STORE_IMG_URL} alt="app store" srcset="" className='w-28 h-28' />
            <img src={PLAY_STORE_IMG_URL} alt="play store" srcset="" className='w-28 h-28'/>
        </div>

        <div>
            <p>&copy; 2025 ShopEase Technologies.in</p>
        </div>

    </div>
  )
}

export default Footer