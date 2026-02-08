import api from "/src/services/api.js";

export const getProducts = async () => { /* Make Function muy getProduct */
  try {                                  /* use try catch jam jab error */
    const response = await api.get("/products");  /* Declear response jam jab value pi http://127.0.0.1:8000/api/products dak jol knong response */
    let products = response.data.data;  /* Declear products muy jam jab all data pi knong data Example ⬇️⬇️ */
    // {
    // "success": true,
    // "data": [ // jab yk tae data nis mk der3 show all value data
    //     {
    //         "id": 1,
    //         "name": "iPhone 15",
    //         "price": "1200.50",
    //         "qty": 10,
    //         "created_at": "2026-02-04T10:43:47.000000Z",
    //         "updated_at": "2026-02-04T10:43:47.000000Z",
    //         "status": "1",
    //         "image": null
    //     }
    // ]

    if (response.status === 200) { // ber statuse = 200 mean ney tha ber response not error
      return products;             // return product 
    } else {                       // ber response error
      alert("Can not fetch product");// alert
    }
  } catch (error) {                 // handle error if try getting error 
    console.error("Error fetching products:", error);
    throw error;                    // Show that error
  }
};

export const deleteProduct = async (id) => { // make function muy del mean param (id) derm3 jab yk id in rol na del ke click
  try {
    const response = await api.delete(`/products/${id}`);//declear respone muy jab yk value pi http://127.0.0.1:8000/api/products/id dal jol knong respone

    if (response.status === 200) {  // ber statuse = 200 mean ney tha ber response not error
      alert("Product Deleted Successfull") // Alert tell user Delete success full
      getProducts();                // Show All product List again
    }
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};


// ======================= [HARDER] ========================
export const createProduct = async (data) => {
  try {
    let response = await api.post('/products', data); 

    if (response.status === 201) {
      return true;
    }
  } catch (error) {
    console.error("Error creating product:", error);
    return false;
  }
};

export const getProductById = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data.data;
};

export const updateProduct = async (id, data) => {
  try {
    const res = await api.post(`/products/${id}`, data);
    if (res.status === 200) return true;
  } catch (e) {
    console.error(e);
    return false;
  }
};
//========================================================