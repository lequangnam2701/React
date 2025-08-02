import React from 'react';

function HomeSessionTimes() {
  return (
    <div className="container mx-auto p-4 bg-[#1C1C1C] text-white">
      <div className="w-full max-w-5xl p-4">
        <h1 className="text-4xl font-bold mb-4">Session Times</h1>
        <div className="flex items-center mb-4">
          <a href="#" className="text-red-500 mr-2">Add cinemas</a>
          <i className="fas fa-plus text-red-500"></i>
        </div>
        <div className="flex space-x-2 mb-4">
          <button className="bg-red-500 text-white px-4 py-2 rounded">
            TODAY
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            TOMORROW
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            THU 17 APR
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            FRI 18 APR
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            SAT 19 APR
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            SUN 20 APR
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            MON 21 APR
          </button>
        </div>
        <div className="flex space-x-2 mb-4">
          <button className="bg-gray-700 text-white px-4 py-2 rounded flex items-center">
            <i className="fas fa-sliders-h mr-2"></i> Key &amp; Filters
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded flex items-center">
            <i className="fas fa-wheelchair mr-2"></i> Accessibility
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded flex items-center">
            <i className="fas fa-sort mr-2"></i> Popularity
          </button>
        </div>
        <div className="flex space-x-2 mb-4">
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            AD
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            CC
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            OPEN CAP
          </button>
          <button className="bg-gray-700 text-white px-4 py-2 rounded">
            SENSORY
          </button>
        </div>
        <div className="bg-gray-800 p-9 rounded  w-[1500px]  ">
          <p className="text-xl">
            Looks like you haven't set any cinemas
          </p>
          <p className="text-gray-400">
            To see session times, please <a href="#" className="text-red-500">add a cinema</a>
          </p>
        </div>
      </div>
    </div>
  );
};


export default HomeSessionTimes;
