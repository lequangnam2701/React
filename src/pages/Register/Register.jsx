import React, { useState } from "react"; 

const Register = () => {
  const [email, setEmail]       = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      // Force ROLE_USER trong frontend
      const userData = { 
        email, 
        username, 
        password,
        roleName: "ROLE_USER" //  
      };
      
      // Mock API call - replace with your actual API
      const response = await fetch('http://localhost:8001/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });
      
      const data = await response.json();
      alert(data.message || "Đăng ký thành công!");
    } catch (err) {
      setError(err.message);
      alert(`Đăng ký thất bại: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-black relative font-inter ">
   
    <div
      className="absolute inset-0 bg-cover bg-center filter brightness-50"
      style={{
        backgroundImage:
          "url('https://storage.googleapis.com/a1aa/image/6578d0ed-822d-4f40-014e-e4067f87fe7a.jpg')",
      }}
    />

      {/* Centered form */}
      <div className="relative z-10 flex items-center justify-center h-full px-4">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 bg-opacity-90 p-8 rounded shadow-md w-full max-w-sm"
        >
          <h2 className="text-white text-2xl mb-6 text-center">Register</h2>

          {error && (
            <div className="bg-red-600 text-white p-2 rounded mb-4">
              {error}
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-400 mb-2" htmlFor="email">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-400 mb-2" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              required
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Nhập tên đăng nhập"
              className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-400 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2 rounded transition-colors
              ${loading 
                ? "bg-red-600 opacity-50 cursor-not-allowed" 
                : "bg-red-600 hover:bg-red-700 text-black"}`}
          >
            {loading ? "Đang xử lý..." : "Register"}
          </button>

          <div className="mt-4 text-center text-gray-400">
            <p>
              Already have an account?{" "}
              <a href="/login" className="text-red-500 hover:underline">
                Log in!
              </a>
            </p>
            <p className="mt-2">
              <a href="/forgot-password" className="text-red-500 hover:underline">
                Forgot password?
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;