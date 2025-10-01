import * as React from 'react'

const CalendarTickSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 40 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M13.3335 3.83331V8.83331"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M26.6665 3.83331V8.83331"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M5.8335 15.65H34.1668"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M36.6668 32.1667C36.6668 33.4167 36.3168 34.6 35.7002 35.6C34.5502 37.5333 32.4335 38.8333 30.0002 38.8333C28.3168 38.8333 26.7835 38.2167 25.6168 37.1667C25.1002 36.7333 24.6502 36.2 24.3002 35.6C23.6835 34.6 23.3335 33.4167 23.3335 32.1667C23.3335 28.4833 26.3168 25.5 30.0002 25.5C32.0002 25.5 33.7835 26.3833 35.0002 27.7666C36.0335 28.95 36.6668 30.4833 36.6668 32.1667Z"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M27.4004 32.1667L29.0504 33.8167L32.6004 30.5333"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M35 14.6666V27.7666C33.7833 26.3833 32 25.5 30 25.5C26.3167 25.5 23.3333 28.4833 23.3333 32.1666C23.3333 33.4166 23.6833 34.6 24.3 35.6C24.65 36.2 25.1 36.7333 25.6167 37.1666H13.3333C7.5 37.1666 5 33.8333 5 28.8333V14.6666C5 9.66665 7.5 6.33331 13.3333 6.33331H26.6667C32.5 6.33331 35 9.66665 35 14.6666Z"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.9926 23.3333H20.0076"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M13.8237 23.3333H13.8387"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M13.8242 28.3334H13.8392"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default CalendarTickSVG
