import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SalonRegImg from '../../../../images/clientImages/PNGImages/SalonReg.png'
import AttractSVG from '../../../../images/clientImages/SVGImages/AttractSVG'
import CheckSVG from '../../../../images/clientImages/SVGImages/CheckSVG'
import LogoDotsSVG from '../../../../images/clientImages/SVGImages/LogoDotsSVG'

const SalonReg = () => {
    const lng = FrontLang('client')

    return (
        <div className="w-full flex max-lg:flex-col items-center justify-between my-20 gap-10">
            <div className="flex flex-col gap-4 w-1/2 2xl:w-[35%] max-lg:w-full">
                <div className="w-[74px] h-[74px] rounded-full bg-primary flex items-center justify-center">
                    <LogoDotsSVG />
                </div>
                <h2 className="text-[28px] text-[#242424] font-bold">
                    {lng('registerYourSalonOnOurPlatform')}
                </h2>
                <h4 className="text-[15px] md:text-[18px] text-[#6A6A6A] leading-10">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                    با استفاده از طراحان گرافیک است چاپگرها و متون بلکه
                </h4>
                <div className="flex items-center gap-1 sm:gap-3 [&>div]:w-1/2">
                    <div className="flex items-center justify-start gap-2 px-2 sm:px-3 py-3 max-w-[236px] min-w-[150px] bg-white border border-[#F3F4F6] text-[#242424] text-[11px] lg:text-[13px] rounded-xl">
                        <div className="min-w-9 min-h-9 lg:min-w-12 lg:min-h-12 flex items-center justify-center bg-[#E7E4FF] rounded-lg [&>svg>*]:!fill-[#867AFD]">
                            <AttractSVG />
                        </div>{' '}
                        {lng('attractMoreClient')}
                    </div>
                    <div className="flex items-center justify-start gap-2 px-2 sm:px-3 py-3 max-w-[236px] min-w-[170px] bg-white border border-[#F3F4F6] text-[#242424] text-[11px] lg:text-[13px] rounded-xl">
                        <div className="min-w-9 min-h-9 lg:min-w-12 lg:min-h-12 flex items-center justify-center [&>svg]:scale-90 bg-[#E7E4FF] rounded-lg">
                            <CheckSVG />
                        </div>{' '}
                        {lng('easySchedulingManagement')}
                    </div>
                </div>
                <div className="p-3 min-w-[155px] border border-primary rounded-xl text-primary w-max text-center cursor-pointer max-lg:hidden">
                    {lng('moreInfo')}
                </div>
            </div>
            <img src={SalonRegImg.src} alt="" className="w-[45%] max-lg:w-[70%] max-sm:w-full" />
                <div className="p-3 w-[60%] border border-primary rounded-xl text-primary self-center text-center cursor-pointer text-[14px] lg:hidden">
                    {lng('moreInfo')}
                </div>
        </div>
    )
}

export default SalonReg
