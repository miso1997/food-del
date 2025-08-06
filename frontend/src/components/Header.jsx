import { assets } from "../assets/assets2";

const Header = () => {
  return (
    <div className="px-8 md:px-20 py-12 bg-white">
<div
  className="bg-cover bg-center rounded-xl flex flex-col md:flex-row items-center justify-between p-8 md:p-12"
  style={{ backgroundImage: `url(${assets.header_img})` }}
>

        {/* Left Text Content */}
        <div className="text-white max-w-md">
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4">
            Order your <br />
            favourite food here
          </h1>
          <p className="text-sm md:text-base mb-6">
            Choose from a diverse menu featuring a delectable array of dishes
            crafted with the finest ingredients and culinary expertise. Our
            mission is to satisfy your cravings and elevate your dining
            experience, one delicious meal at a time.
          </p>
          <button className="bg-white text-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-orange-100 transition">
            View Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
