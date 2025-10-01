import { useContext, useState } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ProfileCardSVG from '../../../../images/dashboardImages/ProfileCardSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const SmallSelectBar = ({ title, profile, client }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [activeItem, setActiveItem] = useState('basicInformation')

    const profileSelectBar = [
        'workingHoursSettings',
        'addressLocation',
        'salonImages',
        'salonProperties',
        'ListOfServices',
        'ListOfPersonnel',
    ]

    const getClassNames = (item) =>
        `w-full text-[12px] lg:text-[16px] whitespace-nowrap block p-2 rounded-md mt-2 cursor-pointer ${
            activeItem === item ? 'bg-[#F6F6F6]' : 'hover:bg-[#F6F6F6]'
        }`

    const handleClick = (item) => {
        setActiveItem(item)
    }

    return (
        !isMobile && (
            <div className="w-[20%] flex flex-col gap-10 sticky right-0 top-10">
                <h2 className="text-[#292D32] text-[20px] whitespace-nowrap lg:text-[24px]">
                    {title}
                </h2>
                <div className="w-[90%] bg-white rounded-xl p-3 border border-[#E7E7E7]">
                    <div className="flex items-center gap-3 text-[18px] lg:text-[20px] text-[#292D32] mb-4">
                        <ProfileCardSVG /> <h2>{lng('profile')}</h2>
                    </div>

                    <a
                        href="#basicInformation"
                        onClick={() => handleClick('basicInformation')}
                        className={getClassNames('basicInformation')}
                    >
                        {lng('basicInformation')}
                    </a>

                    {client ? (
                        <>
                            <a
                                href="#addressLocation"
                                onClick={() => handleClick('addressLocation')}
                                className={getClassNames('addressLocation')}
                            >
                                {lng('addressLocation')}
                            </a>
                            <a
                                href="#advancedSettings"
                                onClick={() => handleClick('advancedSettings')}
                                className={getClassNames('advancedSettings')}
                            >
                                {lng('advancedSettings')}
                            </a>
                        </>
                    ) : profile ? (
                        <>
                            {profileSelectBar?.map((item, index) => (
                                <a
                                    key={index}
                                    href={`#${item}`}
                                    onClick={() => handleClick(item)}
                                    className={getClassNames(item)}
                                >
                                    {lng(item)}
                                </a>
                            ))}
                        </>
                    ) : (
                        <>
                            <a
                                href="#Pricing"
                                onClick={() => handleClick('Pricing')}
                                className={getClassNames('Pricing')}
                            >
                                {lng('pricingAndServiceTimeDetermination')}
                            </a>
                            <a
                                href="#portfolio"
                                onClick={() => handleClick('portfolio')}
                                className={getClassNames('portfolio')}
                            >
                                {lng('portfolio')}
                            </a>
                            <a
                                href="#advancedSettings"
                                onClick={() => handleClick('advancedSettings')}
                                className={getClassNames('advancedSettings')}
                            >
                                {lng('advancedSettings')}
                            </a>
                        </>
                    )}
                </div>
            </div>
        )
    )
}

export default SmallSelectBar
