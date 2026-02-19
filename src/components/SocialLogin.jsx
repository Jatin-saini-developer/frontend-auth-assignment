import React from "react";
import { FaGoogle, FaFacebookF, FaApple, FaPaypal } from "react-icons/fa";

const SocialLogin = () => {
  return (
    <div>
      <div className="border rounded-md p-4 flex flex-wrap justify-center items-center gap-5">
        <button className="w-10 h-10 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
          <FaGoogle />
        </button>

        <button className="w-10 h-10 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
          <FaFacebookF />
        </button>

        <button className="w-10 h-10 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
          <FaApple />
        </button>

        <button className="w-10 h-10 flex items-center justify-center border rounded-full hover:bg-gray-100 transition">
          <FaPaypal />
        </button>

        <span className="font-medium ml-2 text-sm sm:text-base">
          Login with Social Accounts
        </span>
      </div>
    </div>
  );
};

export default SocialLogin;
