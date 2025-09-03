import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Welcome = () => {
  return (
    <div className="flex flex-col h-screen items-center justify-end bg-white p-6">
      <div className="w-full p-1 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome to PopX</h1>
          <p className="text-md text-gray-500 mt-1">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit,
          </p>
        </div>

        <div className="space-y-3">
          <Link to="/signup" className="block">
            <Button className="w-full bg-[#6D25FE] hover:bg-purple-700">
              Create Account
            </Button>
          </Link>

          <Link to="/login" className="block">
            <Button
              variant="secondary"
              className="w-full bg-[#CFBAFA] text-black hover:bg-purple-300"
            >
              Already Registered? Login
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Welcome;
