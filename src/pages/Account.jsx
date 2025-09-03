import React from "react";
import { FaCamera } from "react-icons/fa";

const Account = () => {
  return (
    <div className="max-w-md mx-auto bg-[#F6F8F6] h-screen">
      <div className="px-6 py-4 border-b border-gray-200 bg-white">
        <h1 className="text-lg font-medium text-gray-900">Account Settings</h1>
      </div>

      <div className="p-4">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-200">
              <img
                src="https://randomuser.me/api/portraits/women/65.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#6D25FE] p-1 rounded-full">
              <FaCamera size={12} className="text-white" />
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-lg font-semibold text-gray-900">Marry Doe</h2>
            <p className="text-sm text-gray-600">Marry@Gmail.Com</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-gray-700 leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consectetur Adipiscing Elit, Sed Diam
            Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
            Erat, Sed Diam
          </p>
        </div>

        <div className="border-t-1 border-b-1 border-dashed my-5"></div>
      </div>
    </div>
  );
};

export default Account;
