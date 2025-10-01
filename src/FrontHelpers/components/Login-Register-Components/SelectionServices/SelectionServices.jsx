"use client";
import mongoose from 'mongoose'
import React, { useEffect, useState } from "react";
import FrontLang from "../../../Funcs/Langs/FrontLang";
import RegisterWrapper from "../RegisterWrapper/RegisterWrapper";
import OverlayElseService from "../OverlayElseService/OverlayElseService";
import ServiceWrapper from "../ServiceWrapper/ServiceWrapper";
import ErrorDataRequired from "../ErrorDataRequired/ErrorDataRequired";
import { useDispatch, useSelector } from "react-redux";
import { addSalonCategoriesAction, getUserSalons } from "../../../redux/UserPanel/Salon/SalonUserPanelAction";

const SelectionServices = ({
  overlayService,
  setOverlayService,
  Services,
  setServices,
  setRegisterStep,
}) => {
  const lng = FrontLang("login-register");
  const [error, setError] = useState(false);
  const [FeaturesServicesData, setFeaturesServicesData] = useState([
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "educationCourses",
      imageSrc: "educationCourses",
      name: lng("educationCourses"),
      color : "#D8E2DC",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "specialServices",
      imageSrc: "specialServices",
      name: lng("specialServices"),
      color : "#ECE4DB",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "nailServices",
      imageSrc: "nailServices",
      name: lng("nailServices"),
      color : "#FFE5D9",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "makeupServices",
      imageSrc: "makeupServices",
      name: lng("makeupServices"),
      color : "#FFD7BA",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "hairServices",
      imageSrc: "hairServices",
      name: lng("hairServices"),
      color : "#FEC5BB",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "skinServices",
      imageSrc: "skinServices",
      name: lng("skinServices"),
      color : "#FCD5CE",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "eyelashServices",
      imageSrc: "eyelashServices",
      name: lng("eyelashServices"),
      color : "#FAE1DD",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "eyebrowServices",
      imageSrc: "eyebrowServices",
      name: lng("eyebrowServices"),
      color : "#D8E2DC",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "permanentMakeup",
      imageSrc: "permanentMakeup",
      name: lng("permanentMakeup"),
      color : "#ECE4DB",
      description : ""
    },
    {
      _id: new mongoose.Types.ObjectId(),
      ID: "massageServices",
      imageSrc: "massageServices",
      name: lng("massageServices"),
      color : "#F8EDEB",
      description : ""
    },
  ]);
  const dispatch = useDispatch()
  const btnContinueHandler = () => {
    if (Services.length >= 3) {

      setRegisterStep(10);
    } else {
      setError((error) => !error);
    }
  };
  const elseService = () => {
    setOverlayService((overlay) => !overlay);
  };

  useEffect(() => {
    let filterService = Services.filter(
      (service) => !FeaturesServicesData.some((data) => data.ID === service.ID)
    );

    filterService = filterService.map((item) => ({
      ID: item.ID,
      name: item.name || item.ID,
    }));

    const filterNew = FeaturesServicesData.filter(
      (item) => !filterService.some((service) => service.ID === item.ID)
    );

    setFeaturesServicesData([...filterNew, ...filterService]);
  }, [Services]);
  useEffect(() => {
    console.log("Updated Services:", Services);
  }, [Services]);
  return (
    <RegisterWrapper>
      {error ? (
        <ErrorDataRequired>{lng("AtLeastThreeBusinesses")}</ErrorDataRequired>
      ) : null}
      <div className="flex flex-col !relative justify-between pb-6 h-[90vh] md:h-[600px] pt-[60px]">
        {overlayService ? (
          <div className="">
            <OverlayElseService
              onElseService={elseService}
              Services={Services}
              setServices={setServices}
              FeaturesServicesData={FeaturesServicesData}
              setFeaturesServicesData={setFeaturesServicesData}
            />
          </div>
        ) : null}

        <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
          {lng("selectedService")}
        </h3>
        <h4 className=" tracking-[-5%] text-tertiary text-sm mt-6 md:mt-8 leading-9  text-center">
          {lng("AtLeastThreeBusinesses")}
        </h4>
        <div className="flex gap-2 items-center justify-center px-10 md:px-0  overflow-y-scroll max-h-[377px] flex-wrap">
          {FeaturesServicesData.map((item, index) => (
            <ServiceWrapper
              key={item.ID}
              ID={item.ID}
              imageSrc={item.imageSrc}
              name={item.name}
              Services={Services}
              setServices={setServices}
              card={item}
            />
          ))}
        </div>
        <div className="flex justify-center mt-4 ">
          <button onClick={elseService} className="border-[1.5px] border-[#222E44] bg-transparent text-[#222E44]  w-[188px] h-[40px]  rounded-[10px] text-sm ">
            <div className="flex justify-center gap-6 items-center">
              <img
                src="/icon/page/plusBtnServices.png"
                alt="plusIcon"
                className="s:w-[14px] s:h-[14px] sm:w-[16px] sm:h-[16px] md:w-[16px] md:h-[16px]  w-[24px] h-[24px]"
              />
              {lng("otherServices")}
            </div>
          </button>
        </div>

        <div className="flex justify-center mt-4">
          <button
            onClick={btnContinueHandler}
            className={`bg-primary text-mainWhite w-[242px] h-[48px] rounded-lg text-2xl`}
          >
            {lng("continue")}
          </button>
        </div>
      </div>
    </RegisterWrapper>
  );
};

export default SelectionServices;
