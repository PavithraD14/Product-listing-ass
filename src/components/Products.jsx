import React from 'react'
import { products } from '../data/ProductData'

function Products() {
 
 const handleCart = (id, title) => {
        alert(`${id} - ${title} Added to your Cart!`);
        console.log(id);
    }

  return (
    <div className='max-w-6xl mx-auto p-6'>
        <h2 className='text-2xl font-medium mb-8 text-center'> Our Coffee Menu ☕</h2>

        <div className='grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4'>
           {
            products.map(data => (
              <div key={data.id} className='bg-white rounded-2xl shadow-md p-4 hover:shadow-xl hover:scale-105 transition duration-300'>
              <div className='w-full h-56 overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center'>
            <img src={data.image} alt={data.title}className='w-full h-full object-cover'/>
          </div>
               <h3 className='text-lg font-semibold mt-3'>{data.title}</h3>
                <p className='text-lg font-bold mt-3 text-blue-600 mb-2'>${data.price}</p>

                {
                    data.isStock ? (
                        <p className='text-green-600 text-center py-3'>Ready to Serve</p>
                    ):(
                        <p className='text-red-600 text-center py-3'>Out of Menu</p>
                    )
                    
                }
    <button onClick={() => handleCart(data.id, data.title)} disabled={!data.isStock} className={`mt-3 px-6 py-2 w-full rounded-lg font-medium transition ${data.isStock 
      ? "bg-green-500 text-white hover:bg-green-600" 
      : "bg-gray-300 text-gray-600 cursor-not-allowed"}`} >
       {data.isStock ? "Add to Cart" : "Unavailable"}
     </button>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Products