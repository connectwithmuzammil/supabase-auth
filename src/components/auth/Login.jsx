import { useState } from "react";
import { FaUserAlt, FaLock } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../helper/supabaseClient";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { email, password } = formData;

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
    } else {
      setMessage("✅ Login successful!");
      console.log("User:", data.user);
      // ✅ Redirect to dashboard after success
      navigate("/dashboard");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-6 font-body">
      <div className="flex w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Left Side - Illustration */}
        <div className="hidden md:flex md:w-1/2 bg-gray-100 items-center justify-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
            alt="Login illustration"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Side - Form */}
        <div className="w-full md:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
          <h2 className="text-3xl font-display font-bold text-gray-800 text-center mb-2">
            👋 Welcome Back
          </h2>
          <p className="text-gray-500 text-center mb-8 font-body">
            Please login to your account
          </p>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-6 font-body">
            {/* Email */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">
                Email
              </label>
              <div className="relative">
                <FaUserAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="text-sm font-medium text-gray-600 mb-1 block">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <FiEye /> : <FiEyeOff />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-gray-600">
                <input type="checkbox" className="rounded border-gray-300" />
                Remember me
              </label>
              <a href="#" className="text-indigo-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition font-display"
            >
              {loading ? "⏳ Logging in..." : "🔑 Login"}
            </button>
          </form>

          {/* Show message */}
          {message && (
            <p className="mt-4 text-center text-sm text-red-500 font-medium">
              {message}
            </p>
          )}

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-sm">OR</span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Social Login */}
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() =>
                supabase.auth.signInWithOAuth({ provider: "google",   options: {
                    redirectTo: "http://localhost:5173/dashboard", 
                  }, })
              }
              className="w-full sm:flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm hover:shadow-md transition text-sm font-medium font-body cursor-pointer"
            >
              <img
                src="https://www.svgrepo.com/show/355037/google.svg"
                alt="Google Logo"
                className="w-4 h-4"
              />
              <span className="text-gray-700 text-xs sm:text-sm">
                Sign up with Google
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                supabase.auth.signInWithOAuth({ provider: "github" })
              }
              className="w-full sm:flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-gray-900 text-white rounded-md shadow-sm hover:bg-gray-800 transition text-sm font-medium font-body cursor-pointer"
            >
              <img
                src="https://www.svgrepo.com/show/475654/github-color.svg"
                alt="GitHub Logo"
                className="w-4 h-4 brightness-0 invert"
              />
              <span className="text-xs sm:text-sm">Sign up with GitHub</span>
            </button>
          </div>

          {/* Sign up link */}
          <p className="mt-6 text-center text-sm text-gray-600 font-body">
            Don’t have an account?{" "}
            <Link
              to={"/signup"}
              className="text-indigo-600 hover:underline font-medium"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
