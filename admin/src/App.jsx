import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Routes, Route } from 'react-router-dom';
import Add from './pages/Add';
import List from './pages/List';
import Order from './pages/Order';
import { ToastContainer, toast } from 'react-toastify';


const App = () => {
  const url = ' http://localhost:4000'
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <ToastContainer />
      <Navbar />
      <hr className="border-gray-200" />

      {/* Layout: Sidebar + Main Content */}
      <div className="flex flex-1">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-md border-r">
          <Sidebar />
        </div>

        {/* Main content that changes with routing */}
        <div className="flex-1 p-6">
          <Routes>
            <Route path="/add" element={<Add  url={url}/>} />
            <Route path="/list" element={<List  url={url}/>} />
            <Route path="/orders" element={<Order  url={url}/>} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default App;
