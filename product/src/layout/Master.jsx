import React from 'react'
import { Outlet } from 'react-router-dom'
import AddProduct from '../pages/AddProduct'

function Master() {
  return (
    <>
      <header className="bg-gray-900 text-4xl text-center text-amber-50 py-3">
        <h3>CRUD API</h3>
      </header>

      <div className="container my-5">
        <Outlet />
      </div>
    </>
  )
}

export default Master
