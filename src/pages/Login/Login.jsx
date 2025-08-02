import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const { token, username: returnedUsername } = await loginUser({ username, password });
      localStorage.setItem("token", token);
      localStorage.setItem("username", returnedUsername);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative font-inter">
   
      <div
        className="absolute inset-0 bg-cover bg-center filter brightness-50"
        style={{
          backgroundImage:
            "url('https://storage.googleapis.com/a1aa/image/6578d0ed-822d-4f40-014e-e4067f87fe7a.jpg')",
        }}
      />

 
      <div className="relative flex items-center justify-center h-full">
        <form
          onSubmit={handleSubmit}
          className="bg-gray-800 bg-opacity-90 p-8 rounded shadow-md w-full max-w-sm"
        >
          <h2 className="text-white text-2xl mb-6 text-center">Log in</h2>
          {error && <p className="text-red-500 text-center mb-4">{error}</p>}

          <div className="mb-4">
            <label className="block text-gray-400 mb-2" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="Enter username"
            />
          </div>

          <div className="mb-6">
            <label className="block text-gray-400 mb-2" htmlFor="password">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-2 rounded bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-red-600"
              placeholder="Enter password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-red-600 text-black py-2 rounded hover:bg-red-700 transition-colors"
          >
            Log in
          </button>

          <div className="mt-4 text-center text-gray-400">
            <p>
              Don't have an account?{" "}
              <Link to="/register" className="text-red-500 hover:underline">
                Sign up here!
              </Link>
            </p>
            <p className="mt-2">
              <Link to="/forgotpassword" className="text-red-500 hover:underline">
                Forgot password?
              </Link>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
  
};

export default Login;
