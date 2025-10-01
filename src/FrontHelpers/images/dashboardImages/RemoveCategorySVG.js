import * as React from 'react'

const RemoveCategorySVG = ({ props, width, height, fill, stroke }) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect width="48" height="48" rx="24" fill={fill} fillOpacity="0.2" />
        <path
            d="M25.2601 15.6002L17.0501 24.2902C16.7401 24.6202 16.4401 25.2702 16.3801 25.7202L16.0101 28.9602C15.8801 30.1302 16.7201 30.9302 17.8801 30.7302L21.1001 30.1802C21.5501 30.1002 22.1801 29.7702 22.4901 29.4302L30.7001 20.7402C32.1201 19.2402 32.7601 17.5302 30.5501 15.4402C28.3501 13.3702 26.6801 14.1002 25.2601 15.6002Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M23.8899 17.0498C24.3199 19.8098 26.5599 21.9198 29.3399 22.1998"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M15 34H33"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default RemoveCategorySVG
