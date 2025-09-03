import React from "react";
import { Routes, Route } from "react-router-dom";
import { Welcome, Login, Signup, Account } from "./pages/index";

const App = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="flex flex-col w-[340px] h-full max-h-screen bg-white shadow-lg rounded-md">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
