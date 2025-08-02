import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFilm,
  // faClock,
  faMapMarkerAlt,
  faCalendarAlt,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import {
  FaSignInAlt,
  FaSignOutAlt,
  FaCog,
  FaUser,
} from "react-icons/fa";
import CinemaSelector from './CinemaSelector';
import {User, ChevronDown, LogOut} from 'lucide-react';



const HeaderWithMenu = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const [, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    navigate("/");
  };

  const toggleProfileMenu = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  const menuItems = [
    { icon: faFilm, text: "MOVIES", href: "/movie" },
    // { icon: faClock, text: "SESSION TIMES", href: "/sessionTimes" },
    { icon: faMapMarkerAlt, text: "CINEMAS", href: "/cinemas" },
    { icon: faCalendarAlt, text: "EVENTS & FESTIVALS", href: "/events" },
    { icon: faStar, text: "HOYTS REWARDS", href: "/rewards" },
    { icon: null, text: "Offers & Promotions", href: "/offers" },
    { icon: null, text: "Experiences", href: "/experiences" },
    { icon: null, text: "Food & Drink", href: "/food-drink" },
    { icon: null, text: "Gift Shop", href: "/gift-shop" },
    { icon: null, text: "Functions & Parties", href: "/functions" },
    { icon: null, text: "Accessibility", href: "/accessibility" },
  ];

  // const regions = ["Hà Nội", "TP Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "Huế"];

  return (
    <div className="w-full bg-[#1C1C1C] shadow-lg">
      {/* Top Header */}
      <div className="flex items-center px-8 py-4">
        <div className="text-red-600 text-3xl font-bold mr-10 ">
          <Link to="/">HOYTS</Link>
        </div>

        <div className="flex mr-auto">
          <CinemaSelector
            onSelect={({ area, cinema }) => {
              if (area && cinema) {
                navigate('/select-cinema', {
                  state: {
                    selectedCinema: cinema
                  }
                });
              }
            }}
          />
        </div>

        <nav className="flex items-center space-x-6 ml-auto">
          {token ? (
            <div
              className="relative inline-block"
              onMouseEnter={() => setIsOpen(true)}
              onMouseLeave={() => setIsOpen(false)}
            >
              <div className="relative">
                <button
                  onClick={toggleProfileMenu}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                >
                  <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center">
                    <User className="w-4 h-4 text-white" />
                  </div>
                  <div className="hidden md:flex flex-col items-start">
                    <span className="text-sm font-medium text-gray-400">{username}</span>
                    <span className="text-xs text-gray-500"></span>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                {isProfileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    {/* <div className="px-4 py-2 border-b border-gray-100">
                      <p className="text-sm font-medium text-gray-700">Staff User</p>
                      <p className="text-xs text-gray-500">Staff@example.com</p>
                    </div> */}
                    
                    {/* <button className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                      <User className="w-4 h-4 mr-3" />
                      Profile
                    </button>
                    
                    <button className="w-full flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors">
                      <Settings className="w-4 h-4 mr-3" />
                      Settings
                    </button> */}
                    
                    <div className="border-t border-gray-100 mt-2 pt-2">
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Logout
                      </button>
                    </div> 
                  </div>
                )}
              </div>

              
            </div>
          ) : (
            <Link
              to="/login"
              className="flex items-center text-white hover:text-gray-300 transition-colors duration-200 gap-2"
            >
              <FaSignInAlt />
              Log in
            </Link>
          )}
        </nav>
      </div>

      {/* Horizontal Menu */}
      <nav className="flex justify-center bg-[#2A2A2A] px-4 py-3 overflow-x-auto">
        {menuItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.href}
            className={({ isActive }) => {
              const baseClasses =
                "flex items-center mx-3 text-sm font-medium whitespace-nowrap transition-colors duration-200 no-underline";
              const colorClasses = isActive
                ? "text-red-500 border-b-2 border-red-500"
                : "text-gray-400 hover:text-red-500";
              return `${baseClasses} ${colorClasses}`;
            }}
          >
            {item.icon && (
              <FontAwesomeIcon
                icon={item.icon}
                className="mr-2 text-current transition-colors duration-200"
              />
            )}
            {item.text}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default HeaderWithMenu;
