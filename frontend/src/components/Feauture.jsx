import React from 'react'

function Feauture(props) {
  return (
    <div className='flex flex-col justify-center items-center'>
        <img src={props.img} alt=""  className='h-[100px] w-[100px] rounded-[50%]'/>
        <h1 className='text-md font-semibold'>{props.title}</h1>
    </div>
  )
}

export default Feauture