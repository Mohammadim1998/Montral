"use client";
import React, { useState } from "react";

import FrontLang from "../../../Funcs/Langs/FrontLang";
import RegisterWrapper from "../RegisterWrapper/RegisterWrapper";
import ErrorDataRequired from "../ErrorDataRequired/ErrorDataRequired";

const EnterInfo = ({
  name,
  setName,
  family,
  setFamily,
  setRegisterStep,
  isCheckedRull,
  setIsCheckedRull,
}) => {
  const lng = FrontLang("login-register");
  const [error, setError] = useState(false);

  // const handleOnChange = () => {
  //   setIsCheckedRull(!isCheckedRull);
  // };
  const submitHandler = () => {
    if (name && family) setRegisterStep(7);
    else setError(true);
  };

  return (
    <RegisterWrapper>
      {error ? (
        <ErrorDataRequired>{lng("enterInfo")}</ErrorDataRequired>
      ) : null}
      <div className="flex flex-col justify-between pb-6 h-[90vh] md:h-[600px] pt-[60px]">


        <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
          {lng("enterInfo")}
        </h3>
        <form
          className="flex flex-col gap-10 justify-center "
        >
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mx-auto  w-[278px] md:w-[330px] h-[40px]  s:p-4 sm:p-4  p-5 rounded-md bg-transparent border-2 border-midGray placeholder:text-sm"
            placeholder={lng("nameInfo")}
          />
          <input
            value={family}
            onChange={(e) => setFamily(e.target.value)}
            className="mx-auto w-[278px] md:w-[330px] h-[40px]  s:p-4 sm:p-4  p-5 rounded-md bg-transparent border-2 border-midGray placeholder:text-sm"
            placeholder={lng("familyInfo")}
          />

        </form>
        <div className="flex justify-center">
          <button onClick={submitHandler} className={`${!name || !family ? "bg-midSlate" : "bg-primary "} text-mainWhite w-[242px] h-[63px] rounded-lg text-2xl
            `}>
            {lng("continue")}
          </button>
        </div>
      </div>
    </RegisterWrapper>
  );
};

export default EnterInfo;
