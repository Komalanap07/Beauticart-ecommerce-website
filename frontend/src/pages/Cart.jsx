import React from 'react'

function Cart() {
  const product=[
    {
    id: 3,
    categories: ["Bottomwear", "Clothing"],
    name: "Slim Fit Blue Jeans",
    oldPrice: 1999,
    newPrice: 1199,
    img: "https://rukminim2.flixcart.com/image/612/612/xif0q/jean/r/r/f/30-132761201-only-original-imaghcgkbrzsfpyf.jpeg?q=70",
  },
  {
    id: 4,
    categories: ["Footwear"],
    name: "White Sneakers",
    oldPrice: 2499,
    newPrice: 1599,
    img: "https://rukminim2.flixcart.com/image/612/612/xif0q/shoe/i/6/o/-original-imahd2zfy7xuk8nn.jpeg?q=70",
  },
  {
    id: 5,
    categories: ["Accessories"],
    name: "Leather Handbag",
    oldPrice: 2999,
    newPrice: 1799,
    img: "https://rukminim2.flixcart.com/image/612/612/xif0q/hand-messenger-bag/8/q/o/hfrx-handbag-braidedhandle-25-0-braided-handle-satchel-hafrix-17-original-imahftjnzysk8yyw.jpeg?q=70",
  },
  ]
  return (
    <div className='mt-30 '>
      <table>
        <tr className='flex gap-35 text-lg font-semibold'>
          <td>Products</td>
          <td>Title</td>
          <td>price</td>
          <td>Quantity</td>
          <td>Total</td>
          <td>Remove</td>
          
        </tr>
         <hr className='m-5 text-gray-500 shadow-2xl' />
        {product.map((e)=>{
          return <div>
            <tr className='flex gap-30 text-lg mt-9' >
            <td><img src={e.img} alt="" className='h-20'/></td>
            <td>{e.name}</td>
            <td>{e.newPrice}</td>
            <td>{e.id}</td>
            <td>..</td>
            <td>X</td>
            
          </tr>
            <hr className='m-5 text-gray-500 shadow-2xl' />
          </div>
          
        })}
       
      </table>
    </div>
  )
}

export default Cart