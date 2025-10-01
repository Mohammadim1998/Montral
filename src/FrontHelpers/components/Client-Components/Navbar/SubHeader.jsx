import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../Funcs/Langs/FrontLang'
//components
import SelectBox from '../DetailSalon/Shared/SelectBox/SelectBox'
import Button from '../DetailSalon/Shared/Button/Button'
//SVGS
import CalendarSVG from '../../../images/clientImages/SVGImages/CalendarSVG'
import LocationSVG from '../../../images/clientImages/SVGImages/LocationSVG'
import SearchSVG from '../../../images/clientImages/SVGImages/SearchSVG'
import HairDryerSVG from '../../../images/clientImages/SVGImages/HairDryerSVG'
import EyebrowsSVG from '../../../images/clientImages/SVGImages/EyebrowsSVG'
import MassageSVG from '../../../images/clientImages/SVGImages/MassageSVG'
import NailSVG from '../../../images/clientImages/SVGImages/NailSVG'
import DatePicker from 'react-multi-date-picker'

const SubHeader = ({ className , salonsPage }) => {
    const lng = FrontLang('client')
    const { isMobile } = useContext(BusinessDashboard)

    const [isServiceOpen, setIsServiceOpen] = useState(false)
    useEffect(() => {
        if (isMobile) setIsServiceOpen(false)
    }, [isMobile])
    return (
        <>
            <div
                className={`bg-white rounded-[20px] w-[70%] mt-3 flex flex-col lg:flex-row items-center justify-between gap-3 p-4 mx-auto absolute md:bottom-[-30px] max-md:bottom-[-70px] lg:relative z-50 ${className}`}
            >
                <div className="w-full flex flex-col lg:flex-row items-center gap-3">
                    <SelectBox
                        icon={SearchSVG}
                        placeholder={lng('reserveServices')}
                        className="w-full lg:w-[50%]"
                        onClick={() => setIsServiceOpen((prev) => !prev)}
                        isOpen={isServiceOpen}
                    />
                    <SelectBox
                        icon={LocationSVG}
                        placeholder={lng('location')}
                        className="w-full lg:w-[30%]"
                    />
                    <SelectBox
                        icon={CalendarSVG}
                        placeholder={lng('timeAndDate')}
                        className="w-full lg:w-[20%]"
                        isDate
                    />
                </div>
                <Button
                    text={lng('search')}
                    className="bg-primary text-white w-full lg:w-[10%] h-[43px]"
                />
            </div>
            <div
                className={`w-[21%] min-w-[255px] shadow-md bg-white rounded-2xl self-start absolute ${salonsPage ? "top-[65%]" : "top-[78%]"} right-[15%] z-50 p-3 mt-2 [&>div]:px-2 [&>div]:py-1 [&>div]:rounded-[10px] [&>div:hover]:bg-[#F3F4F6] [&>div]:cursor-pointer [&>div]:flex [&>div]:items-center [&>div]:gap-3  ${isServiceOpen ? '' : 'hidden'}`}
            >
                <span className="mr-2 my-3 block">
                    {lng('selectYourService')}
                </span>
                <div className="text-[#3f2626]">
                    <div className="w-[53px] h-[53px] bg-[#F3F4F6] rounded-[5px] flex items-center justify-center">
                        <HairDryerSVG />
                    </div>
                    {lng('hairStyle')}
                </div>
                <div className="my-2">
                    <div className="w-[53px] h-[53px] bg-[#F3F4F6] rounded-[5px] flex items-center justify-center">
                        <EyebrowsSVG />
                    </div>
                    {lng('eyebrow')}
                </div>
                <div>
                    <div className="w-[53px] h-[53px] bg-[#F3F4F6] rounded-[5px] flex items-center justify-center">
                        <MassageSVG />
                    </div>
                    {lng('massage')}
                </div>
                <div>
                    <div className="w-[53px] h-[53px] bg-[#F3F4F6] rounded-[5px] flex items-center justify-center">
                        <NailSVG />
                    </div>
                    {lng('nail')}
                </div>
            </div>
        </>
    )
}

export default SubHeader
