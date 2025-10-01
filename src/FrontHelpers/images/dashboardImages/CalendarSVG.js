import * as React from 'react'

const CalendarSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="svgColor"
    >
        <path
            d="M13.3335 3.3335V8.3335"
            stroke={stroke}
            strokeWidth="2.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M26.6665 3.3335V8.3335"
            stroke={stroke}
            strokeWidth="2.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M5.8335 15.1499H34.1668"
            stroke={stroke}
            strokeWidth="2.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M35 14.1668V28.3335C35 33.3335 32.5 36.6668 26.6667 36.6668H13.3333C7.5 36.6668 5 33.3335 5 28.3335V14.1668C5 9.16683 7.5 5.8335 13.3333 5.8335H26.6667C32.5 5.8335 35 9.16683 35 14.1668Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M26.1577 22.8333H26.1726"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M26.1577 27.8333H26.1726"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.9926 22.8333H20.0076"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.9926 27.8333H20.0076"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M13.8237 22.8333H13.8387"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M13.8237 27.8335H13.8387"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default CalendarSVG
