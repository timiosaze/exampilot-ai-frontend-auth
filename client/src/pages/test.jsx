import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { GoDotFill } from "react-icons/go";
import { IoCheckmark } from "react-icons/io5";

const test = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [checkLength, setCheckLength] = useState(false);
  const [checkUppercase, setCheckUppercase] = useState(false);
  const [checkNumber, setCheckNumber] = useState(false);

  const validateName = async (name) => {
    console.log(name);
    if (name.length >= 8) setCheckLength(true);
    else setCheckLength(false);
    if (/[A-Z]/.test(name)) setCheckUppercase(true);
    else setCheckUppercase(false);
    if (/[0-9]/.test(name)) setCheckNumber(true);
    else setCheckNumber(false);
  };

  const checkPassword = [
    {
      label: "At least 8 characters long",
      value: checkLength,
    },
    {
      label: "Contains 1 uppercase character",
      value: checkUppercase,
    },
    {
      label: "Contains 1 number",
      value: checkNumber,
    },
  ];

  return (
    <div class="mx-6 mt-6 mb-1 w-100 ">
      <div>
        <label
          for="password"
          class="block mb-2 text-sm text-gray-900 dark:text-white"
        >
          Password
        </label>
      </div>
      <div className="relative">
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            validateName(e.target.value);
          }}
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          className="bg-white border placeholder:text-[#717784] border-gray-300 text-gray-900 text-sm rounded-lg w-full py-3.5 px-4 font-light focus:outline-none focus:ring-2 focus:ring-blue-500
        "
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-gray-600"
        >
          {showPassword ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>
      </div>
      {name && (
        <div className="text-xs">
          {checkPassword.map((item, index) => (
            <p key={index} className={`mb-1 font-medium`}>
              {item.value ? (
                <IoCheckmark className="inline  text-[#027A48]" />
              ) : (
                <GoDotFill className="inline" />
              )}{" "}
              <span className={`${item.value ? "text-[#027A48]" : ""}`}>
                {item.label}
              </span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
};
export default test;
