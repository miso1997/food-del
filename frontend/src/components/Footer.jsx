import React from 'react'
import { assets } from '../assets/assets2'

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-[#1d1d1d] to-[#2c2c2c] text-gray-400 pt-12 pb-6 px-6 md:px-20">
            <div className="flex flex-col md:flex-row justify-between gap-12 mb-8">

                {/* Left Section */}
                <div className="flex-1 max-w-md">
                    <h1 className="text-3xl font-extrabold text-[#ff4c24] mb-4">Tomato.</h1>
                    <p className="text-sm leading-relaxed mb-4">
                        Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                        Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                        when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                    </p>
                    <div className="flex gap-4 mt-4">
                        <img src={assets.facebook_icon} alt="Facebook" className="w-6 h-6 cursor-pointer hover:opacity-70" />
                        <img src={assets.twitter_icon} alt="Twitter" className="w-6 h-6 cursor-pointer hover:opacity-70" />
                        <img src={assets.linkedin_icon} alt="LinkedIn" className="w-6 h-6 cursor-pointer hover:opacity-70" />
                    </div>
                </div>

                {/* Center Section */}
                <div className="flex-1">
                    <h2 className="text-white text-lg font-semibold mb-3">COMPANY</h2>
                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-white cursor-pointer">Home</li>
                        <li className="hover:text-white cursor-pointer">About us</li>
                        <li className="hover:text-white cursor-pointer">Delivery</li>
                        <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                    </ul>
                </div>

                {/* Right Section */}
                <div className="flex-1">
                    <h2 className="text-white text-lg font-semibold mb-3">GET IN TOUCH</h2>
                    <ul className="space-y-2 text-sm">
                        <li>+1-212-456-7890</li>
                        <li>contact@tomato.com</li>
                    </ul>
                </div>
            </div>

            <hr className="border-t border-[#444] my-4" />
            <p className="text-center text-sm text-gray-500">
                Copyright 2024 © Tomato.com - All Right Reserved.
            </p>
        </footer>
    )
}

export default Footer
