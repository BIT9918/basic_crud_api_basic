import React, { useEffect, useState } from 'react'
import { deleteProduct, getProducts } from '../services/productServices'
import { useNavigate } from "react-router-dom"

function ProductList() {

  const [products, setProducts] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const fetchProducts = async () => {
      const data = await getProducts()
      setProducts(data)
    }
    fetchProducts()
  }, [])

  const handleDelete = async (id) => {
    await deleteProduct(id)
    const data = await getProducts()
    setProducts(data)
  }

  return (
    <div className="overflow-x-auto w-screen h-screen px-20">
      <div className='flex justify-between items-center px-7 py-5'>
        <h1 className='text-5xl font-bold'>PRODUCT LIST</h1>
        <a className='px-5 py-3 bg-blue-700 text-white rounded-sm' href="/create">Add more</a>
      </div>
<hr />
      <table className="w-full my-10 border border-gray-300 text-center ">
        <thead className="bg-gray-200">
          <tr>
            {/* <th className="border px-4 py-2">Product ID</th> */}
            <th className="border px-4 py-2">Product Name</th>
            <th className="border px-4 py-2">Price</th>
            <th className="border px-4 py-2">QTY</th>
            <th className="border px-4 py-2">Status</th>
            <th className="border px-4 py-2">Date</th>
            <th className="border px-4 py-2">Update</th>
            <th className="border px-4 py-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((item) => (
            <tr key={item.id} className="hover:bg-gray-100">
              {/* <td className="border px-4 py-2">{item.id}</td> */}
              <td className="border px-4 py-2">{item.name}</td>
              <td className="border px-4 py-2">{item.price}$</td>
              <td className="border px-4 py-2">{item.qty} stock</td>
              <td className="border px-4 py-2">{item.status}</td>
              <td className="border px-4 py-2">Created : {new Date(item.created_at).toLocaleDateString()}</td>
              <td className="border px-4 py-2">Updated : {new Date(item.updated_at).toLocaleDateString()}</td>
              <td className="border px-4 py-2">
                <button onClick={() => handleDelete(item.id)} className="bg-red-500 text-white px-3 mr-2 py-1 rounded hover:bg-red-200">Delete</button>
                <button onClick={() => navigate(`/edit/${item.id}`)} className="bg-blue-500 text-white px-3 ml-2 py-1 rounded hover:bg-blue-200">Update</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ProductList
