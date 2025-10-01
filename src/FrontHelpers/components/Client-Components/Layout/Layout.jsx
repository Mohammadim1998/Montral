import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../redux/UserPanel/Salon/SalonUserPanelAction'
import FrontLang from '../../../Funcs/Langs/FrontLang'

import Navbar from '../Navbar/Navbar'
import FullMap from '../../../images/clientImages/PNGImages/FullMap.png'
import SubHeader from '../Navbar/SubHeader'
import Hero from '../DetailSalon/Hero/Hero'

import FilterSVG from '../../../images/clientImages/SVGImages/FilterSVG'
// import MenuSquare from '../../../images/clientImages/SVGImages/menuSquare'

const SalonPageLayout = ({ children, className, detailsPage, salonsPage }) => {
    const lng = FrontLang('client')
    const SalonsState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )
    console.log('SalonsState', SalonsState)
    const dispatch = useDispatch()
    useEffect(() => {
        const ReqBody = {}
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    if (detailsPage)
        return (
            <div className={`w-full h-full mx-auto bg-white ${className}`}>
                <>
                    <div
                        style={{
                            backgroundImage: `url(${FullMap.src})`,
                            backgroundSize: 'cover',
                        }}
                        className="w-full bg-center mb-40 lg:mb-0 h-[420px] lg:min-h-[713px] bg-transparent lg:max-w-[1920px] mx-auto"
                    >
                        <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] relative">
                            <Navbar />
                        </div>
                        <Hero />
                    </div>
                    <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] lg:max-w-[1920px] bg-white mx-auto flex items-center flex-col">
                        {children}
                    </div>
                </>
            </div>
        )
    else if (salonsPage)
        return (
            <div className={`w-full h-full mx-auto bg-white ${className}`}>
                <>
                    <div
                        style={{
                            backgroundImage: `url(${FullMap.src})`,
                            backgroundSize: 'cover',
                        }}
                        className="w-full bg-center mb-40 lg:mb-0 h-[420px] lg:min-h-[713px] bg-transparent lg:max-w-[1920px] mx-auto"
                    >
                        <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] relative">
                            <Navbar />
                        </div>
                        <div className="w-[90%] max-lg:h-[310px] h-[250px] flex flex-col mx-auto bg-white rounded-xl border border-[#E8E8E8] relative top-[100px]">
                            <div className="flex items-center justify-center gap-2 mt-5">
                                {/* <MenuSquare
                                    width="20"
                                    height="20"
                                    fill="#575757"
                                /> */}
                                <h3 className="text-[#575757] text-[16px] leading-[20px] py-4">
                                    {lng('bitifo')} / {lng('nail')}
                                </h3>
                            </div>
                            <SubHeader
                                className="lg:border border-[#E8E8E8] mt-[-80px] lg:mt-[-20px] max-lg:top-[100px] max-lg:h-[250px] max-lg:bg-transparent max-lg:self-center max-lg:w-full"
                                salonsPage
                            />
                            <div className="absolute right-4 bottom-4 text-[#575757] max-lg:hidden">
                                <span className="text-primary">
                                    {SalonsState?.length}
                                </span>{' '}
                                سالن برای خدمات ناخن در لوکیشن تهران وجود دارد
                            </div>

                            <div className="max-lg:hidden rounded-[10px] absolute left-4 bottom-4 border border-[#575757] text-[#575757] cursor-pointer flex justify-center items-center gap-2 py-[5px] px-5 w-full md:w-max mt-4 md:mt-0">
                                <FilterSVG />
                                {lng('applyFilter')}
                            </div>
                        </div>
                    </div>
                    <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] lg:max-w-[1920px] bg-white mx-auto flex items-center flex-col">
                        {children}
                    </div>
                </>
            </div>
        )
    else
        return (
            <div className={`w-full h-full mx-auto bg-white ${className}`}>
                <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] lg:max-w-[1920px] bg-white mx-auto flex items-center flex-col">
                    <Navbar />
                    <SubHeader />
                    {children}
                </div>
            </div>
        )
}

export default SalonPageLayout
