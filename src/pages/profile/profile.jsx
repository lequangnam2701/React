import React from "react";
import { Link } from "react-router-dom";


function App1() {
  return (
    <div className="container mx-auto p-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#1C1C1C] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="text-center">
            <p className="mb-2"> </p>
            {/* <p className="mb-2">Phone: </p>
            <p className="mb-2">Address: </p>
            <p className="mb-4">Email: </p> */}

            <div className="flex justify-around mb-4">
              <div>
                <p className="font-semibold text-red-600">Accumulated points</p>
                <p>0</p>
              </div>
              <div>
                <p className="font-semibold text-red-600">Bonus points</p>
                <p>0</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="bg-red-600  text-black py-2 px-4 rounded">
                <Link to="/changepassword">Change  Password</Link>
              </button>
              <button className="bg-red-600 text-black py-2 px-4 rounded">
                Update Information
              </button>
              <button className="bg-red-600 text-black py-2 px-4 rounded col-span-2">
                Transaction Lookup
              </button>
              <button className="bg-red-600 text-black py-2 px-4 rounded col-span-2">
                Online Transaction History
              </button>
            </div>
          </div>
        </div>
        <div className="bg-[#1C1C1C] p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Transaction History</h2>
          <table className="w-full text-left">
            <thead>
              <tr>
                <th className="border-b-2 border-gray-300 py-2 text-red-600">
                  Theater
                </th>
                <th className="border-b-2 border-gray-300 py-2 text-red-600">
                  Movie Name
                </th>
                <th className="border-b-2 border-gray-300 py-2 text-red-600">
                  Total Money
                </th>
                <th className="border-b-2 border-gray-300 py-2 text-red-600">
                  Bonus Points
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2" colSpan={4}>
                  No data available
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default App1;
