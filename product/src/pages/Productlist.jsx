import React, { useEffect, useState } from 'react'
import { deleteProduct, getProducts } from '../services/productServices'

function ProductList() {

  const [products, setProducts] = useState([])

  useEffect(() => {
        const fetchProducts = async () => {
        const data = await getProducts();  //data jab yk getProduct function in productServices.jsx mk brer
        setProducts(data);                 // yk methord setProduct bos useState
  };

  fetchProducts();
}, []);

  return (
    <div className="overflow-x-auto w-screen h-screen px-20">

      <div className='flex justify-between items-center px-7 py-5'>
        <h1 className='text-5xl font-bold'>Product List</h1>
        <a className='px-5 py-3 bg-blue-700 text-white rounded-sm' href="/create">Add more</a>
      </div>

      <table className="w-full border border-gray-300 text-center">
        <thead className="bg-gray-200">
          <tr>
            <th className="border px-4 py-2">Product ID</th>
            <th className="border px-4 py-2">Product Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">QTY</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => ( // brer map der3 jab data pi knong product mk all
            <tr key={item.id} className="hover:bg-gray-100"> {/* key={item.id} = jab yk id jenh pi item , item jab yk pi product | HTML commend error dont care */} 
              <td className="border px-4 py-2">{item.id}</td>
              <td className="border px-4 py-2">{item.name}</td>
              <td className="border px-4 py-2">{item.price}$</td>
              <td className="border px-4 py-2">{item.qty} stock</td>
              <td className="border px-4 py-2">
                <button onClick={()=> deleteProduct(item.id)} className="bg-red-500 text-white px-3 mr-2 py-1 rounded hover:bg-red-200">Delete</button>
                <button className="bg-blue-500 text-white px-3 ml-2 py-1 rounded hover:bg-blue-200">Update</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}

export default ProductList
