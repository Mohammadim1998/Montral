import React from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

const Total = ({ selectedService, isMobile }) => {
    const sumPrice = selectedService?.reduce((acc, cur) => {
        const prices = cur.Price.map((i) => i.value)
        const result = prices.reduce((acc, cur) => acc + cur, 0)
        return acc + result
    }, 0)

    const sumTime = selectedService?.reduce((acc, cur) => {
        const times = cur.Price.map((i) => i.time.value)
        const result = times.reduce(
            (resultAcc, resultCur) => +resultAcc + +resultCur,
            0
        )
        return result + acc
    }, 0)
    const lng = FrontLang('dashboard')
    return (
        <div
            className={`flex justify-between mx-2  ${isMobile ? ' text-[12px]' : 'my-5 text-[16px]'}`}
        >
            <p
                className={`text-lightGray ${isMobile ? 'text-[12px]' : 'text-[16px]'}`}
            >
                {lng('total')}
            </p>
            {sumPrice ? (
                <p
                    className={`text-lightGray ${isMobile ? 'text-[12px]' : 'text-[16px]'}`}
                >
                    {sumPrice} {lng('thousandTomans')} ({sumTime} {lng('hour')})
                </p>
            ) : (
                <p
                    className={`text-lightGray ${isMobile ? 'text-[12px]' : 'text-[16px]'}`}
                >
                    {lng('free')}
                </p>
            )}
        </div>
    )
}

export default Total
