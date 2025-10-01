import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import CardSVG from '@src/FrontHelpers/images/clientImages/SVGImages/CardSVG'
import ShowSVG from '@src/FrontHelpers/images/clientImages/SVGImages/ShowSVG'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import { useContext } from 'react'

const ColorSection = () => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('client')

    return (
        <>
            <div className="w-full mt-40 overflow-hidden flex pt-10 px-5 md:px-10 flex-col bg-white border border-[#E8E8E8] rounded-2xl relative">
                <CardSVG />
                <div className="text-[#333] text-[18px] md:text-[24px] mt-6 mb-10 font-semibold">
                    {lng('colorAsCommonElementHumanBeings')}
                </div>
                <div className="text-[#374151] leading-9">
                    {lng('hairColorIsOneOfImportant')}
                </div>
                <div className="text-[#374151] leading-9 mt-8">
                    {lng('hairColorIsOneOfImportant')}
                </div>
                <div className="text-[#333] text-[18px] md:text-[24px] mt-6 mb-10 font-semibold">
                    {lng('colorAsCommonElementHumanBeings')}
                </div>
                <div className="absolute left-0 bottom-0 h-[200px] w-full bg-gradient-to-t from-white to-transparent"></div>
            </div>
            <div className="mb-40 mt-5 p-3 flex items-center justify-center gap-3 mx-auto cursor-pointer bg-white border border-[#E8E8E8] rounded-lg">
                <h5 className="text-[14px] text-primary">{lng('showMore')}</h5>{' '}
                <ShowSVG />
            </div>
        </>
    )
}

export default ColorSection
