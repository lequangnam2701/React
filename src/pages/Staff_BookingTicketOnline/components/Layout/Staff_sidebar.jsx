import { LayoutDashboard, Film, Users, Building2, Settings, LogOut, UserPen, Ticket   } from 'lucide-react';
import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Staff_sidebar = () => {
  const menuItems = [
    { path: '/staff/', label: 'Booking', icon: Ticket  },
    
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-slate-900 to-slate-800 text-white shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-slate-700">
        <Link to="/staff" className="group flex items-center space-x-3">
          <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-colors duration-200">
            <LayoutDashboard className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors">
              Booking Panel
            </h2>
            <p className="text-xs text-slate-400">Booking Online</p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="mt-2 px-3">
        <div className="space-y-1">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={
                  `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all
                   duration-200 group bg-blue-600 text-white shadow-lg transform scale-105`
                }
                // className={({ isActive }) =>
                //   `flex items-center px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 group ${
                //     isActive 
                //       ? 'bg-blue-600 text-white shadow-lg transform scale-105' 
                //       : 'text-slate-300 hover:bg-slate-700 hover:text-white hover:transform hover:scale-105'
                //   }`
                // }
              >
                <IconComponent className="mr-3 w-5 h-5 flex-shrink-0" />
                <span className="truncate">{item.label}</span>
                <div className="ml-auto">
                  <div className="w-2 h-2 bg-blue-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
              </NavLink>
            );
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-10/12 p-4 border-t border-slate-700">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Version 1.0</span>
          <Settings className="w-4 h-4 hover:text-white cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  );
};

export default Staff_sidebar;