'use client'

import React, { useContext } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'

const RegisterWrapper = ({ children }) => {
    const lng = FrontLang('registerPage')

    return (
        <div className=" w-full h-screen flex justify-center items-center bg-secondary">
            <div className="shadow-neumorphism  w-[95%] md:!w-[646px]   md:!min-h-[600px] rounded-2xl">
                {children}
            </div>
        </div>
    )
}

export default RegisterWrapper
// s:mt-5 s:mb-14 sm:mt-6 sm:mb-14 my-10  