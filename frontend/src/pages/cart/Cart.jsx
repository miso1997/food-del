import React, { useContext } from 'react';
import { Storecontext } from '../../context/Storecontext';
import Footer from '../../components/Footer';
import { useNavigate } from 'react-router-dom';



const Cart = () => {
  const { food_list, cartItems, removefromcart,getTotalAmount,url } = useContext(Storecontext);
  const navigate = useNavigate()
  const cartHasItems = food_list.some(item => cartItems[item._id]);

  return (
    <div className="min-h-screen bg-white px-4 sm:px-8 py-8">
      <h2 className="text-2xl font-bold mb-6 text-center">Your Cart</h2>

      {cartHasItems ? (
        <div className="overflow-x-auto">
          {/* Header Row */}
          <div className="grid grid-cols-6 gap-4 text-sm font-semibold border-b border-gray-300 pb-2 text-gray-700 uppercase">
            <p>Image</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>

          {/* Item Rows */}
          {food_list.map((item) => {
            if (cartItems[item._id]) {
              return (
                <div key={item._id} className="grid grid-cols-6 gap-4 items-center py-4 border-b border-gray-100">
                  <img src={url+"/images/"+item.image} alt={item.name} className="w-14 h-14 object-cover rounded" />
                  <p className="truncate">{item.name}</p>
                  <p>₹{item.price}</p>
                  <p>{cartItems[item._id]}</p>
                  <p>₹{item.price * cartItems[item._id]}</p>
                  <button
                    onClick={() => removefromcart(item._id)}
                    className="text-red-500 hover:underline"
                  >
                    X
                  </button>
                </div>
              );
            }
            return null;
          })}
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-12">Your cart is empty.</p>
      )}
      <div className="min-h-screen flex items-center justify-center px-4 bg-gray-100">
  <div className="bg-white w-full max-w-md p-6 rounded-xl shadow-lg space-y-5">
    
    {/* Title */}
    <h1 className="text-2xl font-bold text-gray-800">Cart Totals</h1>

    {/* Subtotal */}
    <div className="flex justify-between text-gray-700">
      <span>Subtotal</span>
      <span>₹{getTotalAmount()}</span>
    </div>
    <hr />

    {/* Delivery */}
    <div className="flex justify-between text-gray-700">
      <span>Delivery</span>
      <span>${getTotalAmount() === 0?0:2}</span>
    </div>
    <hr />

    {/* Total */}
    <div className="flex justify-between text-gray-900 font-semibold text-lg">
      <span>Total</span>
      <span>₹{getTotalAmount() ===0?0:getTotalAmount()+2}</span>
    </div>

    {/* Checkout Button */}
    <button onClick={()=> navigate('/placeorder')}className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition duration-200">
      Proceed to Checkout
    </button>

    {/* Promo Code Input */}
    <div>
      <p className="text-sm text-gray-600 mb-2">If you have a promo code, enter it here:</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Promo code"
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition">
          Submit
        </button>
      </div>
    </div>

  </div>
</div>

      <Footer />
    </div>
  );
};

export default Cart;
