import React from 'react';

function Accessibility() {
  return (
    <div className="bg-black text-white">
      {/* Phần header với ảnh nền và overlay */}
      <div className="relative">
  <img
    src="https://imgix.hoyts.com.au/experiences/page-header--recliners.png?fit=crop&auto=compress%2cformat&crop=focalpoint&fp-x=0.83&fp-y=0.36&w=2280&h=600"
    alt="People enjoying a movie in a cinema with popcorn and drinks"
    className="w-full h-auto"
    height="1080"
    width="1920"
  />
  <div className="absolute bottom-0 left-0 p-4">
    <h1 className="text-4xl font-bold text-white">Accessibility</h1>
    <p className="text-lg text-white max-w-2xl">
      HOYTS is committed to making the cinema experience accessible to all guests by providing technologies, services, and adaptations for people with diverse needs.
    </p>
  </div>
</div>

      {/* Phần nội dung bên dưới */}
      <div className="bg-[#1C1C1C] py-12">
        <div className="max-w-4xl left-0  bg-gray-800 p-8 rounded-lg">
          <h2 className="text-2xl font-semibold mb-4">
            Only see session times that fit your needs
          </h2>
          <p className="mb-6">
            Set and save your preferred experience, making it easy to find session times that are right for you
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
              <span>AD</span>
              <span>Audio Description</span>
              <i className="fas fa-check text-red-500"></i>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
              <span>CC</span>
              <span>Closed Caption</span>
              <i className="fas fa-check text-red-500"></i>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
              <span>OPEN CAP</span>
              <span>Open Caption</span>
              <i className="fas fa-check text-red-500"></i>
            </div>
            <div className="bg-gray-700 p-4 rounded-lg flex items-center justify-between">
              <span>SENSORY</span>
              <span>Sensory Screening</span>
              <i className="fas fa-check text-red-500"></i>
            </div>
          </div>
          <p className="mt-4 text-gray-400">
            You can clear these any time to view all movie sessions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Accessibility;
