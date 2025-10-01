import React from 'react'
import Slider from '../Slider/Slider'
import Reservation from '../Reservation/Reservation'
import AboutSalon from '../SalonInfoMain/AboutSalon'
import PersonalOfSalon from './PersonalOfSalon'

const SalonInfoMain = () => {
    return (
        <div className="w-full">
            <Slider />
            <Reservation />
            <PersonalOfSalon />
            <AboutSalon />
        </div>
    )
}

export default SalonInfoMain
