import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import { useContext, useState } from 'react'
import ChildSVG from '../../../../images/dashboardImages/ChildSVG'
import ParkingSVG from '../../../../images/dashboardImages/ParkingSVG'
import ShelvesSVG from '../../../../images/dashboardImages/ShelvesSVG'
import BusSVG from '../../../../images/dashboardImages/BusSVG'
import AmenitiesSVG from '../../../../images/dashboardImages/AmenitiesSVG'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'

const SalonProperties = () => {
    const {
        isMobile,
        MainSalonProperties,
        setMainSalonProperties,
        MainSalonBenefits,
        setMainSalonBenefits,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const salonProperties = [
        {
            name: lng('childrenRoom'),
            title: 'childrenRoom',
            image: <ChildSVG />,
        },
        { name: lng('parking'), title: 'parking', image: <ParkingSVG /> },
        {
            name: lng('wardrobeShelves'),
            title: 'wardrobeShelves',
            image: <ShelvesSVG />,
        },
        {
            name: lng('closeToPublicTransportation'),
            title: 'closeToPublicTransportation',
            image: <BusSVG />,
        },
        { name: lng('amenities'), title: 'amenities', image: <AmenitiesSVG /> },
    ]
    const salonBenefits = [
        { name: lng('herbalProducts'), title: 'herbalProducts' },
        { name: lng('organicProducts'), title: 'organicProducts' },
        {
            name: lng('environmentallyFriendly'),
            title: 'environmentallyFriendly',
        },
        { name: lng('orginalProducts'), title: 'orginalProducts' },
    ]

    const handleClick = (item, index, parent, itemTitle) => {
        if (item.className.includes('bg-[#FAFAFA]')) {
            item.classList.replace('bg-[#FAFAFA]', 'bg-primary')
            item.classList.add('text-white')
            if (parent == 'salonProperties') {
                if (index == 4 || index == 2)
                    item?.classList.add('[&>*]:fill-white')
                else item?.classList.add('[&>*]:stroke-white')
                if (MainSalonProperties.includes(itemTitle)) {
                    setMainSalonProperties((prev) =>
                        prev.filter((title) => title !== itemTitle)
                    )
                } else {
                    setMainSalonProperties((prev) => [...prev, itemTitle])
                }
            } else if (parent == 'salonBenefits') {
                setMainSalonBenefits([...MainSalonBenefits, itemTitle])
            }
        } else {
            item.classList.replace('bg-primary', 'bg-[#FAFAFA]')
            item.classList.remove('text-white')
            if (parent == 'salonProperties') {
                setMainSalonProperties((prev) =>
                    prev.filter((i) => i !== itemTitle)
                )
                if (index == 4 || index == 2)
                    item?.classList.remove('[&>*]:fill-white')
                else item?.classList.remove('[&>*]:stroke-white')
            } else if (parent == 'salonBenefits') {
                setMainSalonBenefits((prev) =>
                    prev.filter((i) => i !== itemTitle)
                )
            }
        }
    }

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="salonProperties"
            >
                <div>{lng('salonProperties')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={`text-[#292D32] ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <p className="!text-[#575757] text-[14px] max-md:text-[12px]">
                    {lng(
                        'withAddPropetiesAndYourSalonFeaturesBuildTrustAndAttractCustomers'
                    )}
                </p>

                <h2 className="text-[14px] md:text-[20px]  my-5">
                    {lng('salonProperties')}<Optional />
                </h2>
                <div className="flex flex-wrap items-center gap-6">
                    {salonProperties?.map((item, index) => (
                        <div
                            className={`p-3 text-center  text-[12px] md:text-[18px] bg-[#FAFAFA] rounded-[10px] cursor-pointer flex items-center gap-2 ${MainSalonProperties.includes(item.title) ? (index == 4 || index == 2 ? '[&>svg>*]:fill-white bg-primary text-white' : '[&>svg>*]:stroke-white bg-primary text-white') : ''}`}
                            key={index}
                            onClick={(e) =>
                                handleClick(
                                    e.currentTarget,
                                    index,
                                    'salonProperties',
                                    item.title
                                )
                            }
                        >
                            {item.image} {item.name}
                        </div>
                    ))}
                </div>

                <h2 className="text-[14px] md:text-[20px]  my-5">
                    {lng('salonBenefits')}<Optional />
                </h2>
                <div className="flex flex-wrap items-center gap-6">
                    {salonBenefits?.map((item, index) => (
                        <div
                            className={`p-3 text-center text-[12px] md:text-[18px]  rounded-[10px] cursor-pointer ${MainSalonBenefits.includes(item.title) ? 'bg-primary text-white' : 'bg-[#FAFAFA]'}`}
                            key={index}
                            onClick={(e) =>
                                handleClick(
                                    e.currentTarget,
                                    index,
                                    'salonBenefits',
                                    item.title
                                )
                            }
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default SalonProperties
