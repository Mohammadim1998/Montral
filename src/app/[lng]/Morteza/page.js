'use client'

import React, { useEffect, useRef, useState } from 'react'
import Papa from 'papaparse'

import './page.css'

const Page = () => {
    const [fileData, setFileData] = useState(null)
    const [errorCustomer, setErrorCustomer] = useState([])
    const fileRef = useRef()

    const [parseData, setParseData] = useState([])
    const [finalData, setFinalData] = useState()

    useEffect(() => {
        if (!parseData || parseData.length === 0) return

        const outputs = []

        parseData.forEach((input) => {
            console.log(input)

            if (!input.salonName || input.salonName === '') return

            outputs.push(transformInput(input))
        })

        console.log(outputs)
        setFinalData(outputs)
    }, [parseData])
    console.log(finalData)
    console.log(parseData)
    const transformInput = (input) => {
        const services = input['serviceName']
            .split('\n')
            .map((serviceName, index) => {
                return {
                    serviceName: serviceName,
                    serviceType: input['serviceType'].split('\n')[index],
                    serviceCategory:
                        input['serviceCategory'].split('\n')[index],
                    pricingType: input['pricingType'].split('\n')[index],
                    duration: input['duration'].split('\n')[index],
                    price: input['price'].split('\n')[index],
                }
            })

        return {
            salonName: input['salonName'],
            salonAddress: input['salonAddress'],
            salonNumber: input['salonNumber']
                .split('\n')
                .map((num) => num.trim()),
            salonManager: input['salonManager'],
            workingDays: input['workingDays'],
            workingHours: input['workingHours'],
            instagramId: input['instagramId'],
            services: services,
        }
    }

    const csvReader = async (e) => {
        const file = e.target.files[0]
        setFileData(file)

        Papa.parse(file, {
            header: true,
            skipEmptyLines: '',
            // dynamicTyping: true,
            download: false,
            delimiter: ',',
            worker: true,
            complete: (result) => {
                console.log(result)
                const regex = /^[a-zA-Z]+$/
                const filteredResult = result?.data.filter(
                    (item) =>
                        item.FirstName && regex.test(item.FirstName) === true
                )
                const filteredErrors = result?.data.filter(
                    (item) => !regex.test(item.FirstName)
                )
                setFileData({
                    mainData: result.data,
                    filteredData: filteredResult,
                    errorList: filteredErrors,
                })

                if (result.data) {
                    setParseData(result.data)
                }
            },
        })
    }

    return (
        <div className="bg-white">
            <h1> hiiii sss</h1>
            <input ref={fileRef} type="file" onChange={csvReader} />

            <div></div>
        </div>
    )
}

export default Page
