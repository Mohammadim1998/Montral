"use client"
import { useParams } from 'next/navigation'
import React from 'react'

const route = () => {

    const { cityName, areaName } = useParams()

    const ReqBody = {
        params: cityName, areaName
    }

    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div>
                <h1>{`${cityName} ${areaName}`}</h1>
            </div>
        </div>
    )
}

export default route
