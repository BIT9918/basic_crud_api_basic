import React from "react";
import { useNavigate } from "react-router-dom";
import { createProduct } from "../services/productServices";

const AddProduct = () => {
  const navigate = useNavigate();
  const handleCreate = async (e) => {
    e.preventDefault();
    let data = new FormData(e.target);
    let status = await createProduct(data);
    if (status) {
      alert("Add Product Success");
      navigate("/");
    }
  };
  return (
    <div>
      <form onSubmit={handleCreate} className="w-screen h-screen px-20">
        <div className="flex justify-between items-center px-10 pt-7 pb-5">
          <h1 className="text-5xl font-bold">ADD PRODUCT</h1>
          <a className="px-5 py-3 bg-blue-700 text-white rounded-sm" href="/">Back</a>
        </div>
        <hr />
        <div className="text-3xl px-25 py-10 h-full flex flex-col items-center gap-5 my-10"> 
          <div className="mb-5">
            <label>Product Name</label><br />
            <input name="name" type="text" placeholder="Name" className="px-5 py-1 border border-gray-500 rounded-sm" />
          </div>
          <div className="mb-5">
            <label>Product Price</label><br />
            <input name="price" type="text" placeholder="Price" className="px-5 py-1 border border-gray-500 rounded-sm" />
          </div>
          <div className="mb-5">
            <label>Product QTY</label><br />
            <input name="qty" type="text" placeholder="QTY" className="px-5 py-1 border border-gray-500 rounded-sm" />
          </div>
          <div className="mb-5">
            <label>Status</label><br />
            <select name="status" className="px-31 py-1 border border-gray-500 rounded-sm">
                <option value="1">Active</option>
                <option value="0">Unactive</option>
            </select>
          </div>
          <button type="submit" className="bg-blue-700 text-white px-40 py-3 rounded-sm">Save</button>
        </div>
      </form>
    </div>
  );
};

export default AddProduct;
