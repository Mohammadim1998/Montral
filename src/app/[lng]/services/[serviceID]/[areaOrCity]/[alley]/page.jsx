'use client'
import { useParams } from 'next/navigation'
import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const route = () => {
    const { serviceID, areaOrCity, alley } = useParams()

    const dispatch = useDispatch()
    const myState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )
    useEffect(() => {
        const ReqBody = {
            serviceID: serviceID,
            Alley: alley,
        }
        console.log(ReqBody)
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div>
                <h1>{`${serviceID} ${areaOrCity} ${alley}`}</h1>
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
