import { useContext, useEffect, useState } from 'react';
import { assets } from '../assets/assets2';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Storecontext } from '../context/Storecontext';

const Navbar = ({ setshowlogin }) => {
  const [activeLink, setActiveLink] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [isToken, setIsToken] = useState(false);

  const { getTotalAmount } = useContext(Storecontext);

  const navItems = ["home", "menu", "mobile app", "contact us"];

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem("token");
    setIsToken(!!token);
  }, []);

  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem("token");
      setIsToken(false);
      setshowlogin(true); // optional: show login popup again
    }
  };

  const handleNavClick = (item) => {
    setActiveLink(item);
    setMenuOpen(false);
    const sectionId = item.toLowerCase().replace(/\s+/g, '-');
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        <div className="w-32">
          <Link to="/"><img src={assets.logo} alt="Logo" className="w-full" /></Link>
        </div>

        <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
          {navItems.map((item) => (
            <li
              key={item}
              onClick={() => handleNavClick(item)}
              className={`cursor-pointer capitalize pb-1 border-b-2 ${activeLink === item
                  ? "text-orange-600 border-orange-600"
                  : "border-transparent hover:text-orange-600"
                }`}
            >
              {item}
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center space-x-6">
          <img src={assets.search_icon} alt="Search" />
          <div className="relative">
            <Link to="/Cart"><img src={assets.basket_icon} alt="basket" className="w-6 h-6" /></Link>
            {getTotalAmount() > 0 && (
              <div className="absolute top-0 right-0 w-[10px] h-[10px] bg-orange-600 rounded-full"></div>
            )}
          </div>

          {!isToken ? (
            <button
              onClick={() => setshowlogin(true)}
              className="px-4 py-1 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition"
            >
              Sign In
            </button>
          ) : (
            <div className="relative group">
              <img
                src={assets.profile_icon}
                alt="Profile"
                className="w-8 h-8 rounded-full cursor-pointer"
              />
              <ul className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-50">
                <li className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  <img src={assets.bag_icon} alt="Bag" className="w-5 h-5 mr-2" />
                  <span>Orders</span>
                </li>
                <hr />
                <li
                  onClick={handleLogout}
                  className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500"
                >
                  <img src={assets.logout_icon} alt="Logout" className="w-5 h-5 mr-2" />
                  <span>Logout</span>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 text-gray-700 font-medium bg-white shadow-md">
          {navItems.map((item) => (
            <div
              key={item}
              onClick={() => handleNavClick(item)}
              className={`cursor-pointer capitalize border-l-4 pl-2 ${activeLink === item
                  ? "text-orange-600 border-orange-600"
                  : "border-transparent hover:text-orange-600"
                }`}
            >
              {item}
            </div>
          ))}

          <div className="flex items-center space-x-4 mt-4">
            <img src={assets.search_icon} alt="Search" />
            <div className="relative">
              <img src={assets.basket_icon} alt="basket" className="w-6 h-6" />
              {getTotalAmount() > 0 && (
                <div className="absolute top-0 right-0 w-[10px] h-[10px] bg-orange-600 rounded-full"></div>
              )}
            </div>

            {!isToken ? (
              <button
                onClick={() => setshowlogin(true)}
                className="px-4 py-1 border border-orange-500 text-orange-500 rounded-full hover:bg-orange-500 hover:text-white transition"
              >
                Sign In
              </button>
            ) : (
              <div className="relative group">
                <img
                  src={assets.profile_icon}
                  alt="Profile"
                  className="w-8 h-8 rounded-full cursor-pointer"
                />
                <ul className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200 z-50">
                  <li className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer">
                    <img src={assets.bag_icon} alt="Bag" className="w-5 h-5 mr-2" />
                    <span>Orders</span>
                  </li>
                  <hr />
                  <li
                    onClick={handleLogout}
                    className="flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500"
                  >
                    <img src={assets.logout_icon} alt="Logout" className="w-5 h-5 mr-2" />
                    <span>Logout</span>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
