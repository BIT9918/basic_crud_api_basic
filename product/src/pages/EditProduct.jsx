import React from 'react'

const EditProduct = () => {
  return (
    <div>
        <form className='w-screen h-screen '>
            <div className='flex justify-between items-center px-20 py-5'>
            <h1 className='text-5xl font-bold'>Update Product</h1>
            <a className='px-5 py-3 bg-blue-700 rounded-sm' href="/">Back</a>
            </div>
            <div className='text-3xl px-50 py-10'>
            <div className="form-group mb-3 ">
                <label for="ProductName">Product Name: </label><br />
                <input className='px-5 py-1 border-1 border-gray-500 rounded-sm' type="text" placeholder='Name'/>
            </div>
            <div className="form-group mb-3 ">
                <label for="ProductName">Product Price: </label><br />
                <input className='px-5 py-1 border-1 border-gray-500 rounded-sm' type="text" placeholder='Price'/>
            </div>
            <div className="form-group mb-3 ">
                <label for="ProductName">Product QTY: </label><br />
                <input className='px-5 py-1 border-1 border-gray-500 rounded-sm' type="text" placeholder='QTY'/>
            </div>
            <div className="form-group mb-3 ">
                <label for="ProductName">Product QTY: </label><br />
                <input className='px-5 py-1 border-1 border-gray-500 rounded-sm' type="text" placeholder='QTY'/>
            </div>
            <div>
                <button type="button" className='bg-blue-700 px-5 py-3 rounded-sm'>Save</button>
            </div>
        </div>
        </form>
    </div>
  )
}

export default EditProduct