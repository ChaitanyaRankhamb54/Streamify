import React, { useState, useEffect } from "react";
import { FaGoogle, FaGithub, FaEye, FaEyeSlash } from "react-icons/fa";
import logo from "../../assets/logo.png";

const Authentication = ({ formType }) => {
  const [isLogin, setIsLogin] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [logindata, setLogindata] = useState({
    email: "",
    password: ""
  });
  const [signupdata, setSignupdata] = useState({
    username: "",
    email: "",
    password: ""
  });

  const [emailError, setEmailError] = useState("");        // Email error message
  const [passwordError, setPasswordError] = useState("");  // Password error message

  useEffect(() => {
    setIsLogin(formType);
  }, [formType]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    if (isLogin) {
      setLogindata((prev) => ({ ...prev, [name]: value }));
    } else {
      setSignupdata((prev) => ({ ...prev, [name]: value }));
    }

    // Clear error as user types
    if (name === "email") setEmailError("");
    if (name === "password") setPasswordError("");
  };

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePassword = (password) => {
    const hasLength = password.length >= 8;
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecialChar = /[!@#$%^&*]/.test(password);

    return hasLength && hasUppercase && hasLowercase && hasNumber && hasSpecialChar;
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();

    const email = isLogin ? logindata.email : signupdata.email;
    const password = isLogin ? logindata.password : signupdata.password;

    let valid = true;

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address");
      valid = false;
    }

    if (!validatePassword(password)) {
      setPasswordError("Password must be 8+ chars, with uppercase, lowercase, number, and special char");
      valid = false;
    }

    const dataToSend = isLogin ? logindata : signupdata;

    // Required fields
    const requiredFields = isLogin
      ? ["email", "password"]
      : ["name", "email", "password"];

    // Check for missing fields
    const missingFields = requiredFields.filter(
      (field) => !dataToSend[field] || dataToSend[field].trim() === ""
    );

    // if Form is valid, proceed with API call
    if (valid) {
      try {
        const response = await fetch(`http://localhost:8000/user/${isLogin ? "login" : "signup"}`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(isLogin ? logindata : signupdata),
        });

        const data = await response.json();
        console.log(data);

        if (response.ok) {
          console.log("Form submitted successfully");
        } else {
          console.error("Error submitting form: ", data.message);
        }
      } catch (error) {
        console.error("Network error:", error);
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#121212]">
      <div className="w-full max-w-md p-8 space-y-6 bg-[#242424] rounded-xl shadow-lg border border-[#484848]">
        {/* Logo */}
        <div className="flex items-center justify-center space-x-1">
          <p className='text-white/90 font-bold text-lg'>Streamify</p>
          <img src={logo} alt="Company Logo" className="h-8 w-auto" />
        </div>

        {/* Heading */}
        <h2 className="mt-2 text-center text-2xl font-bold tracking-tight text-white">
          {isLogin ? "Sign in to your account" : "Create a new account"}
        </h2>

        {/* Form */}
        <form className="mt-6 space-y-5">
          {/* Username */}
          {!isLogin && (
            <div>
              <label className="block text-sm font-medium text-gray-300">
                Username
              </label>
              <input
                type="text"
                name="username"
                value={signupdata.username}
                onChange={handleInputChange}
                className="mt-1 w-full rounded-md bg-[#363636] border border-[#484848] text-white px-3 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#606060]"
                placeholder="Enter your username"
              />
            </div>
          )}

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Email address
            </label>
            <input
              type="email"
              name="email"
              value={isLogin ? logindata.email : signupdata.email}
              onChange={handleInputChange}
              className={`mt-1 w-full rounded-md bg-[#363636] border ${emailError ? "border-red-500" : "border-[#484848]"} text-white px-3 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#606060]`}
              placeholder="Enter your email"
            />
            {emailError && <p className="mt-1 text-red-500 text-sm">{emailError}</p>}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-300">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={isLogin ? logindata.password : signupdata.password}
                onChange={handleInputChange}
                className={`mt-1 w-full rounded-md bg-[#363636] border ${passwordError ? "border-red-500" : "border-[#484848]"} text-white px-3 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#606060] pr-10`}
                placeholder="Enter your password"
              />
              <button
                type="button"
                className="absolute top-4 right-3 pr-2 text-gray-400 hover:text-gray-300"
                onClick={() => setShowPassword(!showPassword)}
              >
                {!showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {passwordError && <p className="mt-1 text-red-500 text-sm">{passwordError}</p>}
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-400">
              <input
                type="checkbox"
                className="h-4 w-4 rounded bg-gray-700 border-gray-600 text-indigo-500 focus:ring-indigo-400"
              />
              <span className="ml-2">Remember me</span>
            </label>
            <a href="/" className="text-sm text-indigo-400 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full flex justify-center rounded-md bg-indigo-500 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-600 transition"
            onClick={handleSubmitForm}
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <hr className="flex-grow border-gray-700" />
          <span className="text-gray-400 text-sm">Or continue with</span>
          <hr className="flex-grow border-gray-700" />
        </div>

        {/* Social Login */}
        <div className="flex gap-4">
          <button className="w-1/2 flex items-center justify-center gap-2 rounded-md border border-[#484848] bg-indigo-500 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition cursor-pointer">
            <FaGoogle className="text-white/80" /> Google
          </button>
          <button className="w-1/2 flex items-center justify-center gap-2 rounded-md border border-[#484848] bg-[#363636] px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 transition cursor-pointer">
            <FaGithub className="text-white/80" /> GitHub
          </button>
        </div>
      </div>
    </div>
  );
};

export default Authentication;
