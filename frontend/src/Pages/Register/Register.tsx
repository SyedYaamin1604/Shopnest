import { useState } from "react";
import { Link } from "react-router-dom";
import RegisterImg from "../../assets/register.png";
import Logo from "../../assets/Logo White.png";
import {
  FaCheck,
  FaGoogle,
  FaFacebook,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";
import { useForm } from "react-hook-form";
import type { FieldError } from "react-hook-form";

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeTerms: boolean;
  emailOffers: boolean;
};

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
      emailOffers: true,
    },
  });

  const passwordValue = watch("password", "");

  const onSubmit = async (data: FormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1200));
    console.log("Form Data:", data);
    // TODO: call your API here
  };

  const getStrength = (pwd: string) => {
    if (!pwd) return { bars: 0, label: "", color: "" };
    let score = 0;
    if (pwd.length >= 8) score++;
    if (pwd.length >= 12) score++;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++;
    if (/\d/.test(pwd)) score++;
    if (/[^A-Za-z0-9]/.test(pwd)) score++;
    if (score <= 1) return { bars: 1, label: "Weak", color: "bg-red-500" };
    if (score === 2) return { bars: 2, label: "Fair", color: "bg-yellow-500" };
    if (score <= 4)
      return { bars: 3, label: "Good", color: "bg-[var(--primary)]" };
    return { bars: 4, label: "Strong", color: "bg-green-500" };
  };

  const strength = getStrength(passwordValue);

  const labelClass =
    "block text-[11px] font-bold uppercase tracking-widest text-[var(--primary-text)]/50";

  const inputClass = (hasError: FieldError | undefined) =>
    `w-full h-12 px-4 rounded-lg border bg-gray-50 text-[var(--primary-text)] placeholder:text-gray-400 focus:outline-none focus:ring-2 transition-all ${
      hasError
        ? "border-red-400 bg-red-50 focus:ring-red-300 focus:border-red-400"
        : "border-gray-200 focus:ring-[var(--primary)]/30 focus:border-[var(--primary)]"
    }`;

  const ErrorMsg = ({ error }: any) =>
    error ? (
      <p className="text-xs text-var(--error) mt-1 flex items-center gap-1">
        <span>⚠</span> {error.message}
      </p>
    ) : null;

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-col md:flex-row flex-1">
        {/* ── Left panel ── */}
        <div
          className="hidden md:flex md:w-1/2 min-h-screen bg-no-repeat bg-cover bg-center relative flex-col justify-center p-16 lg:p-24 overflow-hidden"
          style={{ backgroundImage: `url(${RegisterImg})` }}
        >
          <div className="absolute inset-0 bg-(--primary)/90" />
          <div className="relative z-10 max-w-lg">
            <div className="mb-12">
              <img
                className="w-48 h-16 object-contain object-left"
                src={Logo}
                alt="ShopNest"
              />
            </div>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-(--secondary-text) tracking-tight leading-tight mb-8">
              Join 50,000+ happy shoppers
            </h1>
            <ul className="space-y-6">
              {[
                "Exclusive member-only deals",
                "Faster checkout experience",
                "Personalized recommendations",
              ].map((benefit) => (
                <li key={benefit} className="flex items-center gap-4">
                  <div className="bg-(--secondary)/10 p-1.5 rounded-full flex items-center justify-center shrink-0">
                    <FaCheck className="text-(--secondary-text) text-sm" />
                  </div>
                  <p className="text-(--secondary-text)/80 text-lg font-medium">
                    {benefit}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="absolute bottom-12 left-16 lg:left-24 text-(--secondary-text)/60 text-sm font-medium tracking-widest uppercase">
            EST. 2024 • THE DIGITAL ATELIER
          </div>
        </div>

        {/* ── Right panel ── */}
        <div className="flex-1 bg-(--secondary) flex items-center justify-center px-6 py-10 md:px-12 lg:px-20">
          <div className="w-full max-w-md">
            {/* Mobile logo */}
            <div className="md:hidden flex justify-center mb-8">
              <span className="text-2xl font-black tracking-tight text-(--primary)">
                ShopNest
              </span>
            </div>

            <div className="mb-10">
              <h2 className="text-3xl font-extrabold text-(--primary-text) tracking-tight mb-1">
                Create your account
              </h2>
              <p className="text-(--primary-text)/50 text-base">
                It's free and always will be
              </p>
            </div>

            <form
              className="space-y-5"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
            >
              {/* ── Name row ── */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="firstName" className={labelClass}>
                    First Name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="John"
                    autoComplete="given-name"
                    className={inputClass(errors.firstName)}
                    {...register("firstName", {
                      required: "First name is required.",
                      minLength: { value: 2, message: "Minimum 2 characters." },
                      pattern: {
                        value: /^[A-Za-z\s'-]+$/,
                        message: "Letters only.",
                      },
                    })}
                  />
                  <ErrorMsg error={errors.firstName} />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="lastName" className={labelClass}>
                    Last Name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="Doe"
                    autoComplete="family-name"
                    className={inputClass(errors.lastName)}
                    {...register("lastName", {
                      required: "Last name is required.",
                      minLength: { value: 2, message: "Minimum 2 characters." },
                      pattern: {
                        value: /^[A-Za-z\s'-]+$/,
                        message: "Letters only.",
                      },
                    })}
                  />
                  <ErrorMsg error={errors.lastName} />
                </div>
              </div>

              {/* ── Email ── */}
              <div className="space-y-1.5">
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  autoComplete="email"
                  className={inputClass(errors.email)}
                  {...register("email", {
                    required: "Email address is required.",
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                <ErrorMsg error={errors.email} />
              </div>

              {/* ── Password ── */}
              <div className="space-y-1.5">
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className={`${inputClass(errors.password)} pr-12`}
                    {...register("password", {
                      required: "Password is required.",
                      minLength: { value: 8, message: "Minimum 8 characters." },
                      validate: {
                        hasLetter: (v) =>
                          /[A-Za-z]/.test(v) ||
                          "Must contain at least one letter.",
                        hasNumber: (v) =>
                          /\d/.test(v) || "Must contain at least one number.",
                      },
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-(--primary) transition-colors"
                  >
                    {showPassword ? (
                      <FaEyeSlash size={16} />
                    ) : (
                      <FaEye size={16} />
                    )}
                  </button>
                </div>

                {/* Strength meter */}
                {passwordValue.length > 0 && (
                  <div className="pt-1 space-y-1.5">
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4].map((bar) => (
                        <div
                          key={bar}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                            bar <= strength.bars
                              ? strength.color
                              : "bg-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                    <p className="text-[11px] text-gray-400 font-medium">
                      Strength:{" "}
                      <span
                        className={`font-bold ${
                          strength.label === "Weak"
                            ? "text-(--error)"
                            : strength.label === "Fair"
                              ? "text-(--warning)"
                              : strength.label === "Good"
                                ? "text-(--primary)"
                                : "text-(--success)"
                        }`}
                      >
                        {strength.label}
                      </span>
                    </p>
                  </div>
                )}

                <ErrorMsg error={errors.password} />
              </div>

              {/* ── Confirm password ── */}
              <div className="space-y-1.5">
                <label htmlFor="confirmPassword" className={labelClass}>
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="••••••••"
                    autoComplete="new-password"
                    className={`${inputClass(errors.confirmPassword)} pr-12`}
                    {...register("confirmPassword", {
                      required: "Please confirm your password.",
                      validate: (value) =>
                        value === passwordValue || "Passwords do not match.",
                    })}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-(--primary) transition-colors"
                  >
                    {showConfirmPassword ? (
                      <FaEyeSlash size={16} />
                    ) : (
                      <FaEye size={16} />
                    )}
                  </button>
                </div>
                <ErrorMsg error={errors.confirmPassword} />
              </div>

              {/* ── Checkboxes ── */}
              <div className="space-y-3 py-1">
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-(--primary) cursor-pointer shrink-0"
                      {...register("agreeTerms", {
                        required: "You must accept the terms to continue.",
                      })}
                    />
                    <span className="text-sm text-(--primary-text)/50 leading-snug select-none">
                      I agree to the{" "}
                      <Link
                        to="/terms"
                        className="font-semibold text-(--primary) hover:opacity-70 transition-opacity"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        to="/privacy"
                        className="font-semibold text-(--primary) hover:opacity-70 transition-opacity"
                      >
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                  <ErrorMsg error={errors.agreeTerms} />
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 mt-0.5 rounded border-gray-300 accent-(--primary) cursor-pointer shrink-0"
                    {...register("emailOffers")}
                  />
                  <span className="text-sm text-(--primary-text)/50 leading-snug select-none">
                    Send me deals and offers via email
                  </span>
                </label>
              </div>

              {/* ── Submit ── */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-12 bg-(--primary) text-(--secondary-text) font-bold rounded-lg hover:bg-(--primary)/90 active:scale-[0.98] transition-all duration-200 cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <svg
                      className="animate-spin h-4 w-4 text-white"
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
                    Creating account…
                  </>
                ) : (
                  "Create Account"
                )}
              </button>

              {/* Success feedback */}
              {isSubmitSuccessful && (
                <p className="text-center text-sm text-(--success) font-medium">
                  Account created successfully! 🎉
                </p>
              )}

              {/* ── Divider ── */}
              <div className="relative py-2">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center">
                  <span className="bg-white px-4 text-[11px] uppercase tracking-widest text-(--primary-text)/50">
                    or continue with
                  </span>
                </div>
              </div>

              {/* ── Social ── */}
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

              <p className="text-center text-(--primary-text)/50 text-sm pt-2">
                Already have an account?{" "}
                <Link
                  to="/login"
                  className="font-bold text-(--primary) hover:opacity-70 transition-opacity inline-flex items-center gap-1 ml-0.5 group"
                >
                  Sign in{" "}
                  <span className="group-hover:translate-x-1 transition-transform inline-block">
                    →
                  </span>
                </Link>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;