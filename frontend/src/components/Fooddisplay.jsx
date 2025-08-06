import React, { use, useContext } from 'react'
import { Storecontext } from '../context/Storecontext'
import Fooditem from './Fooditem'
const Fooddisplay = ({category}) => {
    const {food_list}= useContext(Storecontext)
    const filteredItems = category
    ? food_list.filter((item) => item.category === category)
    : food_list;
  return (
    <div>
      <h1>Top dishes near You</h1>
      <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 py-8'>
        {filteredItems.map((item, index) => (
          <Fooditem
            key={index}
            id={item._id}
            name={item.name}
            description={item.description}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  )
}

export default Fooddisplay
