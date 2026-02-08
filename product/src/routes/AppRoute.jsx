import React from 'react'
import { BrowserRouter ,Route , Routes , Router } from 'react-router-dom'
import Master from '../layout/Master'
import AddProduct from '../pages/AddProduct'
import EditProduct from '../pages/EditProduct'
import ProductList from '../pages/Productlist'
function AppRoute() {
  return (
    <div>     
        <Routes>
            <Route path='/' element={<Master/>}>Home  {/* This is Master Router */}
            <Route index element={<ProductList/>}/>   {/* This is Sub Router -> Outlet*/}
            <Route path='/create' element={<AddProduct/>}/>
            <Route path='/edit/:id' element={<EditProduct/>}/>
            </Route>
        </Routes>
    </div>
  )
}

export default AppRoute