import React, { useContext, useState } from 'react';
import { Storecontext } from '../../context/Storecontext';

const Placeorder = () => {
  const { getTotalAmount,food_list,token,cartitems,url } = useContext(Storecontext);
  const [data,setdata]=useState({
      firstname: "",
      lastname: "",
      email: "",
      street:"",
      city: "",
      state: "",
      zipcode : "",
      country: "",
      phone : ""
  })

  const onchangehandler = (event) =>{
    const name = event.target.name;
    const value = event.target.value;
    setdata(data=>({...data,[name]:value}))
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 flex justify-center">
      <form className="bg-white w-full max-w-4xl p-8 rounded-xl shadow-lg grid gap-8 md:grid-cols-2">
        
        {/* Delivery Info */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Delivery Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input  name='firstname' type="text" placeholder="First name" onChange={onchangehandler} value={data.firstname}className="input-style" />
            <input name= "lastname" type="text" placeholder="Last name" onChange={onchangehandler} value={data.lastname}className="input-style" />
          </div>
          <input name="email" type="text" placeholder="Email" onChange={onchangehandler} value={data.email} className="input-style mb-4" />
          <input name= "street" type="text" placeholder="Street" onChange={onchangehandler} data={data.street} className="input-style mb-4" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input name='city' onChange={onchangehandler} value={data.city} type="text" placeholder="City" className="input-style" />
            <input name="state" onChange={onchangehandler} value={data.state} type="text" placeholder="State" className="input-style" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input type="text" placeholder="Zip Code" className="input-style" />
            <input type="text" placeholder="Country" className="input-style" />
          </div>
          <input type="text" placeholder="Phone" className="input-style mb-4" />
        </div>

        {/* Order Summary */}
        <div className="bg-gray-50 p-6 rounded-lg shadow-inner space-y-4">
          <h2 className="text-xl font-semibold text-gray-800">Cart Totals</h2>
          <div className="flex justify-between text-gray-700">
            <span>Subtotal</span>
            <span>₹{getTotalAmount()}</span>
          </div>
          <hr />
          <div className="flex justify-between text-gray-700">
            <span>Delivery</span>
            <span>₹{getTotalAmount()===0?0:2}</span>
          </div>
          <hr />
          <div className="flex justify-between text-gray-900 font-semibold text-lg">
            <span>Total</span>
            <span>₹{getTotalAmount() ===0?0: getTotalAmount() + 2}</span>
          </div>
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition duration-200">
            Proceed to Payment
          </button>
        </div>
      </form>
    </div>
  );
};

export default Placeorder;
