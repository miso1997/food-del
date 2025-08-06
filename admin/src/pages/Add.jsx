import React from 'react';
import { assets } from '../assets/assets';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from "axios"
import { toast } from 'react-toastify';

const Add = ({url}) => {
  const [image, setimage] = useState(false)
  const [data, setdata] = useState({
    name: "",
    description: "",
    price: "",
    category: "Salad"
  })

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setdata(data => ({ ...data, [name]: value }))
  }

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    const formdata = new FormData();
    formdata.append("name", data.name)
    formdata.append("description", data.description)
    formdata.append("price", data.price)
    formdata.append("category", data.category)
    formdata.append("image", image)
    const response = await axios.post(`${url}/api/food/add`, formdata)
    if (response.data.success) {
      setdata({
        name: "",
        description: "",
        price: "",
        category: "Salad"
      })
      setimage(false)
      toast.success(response.data.message)
    } else {
        toast.error(response.data.message)
    }
    // send to backend or validate here
  };


  return (
    <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-semibold mb-6 text-gray-800">Add New Product</h2>

      <form onSubmit={onSubmitHandler}>
        {/* Upload Image */}
        <div className="mb-6">
          <p className="mb-2 text-gray-700 font-medium">Upload Image</p>
          <label htmlFor="image" className="block w-40 cursor-pointer">
            <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt="Upload" className="w-full border rounded" />
          </label>
          <input type="file" id="image" hidden onChange={(e) => setimage(e.target.files[0])} required />
        </div>

        {/* Product Name */}
        <div className="mb-6">
          <p className="mb-2 text-gray-700 font-medium">Product Name</p>
          <input
            onChange={onChangeHandler}
            value={data.name}
            type="text"
            name="name"
            placeholder="Type here"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        </div>

        {/* Product Description */}
        <div className="mb-6">
          <p className="mb-2 text-gray-700 font-medium">Product Description</p>
          <textarea
            onChange={onChangeHandler}
            value={data.description}
            name="description"
            rows="4"
            placeholder="Write content here"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            required
          ></textarea>
        </div>

        {/* Category & Price */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
          <div>
            <p className="mb-2 text-gray-700 font-medium">Product Category</p>
            <select
              onChange={onChangeHandler}
              value={data.category}
              name="category"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            >
              <option value="Salad">Salad</option>
              <option value="Rolls">Rolls</option>
              <option value="Deserts">Deserts</option>
              <option value="Cake">Cake</option>
              <option value="Pure Veg">Pure Veg</option>
              <option value="Pasta">Pasta</option>
              <option value="Noodles">Noodles</option>
            </select>
          </div>

          <div>
            <p className="mb-2 text-gray-700 font-medium">Product Price</p>
            <input
              onChange={onChangeHandler}
              value={data.price}
              type="number"
              name="price"
              placeholder="$20"
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default Add;
