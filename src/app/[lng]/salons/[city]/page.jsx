'use client'

import { useParams } from 'next/navigation'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonsByServiceID } from '../../../../FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const SalonsFoundByCity = () => {
    const myState = useSelector(
        (state) => state.SalonUserPanelReducer.FilteredSalons
    )
    console.log(myState)

    const { city } = useParams()
    const dispatch = useDispatch()

    useEffect(() => {
        const ReqBody = {
            City: city,
        }
        console.log(ReqBody)
        dispatch(getSalonsByServiceID(ReqBody))
    }, [])

    return (
        <div className="w-full h-screen flex flex-col justify-center items-center">
            <h1 className="text-red">Salon contains this city:</h1>
            <div>
                {myState?.length ? (
                    myState?.map((item) => (
                        <h1 key={item.name}>
                            {item.name} || {item?.LocationData?.City}
                        </h1>
                    ))
                ) : (
                    <h1>There is no Salon with this service</h1>
                )}
            </div>
        </div>
    )
}

export default SalonsFoundByCity
