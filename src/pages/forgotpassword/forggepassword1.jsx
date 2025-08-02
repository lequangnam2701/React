import React, { useState } from 'react';

 function RetrievePassword() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
   
    console.log('Retrieve password for:', email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black bg-opacity-90 relative">
      <img
        alt="Dark theater seats with dim lighting and stairs in the center"
        className="absolute inset-0 w-full h-full object-cover brightness-50"
        src="https://storage.googleapis.com/a1aa/image/6578d0ed-822d-4f40-014e-e4067f87fe7a.jpg"
      />
      <div className="relative bg-[#1f2126] border-t-[2px] border-[#c75a54] p-10 w-80 rounded-sm shadow-lg">
        <form onSubmit={handleSubmit} className="flex flex-col space-y-8">
          <input
            className="px-4 py-3 rounded-sm border border-white bg-transparent text-white placeholder-gray-300 focus:outline-none"
            placeholder="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
         <button
            className="bg-[#c75a54] text-black font-semibold text-xs uppercase py-3 rounded-sm tracking-widest hover:bg-[#b14e4a] transition"
            type="submit"
          >
            Retrieve Password
          </button>
        </form>
      </div>
    </div>
  );
}
export default RetrievePassword;

