import React, { useState, useEffect } from 'react';
import { Eye, EyeOff, Mail, Lock, Film, Check, AlertCircle, User2Icon } from 'lucide-react';
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../services/authService";

const LoginComponent = () => {

  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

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

  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-r from-zinc-900 to-red-900 flex items-center justify-center relative overflow-hidden">
      {/* Animated Background Glows */}
      <div className="absolute inset-0">
        <div className="absolute -top-16 -left-16 w-48 h-48 bg-red-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-20 -right-12 w-44 h-44 bg-pink-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-64 -left-8 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl animate-pulse delay-500"></div>
      </div>

      <div className="relative z-10 w-full max-w-3xl px-8">
        <div className={`transform transition-all duration-1500 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
        }`}>
          <div className="bg-gray-800 rounded-3xl p-8 shadow-2xl shadow-red-500/20 border border-gray-800">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-red-500 rounded-full mb-6">
                <Film className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-2">Welcome to Cinema</h1>
              {error && <p className="text-red-500 text-center mb-4">{error}</p>}
              <p className="text-gray-400 text-sm">Enter your account to continue</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <div className="relative">
                  <User2Icon htmlFor="username" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                  <input
                    id="username"
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter your user name"
                    className={`w-full pl-11 pr-4 py-3 bg-gray-800 text-white rounded-xl border-2 transition-colors focus:outline-none `}
                  />
                </div>
              </div>

              {/* Password Field */}
              <div>
                <div className="relative">
                  <Lock htmlFor="password" className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-red-500" />
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={`w-full pl-11 pr-12 py-3 bg-gray-800 text-white rounded-xl border-2 transition-colors focus:outline-none `}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Forgot Password */}
              <div className="text-left">
                <p className="mt-2">
                    <Link to="/forgotpassword" className="text-red-400 hover:underline">
                        Forgot password?
                    </Link>
                </p>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 disabled:bg-red-500/50 text-white font-medium py-3 rounded-xl transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed"
              >
                Log in
              </button>
            </form>

            {/* Divider */}
            <div className="my-8">
              <div className="border-t border-gray-700"></div>
            </div>

            {/* Sign Up Link */}
            <div className="text-center">
              <span className="text-gray-400">Don't have an account? </span>
              <Link to="/register" className="text-red-400 hover:underline">
                Sign up
              </Link>
              {/* <button
                onClick={navigateToSignUp}
                className="text-red-500 hover:text-red-400 font-medium transition-colors"
              >
                Sign Up
              </button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginComponent;