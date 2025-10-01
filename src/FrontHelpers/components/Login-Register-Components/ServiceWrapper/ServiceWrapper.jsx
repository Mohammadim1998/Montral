import React, { useState } from "react";
import "./ServiceWrapper.css";
import EducationCoursesSVG from "../../../images/EducationCoursesSVG";
import SpecialServicesSVG from "../../../images/SpecialServicesSVG";
import NailServicesSVG from "../../../images/NailServicesSVG";
import MakeupServicesSVG from "../../../images/MakeupServicesSVG";
import HairServicesSVG from "../../../images/HairServicesSVG";
import SkinServicesSVG from "../../../images/SkinServicesSVG";
import EyelashServicesSVG from "../../../images/EyelashServicesSVG";
import EyebrowServicesSVG from "../../../images/EyebrowServicesSVG";
import PermanentMakeupSVG from "../../../images/PermanentMakeupSVG";
import MassageServicesSVG from "../../../images/MassageServicesSVG";

const ServiceWrapper = ({ imageSrc, ID, name, Services, setServices, card }) => {
  const selectionHandle = (item) => {
    setServices((prevServices) => {
      const isAlreadySelected = prevServices.some((service) => service.ID === item.ID);
      if (isAlreadySelected) {
        return prevServices.filter((service) => service.ID !== item.ID);
      } else {
        return [...prevServices, item];
      }
    });
  };


  const SVGColorHandler = (ID) => {
    if (Services.includes(ID)) return "#ffffff";
    else return "#000000";
  };

  const renderIconHandler = () => {
    if (imageSrc === "educationCourses")
      return <EducationCoursesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "specialServices")
      return <SpecialServicesSVG width="40" height="40" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "nailServices")
      return <NailServicesSVG width="40" height="40" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "makeupServices")
      return <MakeupServicesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "hairServices")
      return <HairServicesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "skinServices")
      return <SkinServicesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "eyelashServices")
      return <EyelashServicesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "eyebrowServices")
      return <EyebrowServicesSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "permanentMakeup")
      return <PermanentMakeupSVG width="50" height="50" stroke={SVGColorHandler(ID)} />;
    if (imageSrc === "massageServices")
      return <MassageServicesSVG width="40" height="40" stroke={SVGColorHandler(ID)} />;
  };
  return (
    <div
      key={card.ID}
      onClick={() => selectionHandle(card)}
      className={`${Services.some((service) => service.ID === card.ID) ? "bg-[#B1C9E9]" : ""
        } flex flex-col items-center justify-between py-2 px-[6px] md:py-[14px] cursor-pointer border-[1px] rounded-[8px] w-[110px] h-[100px] border-[#2F2E41] hover:bg-[#B1C9E9]`}

    >
      {imageSrc ? renderIconHandler() : null}
      <span className="block text-tertiary text-sm text-center">
        {card.name ? card.name : card.ID}
      </span>
    </div>
  );
};

export default ServiceWrapper;
