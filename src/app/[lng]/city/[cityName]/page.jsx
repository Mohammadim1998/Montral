"use client"
import { useParams } from 'next/navigation'
import React from 'react'

const route = () => {

    const { cityName } = useParams()
    console.log(cityName)

    const ReqBody = {
        params: cityName
    }

    return (
        <div className="w-full h-screen flex justify-center items-center">
            <div>
                <h1>{cityName}</h1>
            </div>
        </div>
    )
}

export default route
