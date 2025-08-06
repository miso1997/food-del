import React, { useContext, useState } from 'react';
import { assets } from '../assets/assets2';
import { Storecontext } from '../context/Storecontext';

const Fooditem = ({ id, name, description, price, image }) => {
  const {cartItems,setcartItems,addtocart,removefromcart,url} = useContext(Storecontext)
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition duration-300 overflow-hidden">
      {/* Image Section */}
      <div className="w-full h-40 relative overflow-hidden">
        <img
          src={url+"/images/"+image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />

        {/* Counter Buttons Overlay */}
        {!cartItems[id] ? (
          <img
            onClick={() => addtocart(id)}
            src={assets.add_icon_white}
            alt="add"
            className="absolute bottom-2 right-2 w-8 h-8 cursor-pointer"
          />
        ) : (
          <div className="absolute bottom-2 right-2 flex items-center gap-2 bg-white px-3 py-1 rounded-full shadow-md">
            <img
              onClick={() => removefromcart(id)}
              src={assets.remove_icon_red}
              alt="remove"
              className="w-5 h-5 cursor-pointer"
            />
            <span className="text-sm font-medium">{cartItems[id]}</span>
            <img
              onClick={() => addtocart(id)}
              src={assets.add_icon_green}
              alt="add"
              className="w-5 h-5 cursor-pointer"
            />
          </div>
        )}
      </div>

      {/* Info Section */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <p className="font-semibold text-lg text-gray-800">{name}</p>
          <img src={assets.rating_starts} alt="rating" className="w-16 h-4 mt-1" />
        </div>

        <p className="text-gray-500 text-sm mb-3 line-clamp-2">{description}</p>
        <p className="font-bold text-green-600 text-base">₹{price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
