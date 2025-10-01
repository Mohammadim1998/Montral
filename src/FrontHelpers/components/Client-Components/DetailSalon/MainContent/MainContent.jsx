import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

//COMPONENTS
import SalonInfoMain from '../SalonInfoMain/SalonInfoMain.jsx'
import SalonInfoSidebar from '../../DetailSalon/SalonInfoSidebar/SalonInfoSidebar'
//SVGS
// import MenuSquare from '../../../../images/clientImages/SVGImages/menuSquare'
import HeartSVG from '../../../../images/clientImages/SVGImages/HeartSVG'
import ShareSVG from '../../../../images/clientImages/SVGImages/ShareSVG'
import { useContext, useState } from 'react'
import Button from '../Shared/Button/Button'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'

const MainContent = () => {
    const lng = FrontLang('client')
    const { isMobile } = useContext(BusinessDashboard)
    const iconBtnClass =
        'flex items-center justify-center cursor-pointer bg-[#F3F4F6] rounded-[8px] w-[48px] h-[48px]'
    const [isOpenSalonInfoMobile, setIsOpenSalonInfoMobile] = useState(false)

    const handleOpenSalonInfoMobile = () => {
        setIsOpenSalonInfoMobile((prev) => !prev)
    }
    return (
        <div className="w-full my-4">
            {/* root content section */}
            <div className="flex items-center gap-2 my-6">
                {/* <MenuSquare width="20" height="20" fill="#575757" /> */}
                <h3 className="text-[#575757] text-[16px] leading-[20px] py-4">
                    {lng('bitifo')} / {lng('categories')} / سالن آرتلند
                </h3>
            </div>
            {/* Main Content Section */}
            <div className="flex items-center justify-between">
                <h1 className="text-[#292D32] text-[18px] md:text-[24px] font-bold">
                    سالن زیبایی آرتلند
                </h1>
                <div className="flex items-center gap-2 my-2">
                    <div className={iconBtnClass}>
                        <ShareSVG width="28" height="28" stroke="#004096" />
                    </div>
                    <div className={iconBtnClass}>
                        <HeartSVG width="28" height="28" fill="#004096" />
                    </div>
                </div>
            </div>
            {/* Slider and Sidebar */}
            <div className="w-full md:flex md:flex-row md:gap-2 lg:gap-4 xl:gap-8">
                <div className="w-full md:w-[60%] xl:w-[70%]">
                    <SalonInfoMain />
                </div>

                <div className="w-full md:w-[40%] xl:w-[30%]">
                    <div className="fixed bottom-0 left-0 right-0 z-20 md:relative md:bottom-auto md:left-auto md:right-auto">
                        {!isMobile && <SalonInfoSidebar />}
                        {isMobile && isOpenSalonInfoMobile && (
                            <SalonInfoSidebar
                                handleOpenSalonInfoMobile={
                                    handleOpenSalonInfoMobile
                                }
                            />
                        )}
                        {isMobile && !isOpenSalonInfoMobile && (
                            <div className="bg-[#FEFEFE] h-[100px] p-5">
                                <div
                                    onClick={handleOpenSalonInfoMobile}
                                    className="cursor-pointer border-[2px] border-[#E2E2E2] w-[55px] mx-auto mb-4"
                                ></div>
                                <div className="flex items-center gap-4">
                                    <div className="text-[#4E4E4E] text-[12px] xl:text-[18px] bg-[#F6F6F6] w-full h-10 px-2 rounded-[10px] flex items-center justify-between">
                                        <p>جمعه</p>
                                        <div className="text-[#D62020] flex items-center gap-2 text-[18px] md:text-[12px] xl:text-[18px]">
                                            <span className="text-[12px] xl:text-[18px]">
                                                {' '}
                                                بسته است
                                            </span>
                                            <div className="cursor-pointer">
                                                <ArrowBottomSVG
                                                    width="15"
                                                    height="15"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                    <Button
                                        text={lng('reserveSalon')}
                                        className="bg-primary h-10 w-full text-white text-[12px] md:text-[10px] xl:text-[18px]"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MainContent
