"use client";

import { useEffect, useState } from "react";
import { Home, Eye, EyeOff, Loader2, ArrowRight } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/router";
import toast from "react-hot-toast";
import { login } from "@/redux/actions/userAction";
import Image from "next/image";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [errors, setErrors] = useState({});

  const router = useRouter();
  const dispatch = useDispatch();
  const { loading, error, isAuthenticated, user, message } = useSelector((state) => state.user);

  useEffect(() => {
    if (isAuthenticated && user) {

      toast.success(message || "Login successful!");


      if (rememberMe && user.token) {
        localStorage.setItem("userToken", user.token);
      }


      router.push("/admin/dashboard");
    }
  }, [isAuthenticated, user, router, rememberMe, message]);

  useEffect(() => {
    if (error) {
      toast.error(error);
    }
  }, [error]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {

      dispatch(login(username, password));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!username) newErrors.username = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(username)) newErrors.username = "Please enter a valid email";
    if (!password) newErrors.password = "Password is required";
    else if (password.length < 6) newErrors.password = "Password must be at least 6 characters";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };



  return (
    <div className="flex min-h-screen">
      {/* Left sidebar with logo */}
      <div className="hidden lg:flex lg:w-1/3 flex-col bg-[#4F46E5] text-white p-8 justify-between">
        <div>
          <div className="flex items-center w-32 mb-12">
            <Image src="/ml.png" alt="myLodge logo" width={128} height={64} />
          </div>
          <h2 className="text-2xl font-semibold mb-4">Welcome back!</h2>
          <p className="text-white/80 mb-8">
            Log in to access your myLodge dashboard and manage your properties efficiently.
          </p>
        </div>
        <div className="mb-10">
          <p className="text-white/70 text-sm mb-3">New to myLodge?</p>
          <button className="flex items-center group text-sm font-medium">
            Create an account
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>

      {/* Right side with login form */}
      <div className="w-full lg:w-2/3 flex items-center justify-center p-6 bg-gray-50">
        <div className="w-full max-w-md">
          {/* Mobile logo - only visible on mobile */}
          <div className="flex lg:hidden justify-center mb-8">
            <div className="flex items-center w-28">
              <div className="flex items-center justify-center mr-2 bg-[#4F46E5] rounded-md p-1.5 text-white">
                <Home className="h-4 w-4" />
              </div>
              <span className="font-bold text-lg">myLodge</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign in to your account</h1>
              <p className="text-gray-500">Enter your details to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full h-12 px-3 rounded-md text-gray-700 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent"
                />
                {errors.username && (
                  <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                )}
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Password
                  </label>
                  <a href="/forgot-password" className="text-xs text-[#4F46E5] hover:underline">
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-12 px-3 text-gray-700 pr-10 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <Eye className="h-5 w-5" />
                    ) : (
                      <EyeOff className="h-5 w-5" />

                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-sm text-red-500">{errors.password}</p>
                )}
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-gray-300 text-[#4F46E5] focus:ring-[#4F46E5]"
                />
                <label htmlFor="remember" className="text-sm text-gray-600 cursor-pointer">
                  Remember me for 30 days
                </label>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full h-12 bg-[#4F46E5] hover:bg-[#4338CA] text-white rounded-md font-medium transition-all duration-200 flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign in"
                )}
              </button>

              <div className="text-center text-sm text-gray-500">
                <span>Dont have an account? </span>
                <a href="/register" className="text-[#4F46E5] font-medium hover:underline">
                  Sign up
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}