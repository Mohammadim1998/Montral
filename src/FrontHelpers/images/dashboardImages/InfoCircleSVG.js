import * as React from 'react'

const InfoCircleSVG = (props, width, height,stroke="#D0E0F5") => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 25 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M12.75 22C18.25 22 22.75 17.5 22.75 12C22.75 6.5 18.25 2 12.75 2C7.25 2 2.75 6.5 2.75 12C2.75 17.5 7.25 22 12.75 22Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.34"
            d="M12.75 8V13"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.34"
            d="M12.7446 16H12.7536"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default InfoCircleSVG
