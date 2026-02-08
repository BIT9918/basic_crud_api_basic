import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from "react-router-dom"
import { getProductById, updateProduct } from "../services/productServices"

const EditProduct = () => {

  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState({})

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(id)
      setProduct(data)
    }
    fetchProduct()
  }, [])

    const handleUpdate = async (e) => {
        e.preventDefault()
        let data = new FormData(e.target)
        data.append("_method", "PUT")
        let status = await updateProduct(id, data)
        if (status) {
            alert("Update Product Success")
            navigate("/")
        }
    }
  return (
    <div className=' w-screen h-screen px-20'>
        <div className='flex justify-between items-center px-10 py-5'>
          <h1 className='text-5xl font-bold'>UPDATE PRODUCT</h1>
          <a className='px-7 py-3 bg-blue-700 text-white rounded-sm' href="/">Back</a>
        </div>

        <hr />

      <form onSubmit={handleUpdate} className='w-full h-1/2 flex justify-center items-center'>
        <div className='text-3xl px-25 py-10 h-1/2 flex flex-col gap-3'>
          <div className="form-group mb-3">
            <label>Product Name:</label><br />
            <input name="name" defaultValue={product.name} className='px-5 py-1 border border-gray-500 rounded-sm' type="text" />
          </div>
          <div className="form-group mb-3">
            <label>Product Price:</label><br />
            <input name="price" defaultValue={product.price} className='px-5 py-1 border border-gray-500 rounded-sm' type="text" />
          </div>
          <div className="form-group mb-3">
            <label>Product QTY:</label><br />
            <input name="qty" defaultValue={product.qty} className='px-5 py-1 border border-gray-500 rounded-sm' type="text" />
          </div>
          <div className="form-group mb-10 w-[380px]">
            <label>Status:</label><br />
            <select name="status" defaultValue={product.status} className='px-30 py-1 border border-gray-500 rounded-sm'>
              <option value="1">Active</option>
              <option value="0">Unactive</option>
            </select>
          </div>
          <button type="submit" className='bg-blue-700 text-white w-[380px] py-2 rounded-sm'>Update</button>
        </div>
      </form>
    </div>
  )
}

export default EditProduct
