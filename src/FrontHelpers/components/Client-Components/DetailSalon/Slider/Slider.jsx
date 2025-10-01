import React, { useContext } from 'react'
import Image from 'next/image'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

//COMPONENTS
import ServicesList from './ServicesList'
import Button from '../Shared/Button/Button'
import SwiperSlider from './SwiperSlider'

//PNGS
import ArtlandImg from '../../../../images/clientImages/PNGImages/Artland.png'
import nailImg from '../../../../images/clientImages/PNGImages/nail.png'
//SVGS
import TimeSVG from '../../../../images/clientImages/SVGImages/TimeSVG'
import EyebrowsSVG from '../../../../images/clientImages/SVGImages/EyebrowsSVG'
import NailSVG from '../../../../images/clientImages/SVGImages/NailSVG'
import SkinSVG from '../../../../images/clientImages/SVGImages/SkinSVG'
import HairSVG from '../../../../images/clientImages/SVGImages/HairSVG'

const Slider = () => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
    const servicesData = [
        {
            id: 1,
            title: lng('all'),
            icon: "",
        },
        {
            id: 2,
            title: lng('nail'),
            icon: <NailSVG width="20" height="20" fill="#969696" />,
        },
        {
            id: 3,
            title: lng('skin'),
            icon: <SkinSVG width="20" height="20" fill="#969696" />,
        },
        {
            id: 4,
            title: lng('hair'),
            icon: <HairSVG width="13" height="21" fill="#969696" />,
        },

        {
            id: 5,
            title: lng('eyebrow'),
            icon: <EyebrowsSVG width="20" height="20" fill="#969696" />,
        },
     
     
    ]
    return (
        <>
            <div className="w-full min-h-fit">
                <SwiperSlider />
            </div>

            <div className="h-fit" style={{ position: 'relative', zIndex: 1 }}>
                <div className="w-full h-[44px]">
                    <ServicesList servicesData={servicesData} />
                </div>
            </div>
        </>
    )
}

export default Slider
