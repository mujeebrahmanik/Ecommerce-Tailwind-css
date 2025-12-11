import React from 'react'
import HeroImage from '/assets/hero-image.png'

const HeroSection = () => {
  return (
    <div className='flex justify-center items-center gap-8 w-[82%] m-auto mt-28 flex-wrap lg:gap-0 lg:justify-between lg:flex-nowrap'>
        <div className='flex flex-col gap-4 w-full'>
            <h2 className='text-4xl font-medium'>Shop Smarter.Shop Better</h2>
            <p className='w-full lg:w-xl'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nesciunt assumenda, laboriosam a ab in
            commodi mollitia quae officiis.</p>

            <div className='flex gap-2 mt-8'>
                <button className='bg-black font-medium text-white rouned-sm text-sm py-2 px-4 rounded-sm hover:bg-slate-200 cursor-pointer hover:text-black'>Shop Now</button>
                <button className='bg-black font-medium text-white rouned-sm text-sm py-2 px-4 rounded-sm hover:bg-slate-200 cursor-pointer hover:text-black'>Explore Deals</button>
            </div>
        </div>

        <img src={HeroImage} alt="hero image" srcset="" className="w-xs lg:w-[30rem] lg:h-[25rem]" />
        
    </div>
    
  )
}

export default HeroSection