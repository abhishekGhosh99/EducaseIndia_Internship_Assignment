import React from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    if (form.checkValidity()) {
      navigate("/account");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-6">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold text-gray-800 leading-7">
          Sign in to your PopX account
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>
      </div>

      <div className="space-y-4">
        <div className="relative">
          <input
            id="email"
            type="email"
            placeholder="Enter email address"
            required
            className="peer w-full rounded-md border border-gray-300 bg-transparent px-3 pt-2 pb-2 text-sm text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
          <label
            htmlFor="email"
            className="absolute left-3 -top-2 bg-white px-1 text-xs font-semibold text-purple-600"
          >
            Email Address
          </label>
        </div>

        <div className="relative">
          <input
            id="password"
            type="password"
            placeholder="Enter password"
            required
            className="peer w-full rounded-md border border-gray-300 bg-transparent px-3 pt-2 pb-2 text-sm text-gray-900 placeholder-gray-400 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
          />
          <label
            htmlFor="password"
            className="absolute left-3 -top-2 bg-white px-1 text-xs font-semibold text-purple-600"
          >
            Password
          </label>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full bg-[#6D25FE] text-white hover:bg-purple-700"
      >
        Login
      </Button>
    </form>
  );
};

export default Login;
