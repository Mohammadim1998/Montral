import * as React from 'react'

const NewServiceSVG = ({ props, width, height, fill, stroke }) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 49 48"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <rect
            x="0.671875"
            width="48"
            height="48"
            rx="24"
            fill={fill}
            fillOpacity="0.2"
        />
        <path
            d="M20.6719 14V17"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M28.6719 14V17"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.6719 25H27.6719"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.6719 29H24.6719"
            // stroke="#5D38DE"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M28.6719 15.5C32.0019 15.68 33.6719 16.95 33.6719 21.65V27.83C33.6719 31.95 32.6719 34.01 27.6719 34.01H21.6719C16.6719 34.01 15.6719 31.95 15.6719 27.83V21.65C15.6719 16.95 17.3419 15.69 20.6719 15.5H28.6719Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default NewServiceSVG
