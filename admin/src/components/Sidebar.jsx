import React from 'react';
import { assets } from '../assets/assets';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const linkClass = ({ isActive }) =>
    `flex items-center space-x-3 cursor-pointer p-2 rounded transition ${isActive
      ? 'bg-green-100 text-green-700 font-semibold'
      : 'hover:bg-gray-100 text-gray-700'
    }`;

  return (
    <div className="w-60 min-h-screen bg-white border-r shadow-sm px-4 py-8">
      <h2 className="text-xl font-bold mb-6 text-gray-800">Admin Panel</h2>

      <div className="space-y-4">
        {/* Sidebar Options */}
        <NavLink to="/add" className={linkClass}>
          <img src={assets.add_icon} alt="Add" className="w-6 h-6" />
          <p>Add Items</p>
        </NavLink>

        <NavLink to="/list" className={linkClass}>
          <img src={assets.order_icon} alt="List" className="w-6 h-6" />
          <p>List Items</p>
        </NavLink>

        <NavLink to="/orders" className={linkClass}>
          <img src={assets.parcel_icon} alt="Orders" className="w-6 h-6" />
          <p>Orders</p>
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
