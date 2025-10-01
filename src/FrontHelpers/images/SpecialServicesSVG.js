import * as React from 'react'
const SpecialServicesSVG = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.width}
        height={props.width}
        fill="none"
        {...props}
    >
        <path
            stroke={props.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M20 23.15a7.6 7.6 0 1 0 0-15.2 7.6 7.6 0 0 0 0 15.2Z"
        />
        <path
            stroke={props.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M20 26.25c5.91 0 10.7-4.79 10.7-10.7 0-5.91-4.79-10.7-10.7-10.7-5.91 0-10.7 4.79-10.7 10.7 0 5.91 4.79 10.7 10.7 10.7Z"
        />
        <path
            stroke={props.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M9.2 15.55H6.3c0 7.5 6.1 13.7 13.7 13.7s13.7-6.1 13.7-13.7h-2.9M20 11.05c2.5 0 4.5 2 4.5 4.5M21.85 29.25h-3.6v2.3h3.6v-2.3Z"
        />
        <path
            stroke={props.stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M28.15 33.45c-5.4-2.6-10.8-2.5-16.3 0v1.7h16.3v-1.7Z"
        />
    </svg>
)
export default SpecialServicesSVG
