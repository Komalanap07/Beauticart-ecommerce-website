import React from 'react'

function Login() {
  return (
   <div className='bg-pink-100 mt-20 h-full p-10  w-full flex justify-center items-start '>
     <div className=' bg-white flex rounded-2xl gap-5 pl-11 pr-11 flex-col  h-100 w-fit flex justify-center items-start m-10'>
       <h1 className='text-3xl font-bold'>Sign Up</h1>
      <form action="" className='flex flex-col gap-5'>
      
        <input className=' border rounded-xl w-xl p-2' type="text"placeholder='Your Name' />
        <input className=' border rounded-xl w-xl p-2' type="email" placeholder='Email Address' />
        <input className=' border rounded-xl w-xl p-2' type="password" name="" id=""  placeholder='enter password'/>
        <button className='bg-red-500 rounded-xl border w-xl p-2'>Submit</button>
        <p>Already have an account? <a className='text-red-500'>Login here</a> </p>
      </form>
    </div>
   </div>
  ) 
}

export default Login