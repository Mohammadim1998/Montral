"use client";
import React, { useState, useEffect } from "react";
import "./ConfirmNumber.css";

import FrontLang from "../../../Funcs/Langs/FrontLang";
import RegisterWrapper from "../RegisterWrapper/RegisterWrapper";
import OTPInput from "react-otp-input";
import { useDispatch } from "react-redux";
import {
  UserGusetOTPAction,
  UserRegisterAction,
} from "../../../redux/User/UserAction";

const ConfirmNumber = ({
  setRegisterStep,
  mobileNumber,
  otp,
  setOtp,
  timer,
  setTimer,
}) => {
  const lng = FrontLang("login-register");

  const dispatch = useDispatch();
  const handleForwardCode = async () => {
    const ReqBody = {
      body: {
        PhoneNumber: mobileNumber,
      },
    };

    const data = await dispatch(UserGusetOTPAction(ReqBody));
    if (data) setTimer(120);
  };

  useEffect(() => {
    if (timer > 0) {
      const intervalId = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);

      return () => clearInterval(intervalId);
    }
  }, [timer]);

  const formatTime = (timeInSeconds) => {
    const minutes = Math.floor(timeInSeconds / 60);
    const seconds = timeInSeconds % 60;
    return `${minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;
  };

  const registerHandler = async () => {
    const ReqBody = {
      body: {
        PhoneNumber: mobileNumber,
        isBusiness: true,
        OTPCode: otp,
      },
    };

    const data = await dispatch(UserRegisterAction(ReqBody));
    if (data) setRegisterStep(4);
  };

  return (
    <RegisterWrapper>
      <div className="flex flex-col pb-6 pt-3 items-center justify-between md:!justify-normal h-full">
        <img src="/icon/page/addPhoneNumber.png" alt="addPhoneNumber" />

        <div className="flex flex-col">
          <h3 className="mt-[77px] md:mt-0 mb-[40px] landing-[36px] text-center text-2xl text-tertiary leading-9 font-bold">
            {lng("confirmNumberTitle")}
          </h3>
          <div className="flex justify-center">
            <span className="text-darkSlate text-center font-normal s:text-[10px] sm:text-[12px] text-[14px]">
              {lng("enterCode1")}
            </span>
            <span className="text-darkSlate px-1 text-center font-normal s:text-[10px] sm:text-[12px] text-[14px]">
              {mobileNumber}
            </span>
            <span className="text-darkSlate text-center font-normal s:text-[10px] sm:text-[12px] text-[14px]">
              {lng("enterCode2")}
            </span>
          </div>
          <div className="inputOtpStyle  flex px-3 justify-center my-7">
            <OTPInput
              value={otp}

              onChange={setOtp}
              numInputs={5}
              inputStyle={{ width: '41px !important', height: "48px" }}
              renderSeparator={<span></span>}
              renderInput={(props) => <input {...props} />}
            />
          </div>
          <div className="flex gap-4 justify-center items-center">
            {timer > 0 ? (
              <div className="flex items-center gap-2">
                <img
                  className="s:w-[10px] s:h-[10px] sm:w-[8px] sm:h-[8px] md:w-[10px] md:h-[10px] w-[16px] h-[16px]"
                  src="/icon/page/clock.png"
                  alt=""
                />
                <div className="flex items-center w-full justify-between">
                  <span className="text-primary pl-1  text-[12px]">
                    {formatTime(timer)}
                  </span>
                  <span className="text-darkNessSlate  text-[12px]">
                    {lng("codeAgain")}
                  </span>
                </div>
              </div>
            ) : (
              <button
                onClick={handleForwardCode}
                className="bg-primary s:py-0.5 s:px-1 s:text-[10px] py-2 px-4 text-mainWhite rounded-md text-xs"
              >
                {lng("untilBtn")}
              </button>
            )}
            <p
              onClick={(e) => setRegisterStep(2)}
              className="cursor-pointer s:text-[9px] sm:text-[10px] md:text-[11px] lg:text-[12px] text-[14px] text-primary "
            >
              {lng("editNumber")}
            </p>
          </div>
        </div>
        <div className="flex mt-[73px] md:mt-8 justify-center">
          <button onClick={registerHandler} className={`${mobileNumber.length ? "bg-primary" : "bg-midSlate"} text-mainWhite  w-[242px] h-[63px] rounded-lg text-2xl`}>
            {lng("register")}
          </button>
        </div>
      </div>
    </RegisterWrapper>
  );
};

export default ConfirmNumber;
