import React from 'react'

const FeatureSection = ({title,description,cta,image,className}) => {
  return (
    <div className={`flex gap-8 max-w-[80%] m-auto mt-28 items-center xl:gap-0 lg:justify-between flex-wrap justify-center ${className}`}>
        <div className=' bg-slate-100 p-8 rounded-md'>
            <img src={image} alt={title} srcset="" className='w-[28rem] h-[25rem] object-contain'/>
        </div>

        <div className='flex flex-col items-start gap-4 w-[30rem]'>
            <h2 className='text-4xl font-bold'>{title}</h2>
            <p>{description}</p>
            <button className='bg-black text-white font-medium py-2 px-4 hover:bg-slate-700 rounded-sm cursor-pointer'>{cta}</button>
        </div>
    </div>
  )
}

export default FeatureSection