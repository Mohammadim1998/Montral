import React from 'react'
import Total from '../../CalendarDashboard-Components/Total/Total'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import MoreSVG from '../../../../images/dashboardImages/MoreSVG'
import NoteSVG from '../../../../images/dashboardImages/NoteSVG'
import './MainActivity.css'

const MainActivity = ({ handleEditBtn }) => {
    const lng = FrontLang('dashboard')
    return (
        <div className="">
            <div className="w-full relative z-[30] bg-mainWhite rounded-[10px] p-3 flex-col items-center text-[12px]">
                <div className="flex justify-between items-center">
                    <div className="flex gap-3 items-center">
                        <img
                            className="relative w-[50px] h-[50px] border-[2px] border-primary rounded-full"
                            src="/icon/page/Kimia.jpg"
                            alt="framecustomer"
                        />
                        <div className="note absolute h-5 w-5 bg-primary rounded-full top-[45px] flex justify-center items-center">
                            <NoteSVG width="20" height="20" stroke="white" />
                        </div>
                        <div className="flex-col">
                            <div className="flex gap-1">
                                <p className="text-[14px] font-semibold leading-7">
                                    {lng('reservationMaker')}
                                </p>
                            </div>
                            <p className="text-lightPrimary text-[10px] pt-1">
                                20 دی 1402
                            </p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-[2px] text-[10px] mt-2 mx-2">
                    <span className=" ">{lng('BookedBy')}</span>
                    <span>{lng('Kimia')}</span>
                </div>
            </div>

            <div className="w-[338px] h-[1px] bg-midSlate mx-2 mt-5"></div>
            <Total />

            <div className="flex justify-between items-center">
                <button className="bg-slateLight my-10 rounded-[20px] w-[153px] h-[38px] hover:bg-primary hover:text-mainWhite">
                    {lng('edit')}
                </button>
                <div className="border-[1px] border-midPrimary rounded-[5px] bg-mainWhite px-0.5 cursor-pointer">
                    <MoreSVG width="25" height="25" />
                </div>
            </div>
        </div>
    )
}

export default MainActivity
