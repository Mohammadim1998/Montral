import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
// import BitifoAdsImg from '@src/FrontHelpers/images/dashboardImages/BitifoAds.png'
import BitifoAdsImg from '@src/FrontHelpers/images/dashboardImages/bitifoAds.png'
import BitifoAdsBgSVG from '@src/FrontHelpers/images/dashboardImages/BitifoAdsBgSVG'
import BitifoAdsEllipse1 from '@src/FrontHelpers/images/dashboardImages/BitifoAdsEllipse1.png'
import BitifoAdsEllipse2 from '@src/FrontHelpers/images/dashboardImages/BitifoAdsEllipse2.png'
import { useEffect } from 'react'

const BitifoAds = ({ setIsGoalPopupOpen }) => {
    const lng = FrontLang('dashboard')

    useEffect(() => {
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [])

    return (
        <div className="w-full max-w-[1920px] mx-auto relative z-50 flex justify-between max-lg:flex-col md:p-16 p-4 pt-10 md:pt-32 min-h-screen overflow-x-hidden">
            <button
                onClick={() => setIsGoalPopupOpen(false)}
                className="mt-4 bg-primary text-white px-4 py-2 rounded absolute right-4 lg:right-[104px] top-2 max-md:-top-4 max-md:right-0 max-md:scale-50 z-50"
            >
                {lng('back')}
            </button>
            <div className="flex flex-col gap-4 lg:mt-20 lg:mr-10 w-1/2 2xl:w-[42%] relative z-50 max-lg:w-full [&>h4]:text-[14px] [&>h4]:md:text-[18px] [&>h4]:text-[#6A6A6A] [&>h4]:leading-10">
                <h2 className="text-[35px] max-xl:text-[30px] max-md:text-[20px] text-[#222E44] font-bold mb-6">
                    با <span className="text-primary">بیتیفو ادز</span>{' '}
                    صندلی‌های خالی سالن شما همیشه پر خواهد بود!
                </h2>
                <h4>
                    با تبلیغ در بیتیفو، فروش خود را افزایش دهید و مطمئن شوید که
                    تمام پرسنل شما در طول ساعات کاری فرصت بیشتری برای ارائه
                    خدمات دارند.
                </h4>
                <h4>
                    بنگران لغوهای ناگهانی نباشید!  در کمترین زمان، تایم خالی رو
                    با مشتری جدید پر کنین و درآمدتون رو چند برابر کنین!
                </h4>
                <div className="text-primary cursor-pointer w-max text-[20px]">
                    {lng('comingSoon')}
                </div>
            </div>
            <div className="absolute left-0 top-0 w-full h-[90vh] [&>svg]:!object-cover [&>svg]:!scale-x-[140%]">
                <BitifoAdsBgSVG />
            </div>
            <img
                src={BitifoAdsImg.src}
                alt=""
                className="w-[35%] h-[448px] 2xl:h-[500px] min-w-[300px] object-contain max-lg:w-1/2 relative z-10 max-lg:mx-auto max-lg:bottom-10 max-md:bottom-20"
            />
            <img
                src={BitifoAdsEllipse1.src}
                alt=""
                className="absolute left-0 top-0 min-[1920px]:-left-[85px] max-[1920px]:-left-[50px] -z-10"
            />
            <img
                src={BitifoAdsEllipse2.src}
                alt=""
                className="absolute left-0 top-0 min-[1920px]:-left-[85px] max-[1920px]:-left-[50px] -z-10"
            />
        </div>
    )
}

export default BitifoAds
