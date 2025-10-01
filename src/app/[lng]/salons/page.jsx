'use client'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { useEffect } from 'react'
import Layout from '../../../FrontHelpers/components/Client-Components/Layout/Layout'
import Salons from '../../../FrontHelpers/components/Client-Components/ListOfSalons/Salons/Salons'
import ColorSection from '@src/FrontHelpers/components/Client-Components/ListOfSalons/ColorSection/ColorSection'
import Labels from '@src/FrontHelpers/components/Client-Components/ListOfSalons/Labels/Labels'

const SalonListingPage = () => {
    const SalonsState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )
    console.log('SalonsState', SalonsState)
    const dispatch = useDispatch()
    useEffect(() => {
        const ReqBody = {}
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    return (
        <Layout salonsPage>
            <Salons />
            <ColorSection />
            <Labels />
        </Layout>
    )
}

export default SalonListingPage
