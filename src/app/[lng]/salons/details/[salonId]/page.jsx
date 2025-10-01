'use client'
// import Layout from '../../../../../FrontHelpers/components/Client-Components/Layout/Layout'
import MainContent from '../../../../../FrontHelpers/components/Client-Components/DetailSalon/MainContent/MainContent'
import Comments from '../../../../../FrontHelpers/components/Client-Components/DetailSalon/Comments/Comments'
import SimilarSalons from '../../../../../FrontHelpers/components/Client-Components/DetailSalon/SimilarSalons/SimilarSalons'
import Navbar from '../../../../../FrontHelpers/components/Client-Components/Navbar/Navbar'

import { useParams } from 'next/navigation'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'

const page = () => {
    const { salonId } = useParams()
    const dispatch = useDispatch()

    useEffect(() => {
        const ReqBody = {
            salonId,
        }
        console.log(ReqBody)
    }, [])
    return (
        // <Layout detailsPage>
        <div className="w-full px-[24px] md:px-[70px] pt-[16px] md:pt-[32px] lg:max-w-[1920px] bg-[#FEFEFE] mx-auto flex items-center flex-col">
            <Navbar />
            <MainContent />
            <Comments />
            <SimilarSalons neme="latest" />
        </div>
        // </Layout>
    )
}

export default page
