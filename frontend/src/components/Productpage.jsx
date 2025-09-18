import React from 'react'
import img from '../assets/tops.jpg'

function Productpage() {
  return (
    <div className='h-full flex w-full  pl-10 pr-10'>
        <div className="img w-[40%] h-full">
            <img src={img} alt="" />

        </div>
        <div className="details ml-10 gap-2 flex flex-col ">
            <h1 className='font-semibold text-2xl'>Floral Maxi Dress</h1>
            <p className='text-amber-300 font-bold'>4.5 *</p>
            <div className="size flex gap-2">
                <span>Size</span>
                <button className='bg-pink-600 rounded pl-2 pr-2 font-bold'>S</button>
                 <button className='bg-pink-600 rounded pl-2 pr-2 font-bold'>M</button>
                  <button className='bg-pink-600 rounded pl-2 pr-2 font-bold'>XS</button>
                   <button className='bg-pink-600 rounded pl-2 pr-2 font-bold'>XL</button>

            </div>
            <div className="details">
                <h1></h1>
                <p>Fabric:</p>
                <p>material:</p>
            </div>

        </div>

    </div>
  )
}

export default Productpage