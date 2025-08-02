import React from 'react'
import Staff_sidebar from './Layout/Staff_sidebar'
import Staff_header from './Layout/Staff_header'


const Layout_Staff = ({children}) => {
  return (
    <div className="flex h-screen bg-gray-100">
      <Staff_sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Staff_header childrent={'Booking Online'} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-6">
            {children}
        </main>
      </div>
    </div>
  );
}

export default Layout_Staff