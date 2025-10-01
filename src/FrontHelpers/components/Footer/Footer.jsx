import FrontLang from '../../Funcs/Langs/FrontLang'
import AppleSVG from '../../images/clientImages/SVGImages/AppleSVG'
import AndroidSVG from '../../images/clientImages/SVGImages/AndroidSVG'
import LogoSVG from '/public/icon/logo-login.svg'
import InstagramSVG from '../../images/clientImages/SVGImages/InstagramSVG'
import YoutubeSVG from '../../images/clientImages/SVGImages/YoutubeSVG'
import WhatsappSVG from '../../images/clientImages/SVGImages/WhatsappSVG'
import SupportSVG from '../../images/clientImages/SVGImages/SupportSVG'
import { BusinessDashboard } from '../../../context/BusinessDashboardProvider'
import { useContext } from 'react'

const Footer = () => {
    const lng = FrontLang('client')
    const { isMobile } = useContext(BusinessDashboard)

    return (
        <div
            className={`w-full flex items-center border-t my-10 border-[#E8E8E8] ${isMobile ? 'mb-14' : ''}`}
        >
            <div className="flex flex-col items-center gap-10 py-12 w-full lg:max-w-[1920px] mx-auto">
                <h2 className="text-[28px] text-[#170F49] flex items-center gap-2">
                    <div className="flex items-center gap-1 md:gap-2">
                        <img
                            src={LogoSVG.src}
                            alt="Logo"
                            className="max-w-[100px] max-h-[100px]"
                        />
                    </div>
                </h2>
                <h4 className="text-[14px] text-[#6B6B6B] px-4 text-center">
                    لورم ایپسوم متن ساختگی برای طراحان میباشد که با استفاده از
                    آن متن تستی مینویسند!
                </h4>
                <div className="flex items-center gap-3 s:gap-5 text-[#242424] text-[14px]">
                    <span>{lng('homePage')}</span>
                    <span>{lng('SelectedSalons')}</span>
                    <span>{lng('blog')}</span>
                    <span>{lng('aboutUs')}</span>
                    <span>{lng('contactUs')}</span>
                </div>
                <div className="w-[85%] border-t border-[#EFEFEF] p-5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-[#00409640] rounded-xl p-2.5">
                            <SupportSVG />
                        </div>
                        <div className="flex flex-col">
                            <h4 className="text-[14px] text-[#868686]">
                                {lng('support')}
                            </h4>
                            <h4 className="text-black tracking-wider">
                                <span className="text-primary">۰۲۱</span>
                                -۲۳۴۵۶۷۸
                            </h4>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <WhatsappSVG width="25" height="25" />
                        <YoutubeSVG width="25" height="25" />
                        <InstagramSVG width="22" height="22" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer
