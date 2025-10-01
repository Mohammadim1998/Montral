import React from 'react'

function ProgressBar({ step }) {
    return (
        <div className={`bg-primary h-full rounded-[20px]
        ${step === 1 && "w-[20%]"}
        ${step === 2 && "w-[40%]"}
        ${step === 3 && "w-[70%]"}
        ${step === 4 && "w-[90%]"}
        `}>

        </div>
    )
}

export default ProgressBar