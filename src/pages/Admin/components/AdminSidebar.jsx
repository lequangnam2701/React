import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Film,
  Users,
  Building2,
  Clock
} from "lucide-react";

const AdminSidebar = () => {
  const menuItems = [
  { path: '/admin', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { path: '/admin/movies', label: 'Movies', icon: <Film size={20} /> },
  { path: '/admin/users', label: 'Users', icon: <Users size={20} /> },
  { path: '/admin/CinemaManager', label: 'Cinemas', icon: <Building2 size={20} /> },
  { path: '/admin/showing-times', label: 'Showing Time', icon: <Clock size={20} /> },
  // { path: '/admin/theatres', label: 'Theatres', icon: <TheaterIcon /> }, // nếu có
];

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white shadow-2xl border-r border-slate-700 flex flex-col overflow-y-auto">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
            <span className="text-xl font-bold">A</span>
          </div>
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Admin Panel
            </h2>
            <p className="text-xs text-slate-400 mt-1">Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="mt-6 px-3 flex-1">
        <div className="space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/admin'} // Chỉ match chính xác cho Dashboard
              className={({ isActive }) =>
                `group flex items-center px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg relative overflow-hidden ${
                  isActive 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                    : 'text-slate-300 hover:bg-slate-700/50 hover:text-white'
                }`
              }
            >
              {/* Background glow effect */}
              {({ isActive }) => (
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-xl transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-50'
                }`}></div>
              )}
              
              {/* Icon container */}
              <div className="relative flex items-center justify-center w-8 h-8 mr-4">
                <span className="text-lg group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </span>
              </div>
              
              {/* Label */}
              <span className="relative font-medium text-sm tracking-wide">
                {item.label}
              </span>
              
              {/* Active/Hover indicator - thanh trắng */}
              {({ isActive }) => (
                <div className={`absolute right-2 w-2 h-2 rounded-full bg-white transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-75'
                }`}></div>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="mt-auto p-3">
        <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-white">System Status</p>
              <p className="text-xs text-green-400">Online</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminSidebar;