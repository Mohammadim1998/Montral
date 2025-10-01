"use client";
import React from "react";
import FrontLang from "../../../Funcs/Langs/FrontLang";

const ErrorDataRequired = ({ children }) => {
  const lng = FrontLang("login-register");
  return (
    <div className=" flex justify-center s:text-[10px] sm:text-[11px] ">
      <button className="bg-red-500 text-red rounded-lg p-2 w-[80%] mx-auto">
        {children}
      </button>
    </div>
  );
};

export default ErrorDataRequired;
