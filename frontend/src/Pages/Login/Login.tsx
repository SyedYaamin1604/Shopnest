import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import LoginImg from "../../assets/login.png";
import Logo from "../../assets/Logo White.png";
import {
  FaStar,
  FaGoogle,
  FaFacebook,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

type FormData = {
  email: string;
  password: string;
  rememberMe: boolean;
};


const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log("Login data:", data);
    // Handle login logic here (e.g., call auth API, redirect, etc.)
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Left Section */}
      <div
        className="hidden md:flex md:w-1/2 min-h-screen bg-no-repeat bg-cover bg-center relative"
        style={{ backgroundImage: `url(${LoginImg})` }}
      >
        <div className="absolute inset-0 bg-(--primary)/80" />
        <div className="relative z-10 flex flex-col justify-between w-full p-10 lg:px-14 lg:py-8">
          <img
            className="w-48 h-16 object-cover object-center"
            src={Logo}
            alt="ShopNest"
          />
          <div className="flex flex-col gap-4 max-w-lg mb-16">
            <div className="flex items-center gap-1 text-[#FFD700] text-xl">
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
              <FaStar />
            </div>
            <p className="text-3xl xl:text-4xl italic font-semibold leading-snug text-(--secondary-text)">
              "ShopNest is where quality meets convenience. The best shopping
              experience in Pakistan."
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg select-none">
                <img src="https://placehold.co/12x12" alt="Hamza" className="w-full h-full rounded-full" />
              </div>
              <div>
                <p className="font-bold text-(--secondary-text) text-base">Hamza Ahmed</p>
                <p className="text-sm text-(--secondary-text)/60">
                  Verified Customer, Karachi
                </p>
              </div>
            </div>
          </div>
          <p className="text-xs tracking-widest uppercase text-(--secondary-text)/50">
            The Digital Atelier © 2024
          </p>
        </div>
      </div>

      {/* Right Section */}
      <div className="w-full md:w-1/2 min-h-screen flex items-center justify-center bg-(--secondary) px-6 py-8 md:px-14 lg:px-24">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="md:hidden flex justify-center mb-10">
            <span className="text-3xl font-black tracking-tight text-(--primary)">
              ShopNest
            </span>
          </div>

          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-(--primary-text) tracking-tight mb-1">
              Welcome back
            </h2>
            <p className="text-(--primary-text)/40 text-base">Sign in to your account</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
            {/* Email */}
            <div className="space-y-1.5">
              <label
                htmlFor="email"
                className="block text-[11px] font-bold uppercase tracking-widest text-(--primary-text)/40"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                className={`w-full h-12 px-4 rounded-lg border bg-gray-50 text-(--primary-text) placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-(--primary)/30 focus:border-(--primary) transition-all ${
                  errors.email
                    ? "border-red-400 bg-red-50 focus:ring-red-300 focus:border-red-400"
                    : "border-gray-200"
                }`}
                {...register("email", {
                  required: "Email address is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Please enter a valid email address.",
                  },
                })}
              />
              {errors.email && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-[11px] font-bold uppercase tracking-widest text-(--primary-text)/40"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className={`w-full h-12 px-4 pr-12 rounded-lg border bg-gray-50 text-(--primary-text) placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-(--primary)/30 focus:border-(--primary) transition-all ${
                    errors.password
                      ? "border-red-400 bg-red-50 focus:ring-red-300 focus:border-red-400"
                      : "border-gray-200"
                  }`}
                  {...register("password", {
                    required: "Password is required.",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters.",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-(--primary) transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FaEyeSlash size={16} /> : <FaEye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                  <span>⚠</span> {errors.password.message}
                </p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2.5 cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-gray-300 text-(--primary) focus:ring-(--primary)/20 accent-(--primary) cursor-pointer"
                  {...register("rememberMe")}
                />
                <span className="text-sm text-(--primary-text)/50 group-hover:text-(--primary-text)/40 transition-colors">
                  Remember me
                </span>
              </label>
              <Link
                to="/forgot-password"
                className="text-sm font-semibold text-(--primary) hover:opacity-70 transition-opacity"
              >
                Forgot password?
              </Link>
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-(--primary) text-(--secondary-text) font-bold rounded-lg hover:bg-(--primary)/94 active:scale-[0.98] transition-all duration-200 mt-2 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <svg
                    className="animate-spin h-4 w-4 text-(--secondary-text)"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                  Signing in…
                </>
              ) : (
                "Sign In"
              )}
            </button>

            {/* Divider */}
            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white px-4 text-[11px] uppercase tracking-widest text-gray-400">
                  or continue with
                </span>
              </div>
            </div>

            {/* Social Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 h-12 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors font-medium text-(--primary-text) text-sm cursor-pointer"
              >
                <FaGoogle size={16} className="text-red-500" />
                Google
              </button>
              <button
                type="button"
                className="flex items-center justify-center gap-2 h-12 bg-[#1877F2] text-white rounded-lg hover:bg-[#1565d8] transition-colors font-medium text-sm cursor-pointer"
              >
                <FaFacebook size={18} />
                Facebook
              </button>
            </div>
          </form>

          {/* Footer Link */}
          <p className="mt-10 text-center text-(--primary-text)/40 text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-(--primary) hover:opacity-70 transition-opacity inline-flex items-center gap-1 ml-0.5 group"
            >
              Create one{" "}
              <span className="group-hover:translate-x-1 transition-transform inline-block">
                →
              </span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;