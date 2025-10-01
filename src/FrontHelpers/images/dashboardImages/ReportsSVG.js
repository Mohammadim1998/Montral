import * as React from 'react'

const ReportsSVG = (props, width, height, stroke) => (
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
            opacity="0.4"
            d="M5 36.6665H35"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M9.33329 13.9668H6.66667C5.75 13.9668 5 14.7168 5 15.6335V30.0001C5 30.9168 5.75 31.6668 6.66667 31.6668H9.33329C10.25 31.6668 11 30.9168 11 30.0001V15.6335C11 14.7168 10.25 13.9668 9.33329 13.9668Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M21.3333 8.65039H18.6667C17.75 8.65039 17 9.40039 17 10.3171V30.0004C17 30.9171 17.75 31.6671 18.6667 31.6671H21.3333C22.25 31.6671 23 30.9171 23 30.0004V10.3171C23 9.40039 22.25 8.65039 21.3333 8.65039Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M33.3333 3.3335H30.6667C29.75 3.3335 29 4.0835 29 5.00016V30.0002C29 30.9168 29.75 31.6668 30.6667 31.6668H33.3333C34.25 31.6668 35 30.9168 35 30.0002V5.00016C35 4.0835 34.25 3.3335 33.3333 3.3335Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ReportsSVG
