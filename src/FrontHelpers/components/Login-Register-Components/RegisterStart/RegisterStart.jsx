"use client";
import React from "react";

import FrontLang from "../../../Funcs/Langs/FrontLang";
import RegisterWrapper from "../../Login-Register-Components/RegisterWrapper/RegisterWrapper";

const RegisterStart = ({ setRegisterStep }) => {
  const lng = FrontLang("login-register");
  const btnStartHandler = () => {
    setRegisterStep(2);
  };
  return (
    <RegisterWrapper className="flex flex-col justify-between h-full">
      <div className="h-full px-[18px] md:px-[47px] pt-4 md:pt-0 pb-6 md:pb-0 flex flex-col justify-between md:justify-normal">
        <div className="flex flex-col md:gap-10">
          <img
            className="mx-auto mt-5"
            src="/icon/page/business.png"
            alt="businessPeople"
          />
          <h3 className="pt-[70px] md:pt-0 pb-[45px] md:pb-0 text-center text-2xl md:text-4xl text-tertiary leading-9 font-bold">
            {lng("RegisterYourBeautySalon")}
          </h3>
          <p className="text-black text-center leading-10 tracking-widest text-base">
            با بیتیفو، سالن زیبایی خود را به ایران معرفی کنید و با پشتیبانی 24/7, مدیریت هوشمند و ساده‌ی سالن و زیباجویان خود را تجربه کنید.
          </p>
        </div>
        <div className="flex justify-center items-end">
          <button
            onClick={btnStartHandler}
            className="bg-primary md:mt-10 text-mainWhite w-[242px] h-16 rounded-xl text-2xl"
          >
            {lng("start")}
          </button>
        </div>
      </div>
    </RegisterWrapper>
  );
};

export default RegisterStart;
