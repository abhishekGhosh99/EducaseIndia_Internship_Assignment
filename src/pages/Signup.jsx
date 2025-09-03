import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useNavigate } from "react-router-dom";

const Signup = () => {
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
      <h1 className="text-2xl font-bold text-gray-800">
        Create your PopX account
      </h1>

      <div className="space-y-3">
        {[
          "Full Name",
          "Phone number",
          "Email address",
          "Password",
          "Company name",
        ].map((label, idx) => (
          <div key={idx} className="space-y-1">
            <Label className="text-purple-600">
              {label}
              {label !== "Company name" && " *"}
            </Label>
            <Input
              placeholder={label}
              type={
                label === "Email address"
                  ? "email"
                  : label === "Password"
                  ? "password"
                  : "text"
              }
              required={label !== "Company name"}
            />
          </div>
        ))}

        <div className="space-y-2">
          <Label className="text-purple-600">Are you an Agency? *</Label>
          <RadioGroup required className="flex gap-6">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="yes" id="yes" />
              <Label htmlFor="yes">Yes</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="no" id="no" />
              <Label htmlFor="no">No</Label>
            </div>
          </RadioGroup>
        </div>
      </div>

      <Button
        type="submit"
        className="w-full bg-[#6D25FE] hover:bg-[#5c17e6] text-white"
      >
        Create Account
      </Button>
    </form>
  );
};

export default Signup;
