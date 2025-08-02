
import React from "react";
import { Link } from "react-router-dom";
import { FaPlay, FaHeart } from "react-icons/fa";

function CinemaDetail() {
  
  const today = new Date();
  
  const options = { weekday: "long", day: "numeric", month: "long" };
  const formattedDate = today.toLocaleDateString("en-US", options);
  
  const sessions = [
    { time: "3:30 PM", type: "STANDARD", extras: "CC | NFT" },
    { time: "4:30 PM", type: "STANDARD", extras: "CC | NFT" },
    { time: "6:00 PM", type: "STANDARD", extras: "CC | NFT" },
    { time: "7:00 PM", type: "STANDARD", extras: "CC | NFT | OPEN CAP" },
    { time: "8:30 PM", type: "STANDARD", extras: "CC | NFT" },
  ];

  return (
    <div className="bg-[#1C1C1C] text-white">
     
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

      <div className="container mx-auto px-4 py-8">
     
        <nav className="flex space-x-8 text-lg">
          <a className="border-b-2 border-red-500 pb-2" href="#">
            Sessions
          </a>
          <a className="pb-2" href="#">
            Offers &amp; Events
          </a>
          <a className="pb-2" href="#">
            About
          </a>
        </nav>

     
        <div className="mt-4 flex space-x-2 overflow-x-auto">
          {[
            "TODAY",
            "TOMORROW",
            "WED 2 APR",
            "THU 3 APR",
            "FRI 4 APR",
            "SAT 5 APR",
            "SUN 6 APR",
            "MON 7 APR",
            "TUE 8 APR",
            "WED 9 APR",
            "THU 10 APR",
            "FRI 11 APR",
            "SAT 12 APR",
            "SUN 13 APR",
            "THU 24 APR",
            "FRI 25 APR",
            "SAT 26 APR",
            "SUN 27 APR",
          ].map((date, index) => (
            <button
              key={index}
              className={`${
                index === 0 ? "bg-red-500" : "bg-gray-800"
              } text-black px-4 py-2 rounded`}
            >
              {date}
            </button>
          ))}
        </div>

     
        <div className="mt-4 flex space-x-2">
          <button className="bg-gray-800 text-black px-4 py-2 rounded flex items-center">
            <i className="fas fa-sliders-h mr-2"></i>
            Key &amp; Filters
          </button>
          <button className="bg-gray-800 text-black px-4 py-2 rounded flex items-center">
            <i className="fas fa-universal-access mr-2"></i>
            Accessibility
          </button>
          <button className="bg-gray-800 text-black px-4 py-2 rounded flex items-center">
            <i className="fas fa-sort-amount-up mr-2"></i>
            Popularity
          </button>
        </div>

      
        <div className="mt-4 flex space-x-2">
          {["AD", "CC", "OPEN CAP", "SENSORY"].map((item, idx) => (
            <span key={idx} className="bg-gray-800 text-white px-2 py-1 rounded">
              {item}
            </span>
          ))}
        </div>

     
        <div className="mt-8 flex">
          <img
            alt="Disney's Snow White movie poster"
            className="w-48 h-auto"
            src="https://storage.googleapis.com/a1aa/image/oEq7PdeUlJS6maSZIIYWxEEUf8_WkqE06SGQinBST3I.jpg"
          />
          <div className="ml-8">
            <h2 className="text-2xl font-bold">Disney's Snow White</h2>
            <p className="text-gray-400">PG | 109 min | 20 Mar 2025</p>
            <p className="mt-4 text-gray-300">
              "Disney's Snow White" is a live-action musical reimagining of the classic 1937 film. The magical music adventure journeys back to the timeless story.
            </p>
            <div className="mt-4 flex space-x-4">
              <button className="bg-red-500 text-black px-4 py-2 rounded flex items-center">
                <FaPlay className="mr-2" />
                Trailer
              </button>
              <button className="bg-gray-800 text-black px-4 py-2 rounded flex items-center">
                <FaHeart className="mr-2" />
                Watchlist
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-xl font-bold">Today - {formattedDate}</h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sessions.map((session, index) => (
              <Link
                key={index}
                to="/seatselection"
                className="bg-gray-800 p-4 rounded block"
              >
                <p className="text-red-500 text-lg font-bold">{session.time}</p>
                <p className="text-gray-400">{session.type}</p>
                <p className="text-gray-400">{session.extras}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CinemaDetail;
