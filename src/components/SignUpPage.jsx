import { useState } from "react";
import SocialLogin from "./SocialLogin";

function SignUpPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");

  const [method, setMethod] = useState("otp");

  const [errors, setErrors] = useState({});

  const handleSignUp = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!email.trim()) {
      newErrors.email = "Email is required";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    console.log("Signup successful");
    setEmail("");
    setPassword("");
    setOtp("");
  };

  return (
    <form onSubmit={handleSignUp} className="space-y-5">
      {/* EMAIL */}
      <div>
        <label htmlFor="signupEmail" className="text-sm font-medium text-gray-600">
          Email Address *
        </label>

        <input
          id="signupEmail"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mt-1 bg-gray-200 rounded-md px-3 py-3 outline-none"
        />

        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email}</p>
        )}
      </div>

      {/* TOGGLE */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
        <div className="flex bg-gray-300 rounded-md overflow-hidden text-sm font-medium">
          <button
            type="button"
            onClick={() => setMethod("otp")}
            className={`px-4 py-2 ${
              method === "otp" ? "bg-amber-500" : "text-gray-600"
            }`}
          >
            OTP
          </button>

          <button
            type="button"
            onClick={() => setMethod("password")}
            className={`px-4 py-2 ${
              method === "password" ? "bg-amber-500" : "text-gray-600"
            }`}
          >
            Password
          </button>
        </div>

        {method === "otp" ? (
          <div className="flex-1 flex gap-2 ">
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              placeholder="OTP *"
              className="flex-1 bg-gray-200 rounded-md px-3 py-3 outline-none"
            />
            <button
              type="button"
              className="bg-gray-300 px-4 rounded-md text-sm"
            >
              Get OTP
            </button>
          </div>
        ) : (
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password *"
            className="flex-1 bg-gray-200 rounded-md px-3 py-3 outline-none"
          />
        )}
      </div>

      {/* MAILING LIST */}
      <label className="flex gap-2 text-sm">
        <input type="checkbox" />
        Join Our Mailing List
      </label>

      {/* RECAPTCHA UI */}
      <div className="border rounded-md p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <input type="checkbox" />
          <span>I'm not a robot</span>
        </div>
        <span className="text-xs text-gray-500">reCAPTCHA</span>
      </div>

      {/* REGISTER */}
      <button
        type="submit"
        className="w-full bg-amber-500 py-3 rounded-md font-semibold"
      >
        Register
      </button>

      {/* TERMS */}
      <p className="text-sm text-gray-600">
        By continuing, you agree to Terms and Conditions
      </p>

      {/* SOCIAL */}
      <SocialLogin />
    </form>
  );
}

export default SignUpPage;
