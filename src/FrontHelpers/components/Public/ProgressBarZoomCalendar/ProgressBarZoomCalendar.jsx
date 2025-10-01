import React, { useState, useRef } from "react";

const ProgressBarZoomCalendar = ({ progress, handleClick }) => {
  const progressBarStyle = {
    width: `${progress}%`,
  };

  return (
    <div
      onClick={handleClick}
      className="rounded-[20px] w-full bg-mainWhite m-3"
    >
      <div
        className="bg-primary h-[10px] rounded-[20px]"
        style={progressBarStyle}
      ></div>
    </div>
  );
};

export default ProgressBarZoomCalendar;
