import React from 'react'
import img from '../assets/bottom.jpg'

function Offers() {
  return (
    <div className='w-[90%] p-3 h-[50%] flex mt-40 bg-pink-100  shadow-2xl shadow-pink-200'>
        <div className="left flex-1 flex gap-4 pl-1 flex-col justify-center items-center">
            <h1 className='text-4xl font-bold'>Exclusive</h1>
            <h1 className='text-4xl font-bold'>Offers for you </h1>
            <p className='text-xs font-semibold'>ONLY ON BEST SELLERS PRODUCTS</p>
            <button className=' font-medium w-32 h-8 rounded-2xl bg-pink-400'>Check Now </button>
        </div>
        <div className="right flex-1">
            <img src={img} alt="" className='rounded-2xl' />
        </div>
    </div>
  )
}

export default Offers