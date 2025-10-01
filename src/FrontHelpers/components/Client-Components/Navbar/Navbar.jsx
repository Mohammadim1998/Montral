import FrontLang from '../../../Funcs/Langs/FrontLang'
import Button from '../DetailSalon/Shared/Button/Button'
import logoLight from '../../../images/clientImages/PNGImages/logoLight.png'
import MenuSVG from '../../../images/clientImages/SVGImages/MenuSVG'
import MonitorSVG from '../../../images/clientImages/SVGImages/MonitorSVG'
import AngleSVG from '../../../images/clientImages/SVGImages/AngleSVG'
import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'
import { useRouter } from 'next/navigation'
import CloseCircle from '@src/FrontHelpers/images/dashboardImages/CloseCircle'
import LogoSmallSVG from '@src/FrontHelpers/images/dashboardImages/LogoSmallSVG'

const Header = () => {
    const [isOpen, setIsOpen] = useState(false)
    const [isOpenHamMenu, setIsOpenHamMenu] = useState(false)
    const lng = FrontLang('client')
    const { isMobile } = useContext(BusinessDashboard)
    const router = useRouter()

    useEffect(() => {
        if (isMobile) setIsOpen(false)
    }, [isMobile])

    return (
        <>
            <div className="bg-primary rounded-[13px] lg:rounded-[20px] w-full h-[80px] flex items-center justify-between px-4 py-2 md:py-4">
                <div
                    className="md:hidden p-2 bg-white rounded-[5px] cursor-pointer"
                    onClick={() => setIsOpenHamMenu(true)}
                >
                    <MenuSVG />
                </div>
                <div className="flex w-max justify-between items-center gap-5">
                    <div className="flex items-center gap-1 md:gap-2">
                        <img
                            src={logoLight.src}
                            alt="Logo"
                            className="max-w-[100px] max-h-[100px]"
                        />
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-5">
                    <div
                        className="w-[112px] gap-1 cursor-pointer p-2 rounded-[10px] flex items-center justify-center bg-white"
                        onClick={() => setIsOpen((prev) => !prev)}
                    >
                        <span>{lng('menu')}</span>
                        <AngleSVG className={isOpen ? '' : 'rotate-180'} />
                    </div>
                    <Button
                        text={lng('yourBusiness')}
                        className="bg-white w-[112px]"
                    />
                </div>
                <div className="md:hidden p-1.5 bg-white rounded-[5px]">
                    <MonitorSVG />
                </div>
            </div>
            <div
                className={`fixed top-0 right-0 h-full w-[289px] !z-[99] bg-white shadow-sm p-4 transition-transform duration-300 ease-in-out ${isOpenHamMenu ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <button
                    className="absolute top-4 left-4"
                    onClick={() => setIsOpenHamMenu(false)}
                >
                    <CloseCircle width="30" height="30" stroke="#004096" />
                </button>
                <div className="mt-12">
                    <div className='-mr-5 -mt-5'>

                    <LogoSmallSVG width="169" height="70"/>
                    </div>
                    <div
                        onClick={() => {
                            router.push('/entry')
                            setIsOpen(false)
                        }}
                        className="px-3 py-2 rounded-[10px] text-[#1D1D1D] hover:bg-[#F3F4F6] cursor-pointer"
                    >
                        {lng('login')}
                    </div>
                    <div className="text-[#1D1D1D] px-3 py-2 rounded-[10px] hover:bg-[#F3F4F6] cursor-pointer">
                        {lng('registerYourSalon')}
                    </div>
                    <div className="text-[#1D1D1D] px-3 py-2 rounded-[10px] hover:bg-[#F3F4F6] cursor-pointer">
                        {lng('support')}
                    </div>
                    <div className="text-[#1D1D1D] px-3 py-2 rounded-[10px] hover:bg-[#F3F4F6] cursor-pointer">
                        {lng('aboutUs')}
                    </div>
                </div>
            </div>
            <div
                className={`w-[260px] bg-white absolute left-[70px] z-[99] shadow-sm rounded-2xl self-end p-4 mt-10 top-20 [&>div]:px-3 [&>div]:py-1 [&>div]:rounded-[10px] [&>div:hover]:bg-[#F3F4F6] [&>div]:cursor-pointer ${isOpen ? '' : 'hidden'}`}
            >
                <div onClick={() => router.push('/entry')}>{lng('login')}</div>
                <span className="w-full block h-[1px] bg-[#F4F4F4] my-3"></span>
                <div className="text-[#1D1D1D] my-2">
                    {lng('registerYourSalon')}
                </div>
                <div className="text-[#1D1D1D] my-2">{lng('support')}</div>
                <div className="text-[#1D1D1D]">{lng('aboutUs')}</div>
            </div>
            {isOpenHamMenu && (
                <div
                    className="fixed inset-0 bg-black opacity-50 !z-[98]"
                    onClick={() => setIsOpenHamMenu(false)}
                ></div>
            )}
        </>
    )
}

export default Header
