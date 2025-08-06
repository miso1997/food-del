import React, { useContext, useEffect, useState } from 'react';
import { assets } from '../assets/assets2';
import { Storecontext } from '../context/Storecontext';
import axios from "axios"

const Login = ({ setshowlogin }) => {
  const { url,token,settoken } = useContext(Storecontext)
  const [currstate, setcurrstate] = useState("Sign Up");

  const [data, setdata] = useState({
    name: "",
    email: "",
    password: ""
  })

  const onchangehandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;
    setdata(data => ({ ...data, [name]: value }))
  }

  const onlogin = async (event) => {
    event.preventDefault()
    let newurl = url;
    if (currstate === "Login") {
      newurl += "/api/user/login"
    } else {
      newurl += "/api/user/register"
    }
    const response = await axios.post(newurl, data)
    if (response.data.success){
      settoken(response.data.token)
      localStorage.setItem("token", response.data.token)
      setshowlogin(false)
    }else{
      alert(response.data.message)
    }

  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      <form onSubmit={onlogin} className="bg-white p-8 rounded-lg shadow-lg w-full max-w-sm relative animate-fade-in">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold text-orange-600">{currstate}</h2>
          <img
            onClick={() => setshowlogin(false)}
            src={assets.cross_icon}
            alt="Close"
            className="w-5 h-5 cursor-pointer"
          />
        </div>

        {/* Form Inputs */}
        <div className="flex flex-col gap-4 mb-4">
          {currstate === "Sign Up" && (
            <input
              name='name'
              onChange={onchangehandler}
              value={data.name}
              type="text"
              placeholder="Your Name"
              className="border rounded px-3 py-2"
              required
            />
          )}
          <input
            name='email'
            onChange={onchangehandler}
            value={data.email}
            type="email"
            placeholder="Your Email"
            className="border rounded px-3 py-2"
            required
          />
          <input
            name='password'
            onChange={onchangehandler}
            value={data.password}
            type="password"
            placeholder="Your Password"
            className="border rounded px-3 py-2"
            required
          />
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600 transition"
        >
          {currstate === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Terms Checkbox */}
        <div className="mt-4 flex items-start gap-2 text-sm">
          <input type="checkbox" required />
          <p>
            By continuing, I agree to the <span className="text-orange-500 underline">Terms of Use</span> and{" "}
            <span className="text-orange-500 underline">Privacy Policy</span>.
          </p>
        </div>

        {/* Switch Between Login/Sign Up */}
        <p className="text-sm mt-4 text-center">
          {currstate === "Login" ? (
            <>
              Don't have an account?{" "}
              <span
                className="text-orange-600 font-medium cursor-pointer"
                onClick={() => setcurrstate("Sign Up")}
              >
                Sign up here
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="text-orange-600 font-medium cursor-pointer"
                onClick={() => setcurrstate("Login")}
              >
                Login here
              </span>
            </>
          )}
        </p>
      </form>
    </div>
  );
};

export default Login;
