import React from 'react';
import { assets } from '../assets/assets';

const Navbar = () => {
  return (
    <div className="w-full flex items-center justify-between px-6 py-4 bg-white shadow-md">
      {/* Logo */}
      <img src={assets.logo} alt="Logo" className="h-10 w-auto" />

      {/* Profile Image */}
      <img
        src={assets.profile_image}
        alt="Profile"
        className="h-10 w-10 rounded-full object-cover border"
      />
    </div>
  );
};

export default Navbar;
