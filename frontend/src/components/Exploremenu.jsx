import React, { useState } from 'react'
import { food_list, menu_list } from '../assets/assets2'
import Fooditem from './Fooditem'
import Fooddisplay from './Fooddisplay'

const ExploreMenu = () => {
  const [selectedcategory, setselectedcategory] = useState(null)

  const handleclick = (category) => {
    if (selectedcategory === category) {
      setselectedcategory(null)
    }
    else {
      setselectedcategory(category)
    }
  }


  return (
    <div className="px-6 md:px-20 py-10">
      {/* Section Title */}
      <h2 className="text-3xl font-semibold mb-2">Explore our menu</h2>
      <p className="text-gray-600 max-w-xl mb-8">
        From sizzling starters to satisfying mains and decadent desserts, our menu is crafted to please every palate. Whether you're craving classic comfort food or something new and exciting, we've got you covered with fresh ingredients, bold flavors, and chef-curated dishes. Explore our full selection and find your next favorite meal today!
      </p>

      {/* Menu Items */}
      <div className="flex gap-6 overflow-x-auto scrollbar-hide py-2">
        {menu_list.map((item, index) => (
          <div
            key={index}
            onClick={() => handleclick(item.menu_name)}
            className={`flex flex-col items-center min-w-[100px] cursor-pointer transition-transform ${
              selectedcategory === item.menu_name ? "scale-105" : ""
            }`}
          >
            <img
              src={item.menu_image}
              alt={item.menu_name}
              className={`w-[80px] h-[80px] object-cover rounded-full shadow-sm border ${
                selectedcategory === item.menu_name
                  ? "border-green-600 border-4"
                  : "border-gray-900"
              }`}
            />
            <p
              className={`mt-2 text-sm font-medium ${
                selectedcategory === item.menu_name
                  ? "text-green-700"
                  : "text-gray-700"
              }`}
            >
              {item.menu_name}
            </p>
          </div>
        ))}
      </div>
      <hr className="border-t-2 border-orange-500 my-4" />
        <Fooddisplay category={selectedcategory}/>
    </div>
  )
}

export default ExploreMenu
