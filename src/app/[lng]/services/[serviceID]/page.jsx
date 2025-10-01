'use client'
import { useParams } from 'next/navigation'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const route = () => {
    const myState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )

    const { serviceID } = useParams()
    const decodedServiceName = decodeURIComponent(serviceID)
    const dispatch = useDispatch()
    console.log(decodedServiceName)

    useEffect(() => {
        const ReqBody = {
            serviceID: decodedServiceName,
        }
        console.log(ReqBody)
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <div>
                <h1>{decodedServiceName}</h1>
            </div>
            <h1 className="text-red">Salon with this service:</h1>
            <div>
                {myState?.length ? (
                    myState?.map((item) => <h1 key={item.name}>{item.name}</h1>)
                ) : (
                    <h1>There is no Salon with this service</h1>
                )}
            </div>
        </div>
    )
}

export default route
