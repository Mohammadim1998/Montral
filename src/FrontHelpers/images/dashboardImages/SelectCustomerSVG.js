import * as React from 'react'

const SelectCustomerSVG = (props, width, height, fill, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <circle cx="24" cy="24" r="24" fill="#5D38DE" />
        <rect
            width="32"
            height="32"
            transform="translate(8 8)"
            fill="#5D38DE"
        />
        <g opacity="0.4">
            <path
                d="M32.6668 34H27.3335"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M30 36.6663V31.333"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
        <path
            opacity="0.4"
            d="M24.2135 22.4937C24.0801 22.4803 23.9201 22.4803 23.7735 22.4937C20.6001 22.387 18.0801 19.787 18.0801 16.587C18.0668 13.3203 20.7201 10.667 23.9868 10.667C27.2535 10.667 29.9068 13.3203 29.9068 16.587C29.9068 19.787 27.3735 22.387 24.2135 22.4937Z"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M23.9867 37.0799C21.5601 37.0799 19.1467 36.4666 17.3067 35.2399C14.0801 33.0799 14.0801 29.5599 17.3067 27.4132C20.9734 24.9599 26.9867 24.9599 30.6534 27.4132"
            stroke="white"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default SelectCustomerSVG
