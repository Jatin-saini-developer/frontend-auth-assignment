import { useState } from "react";
import SocialLogin from "./SocialLogin";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");

  const [method, setMethod] = useState("password");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form className="space-y-5">

      {/* EMAIL */}
      <div>
        <label className="text-sm font-medium text-gray-600">
          Email Address *
        </label>
        <input
          type="email"
          value={email}
          onChange={(e)=> setEmail(e.target.value)}
          className="w-full mt-1 bg-gray-200 rounded-md px-3 py-3 outline-none"
        />
      </div>

      {/* PASSWORD / OTP TOGGLE */}
      <div className="flex items-center gap-3">
        <div className="flex bg-gray-300 rounded-md overflow-hidden text-sm font-medium">
          <button
            onClick={() => setMethod("password")}
            className={`px-4 py-2 ${
              method === "password"
                ? "bg-amber-500 text-black"
                : "text-gray-600"
            }`}
          >
            Password
          </button>

          <button
            onClick={() => setMethod("otp")}
            className={`px-4 py-2 ${
              method === "otp" ? "bg-amber-500 text-black" : "text-gray-600"
            }`}
          >
            OTP
          </button>
        </div>

        {/* INPUT */}
        {method === "password" ? (
          <div className="flex-1 relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password *"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-200 rounded-md px-3 py-3 outline-none"
            />
            <button
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-sm"
            >
              👁
            </button>
          </div>
        ) : (
          <input
            type="text"
            placeholder="OTP *"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            className="flex-1 bg-gray-200 rounded-md px-3 py-3 outline-none"
          />
        )}
      </div>

      {/* FORGOT */}
      <div className="text-right text-sm text-gray-500 underline cursor-pointer">
        Forgot Your Password?
      </div>

      {/* LOGIN BUTTON */}
      <button className="w-full bg-amber-500 py-3 rounded-md font-semibold hover:opacity-90">
        Login
      </button>

      {/* SOCIAL */}
      <SocialLogin />
    </form>
  );
}

export default LoginPage;
