import React from 'react'
import { assets } from '../assets/assets2'

const AppDownload = () => {
    return (
        <div className="flex justify-center py-12 bg-white">
  <div className="text-black px-10 py-12 rounded-xl max-w-2xl text-center shadow-md">
    <p className="text-2xl font-bold mb-6">
      For Better Experience <br />
      Download the <span className="text-[#ff4c24]">Tomato</span> App
    </p>
    <div className="flex justify-center gap-6">
      <img
        src={assets.play_store}
        alt="Play Store"
        className="w-40 cursor-pointer hover:scale-105 transition-transform"
      />
      <img
        src={assets.app_store}
        alt="App Store"
        className="w-40 cursor-pointer hover:scale-105 transition-transform"
      />
    </div>
  </div>
</div>


    )
}

export default AppDownload
