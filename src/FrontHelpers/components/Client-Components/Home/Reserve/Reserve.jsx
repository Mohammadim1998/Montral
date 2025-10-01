import ReserveImg from '../../../../images/clientImages/PNGImages/Reserve.png'
import QRCode2 from '../../../../images/clientImages/PNGImages/QRCode2.png'
import LeftAngleSVG from '../../../../images/clientImages/SVGImages/LeftAngleSVG'
import AttractSVG from '../../../../images/clientImages/SVGImages/AttractSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const Reserve = () => {
    const lng = FrontLang('client')

    return (
        <div className="w-full my-10 flex max-lg:flex-col items-center justify-around">
            <div className="flex flex-col lg:max-w-[460px]">
                <div className="w-max p-2 border border-[#E8E8E8] bg-white rounded-lg">
                    <img src={QRCode2.src} alt="" />
                </div>
                <h2 className="text-[22px] md:text-[28px] text-[#242424] font-bold my-5">
                    {lng('nowGetTimeFromYourSalon')}
                </h2>
                <h4 className="md:text-[18px] text-[#6A6A6A] leading-10">
                    لورم ایپسوم متن ساختگی با تولید سادگی نامفهوم از صنعت چاپ، و
                    با استفاده از طراحان گرافیک است چاپگرها و متون بلکه
                </h4>
                <div className="hidden lg:flex items-center justify-between gap-3 mt-8 [&>div]:w-1/2 ">
                    <div className="flex items-center justify-start gap-2 p-2 pr-4 bg-[#F3F4F6] border border-[#E8E8E8] text-[#242424] text-[13px] rounded-xl">
                        <div className="p-2 bg-white rounded-lg">
                            <AttractSVG />
                        </div>{' '}
                        {lng('attractMoreClient')}
                    </div>
                    <div className="flex items-center justify-start gap-2 p-2 pr-4 bg-[#F3F4F6] border border-[#E8E8E8] text-[#242424] text-[13px] rounded-xl">
                        <div className="p-2 bg-white rounded-lg">
                            <AttractSVG />
                        </div>{' '}
                        {lng('attractMoreClient')}
                    </div>
                </div>
            </div>
            <div className="self-start mt-16 max-lg:hidden">
                <LeftAngleSVG />
            </div>
            <div className="flex items-center justify-between max-lg:gap-4 max-lg:w-full">
                <div className="flex flex-col gap-3 lg:!hidden">
                    <div className="self-end mt-16 relative right-4">
                        <LeftAngleSVG className="w-12" />
                    </div>
                    <div className="flex flex-col items-center justify-start max-w-[135px] gap-2 p-4 bg-[#F3F4F6] border border-[#E8E8E8] text-[#242424] text-[13px] rounded-xl">
                        <div className="p-2 bg-white rounded-lg">
                            <AttractSVG />
                        </div>{' '}
                        {lng('attractMoreClient')}
                    </div>
                    <div className="flex flex-col items-center justify-start max-w-[135px] gap-2 p-4 bg-[#F3F4F6] border border-[#E8E8E8] text-[#242424] text-[13px] rounded-xl">
                        <div className="p-2 bg-white rounded-lg">
                            <AttractSVG />
                        </div>{' '}
                        {lng('attractMoreClient')}
                    </div>
                </div>
                <img
                    src={ReserveImg.src}
                    alt="reserve"
                    className="max-lg:w-1/2 rounded-[20px]"
                />
            </div>
        </div>
    )
}

export default Reserve
