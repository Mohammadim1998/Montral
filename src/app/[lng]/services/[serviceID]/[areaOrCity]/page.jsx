"use client"
import { useParams } from 'next/navigation'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const route = () => {

    const { serviceID, areaOrCity } = useParams()
    const myState = useSelector(state => state.SalonUserPanelReducer.FilteredSalons)
    console.log(myState)

    const ReqBody = {
        params: `${serviceID},${areaOrCity}`
    }
    const dispatch = useDispatch()

    useEffect(() => {
        const ReqBody = {
            serviceID: serviceID,
            City: areaOrCity
        }
        console.log(ReqBody)
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div>
                <h1>{`${serviceID} ${areaOrCity}`}</h1>
                {
                    myState?.length ? myState?.map(item => (
                        <h1 key={item.name}>{item.name}</h1>
                    )) : (
                        <h1>There is no Salon with this service</h1>
                    )
                }
            </div>
        </div>
    )
}

export default route
