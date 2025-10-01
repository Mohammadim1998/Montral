import React, { useContext, useState } from 'react'
import { useSelector } from 'react-redux'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
// import './HomeDashboard.css'

const HomeDashboard = ({
    setUserSelectedSalon,
    UserSelectedSalon,
}) => {
    const { finder, isMobile } = useContext(BusinessDashboard)
    const mainState = useSelector(
        (state) => state.SalonUserPanelReducer?.UserSalons
    )
    const [isOpen, setIsOpen] = useState(false)
    console.log({ UserSelectedSalon, mainState })
    return (
        <div
            className={`absolute  ${isMobile ? 'w-full top-[22%]' : 'w-[80%] right-[18%] top-[15%]'} `}
        >
            <div className=" w-full min-h-screen">
                <div
                    onClick={() => setIsOpen((prev) => !prev)}
                    className="bg-mainWhite flex items-center justify-between w-[250px] px-3 py-2 rounded-[10px]"
                >
                    <div>
                        {mainState[finder] ? (
                            mainState[finder]?.name
                        ) : (
                            <p>Loading...</p>
                        )}
                    </div>
                    <div
                        className={`font-bold text-mainWhite bg-transparent  flex justify-between items-center rounded-[20px] px-4 py-2 
                      ${isOpen ? 'border-b-[1px] border-mainSlate' : ''}`}
                    >
                        {isOpen ? (
                            <ArrowTopSVG width="15" height="15" />
                        ) : (
                            <ArrowBottomSVG width="15" height="15" />
                        )}
                    </div>
                </div>
                {isOpen && (
                    <ul
                        className={`bg-mainWhite absolute w-[250px] top-[65px] px-4 py-2   border-t-0 rounded-b-[20px] 
   `}
                    >
                        {mainState?.map((item, index) => (
                            <li
                                key={item._id}
                                onClick={() => {
                                    setUserSelectedSalon(item.SalonID)
                                    setIsOpen(!isOpen)
                                    // handleOpenFullPopUp()
                                }}
                                className="w-full hover:bg-lightIndigo my-1 rounded-[10px] px-2 py-0.5"
                            >
                                <span className="text-[12px] cursor-pointer text-primary">
                                    {item.name}
                                </span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    )
}

export default HomeDashboard
