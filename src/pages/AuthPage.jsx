import { useState } from "react";
import LoginForm from "../components/LoginPage";
import SignupForm from "../components/SignUpPage";

function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 px-4">
      <div className="w-full max-w-md sm:max-w-lg bg-white rounded-lg shadow-md overflow-hidden">

        {/* TOP TABS */}
        <div className="flex bg-gray-300 text-sm sm:text-sm font-semibold">
          <button
            onClick={() => setActiveTab("login")}
            className={`flex-1 py-3 transition
              ${activeTab === "login"
                ? "bg-amber-500 text-black"
                : "text-gray-600"}
            `}
          >
            Log In
          </button>

          <button
            onClick={() => setActiveTab("signup")}
            className={`flex-1 py-3 transition
              ${activeTab === "signup"
                ? "bg-amber-500 text-black"
                : "text-gray-600"}
            `}
          >
            Sign Up
          </button>
        </div>

        {/* FORM BODY */}
        <div className="p-6 sm:p-6">
          {activeTab === "login" ? <LoginForm /> : <SignupForm />}
        </div>
      </div>
    </div>
  );
}

export default AuthPage;
