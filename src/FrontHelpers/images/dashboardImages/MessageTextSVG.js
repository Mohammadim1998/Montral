import * as React from 'react'
const MessageTextSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        stroke={stroke}
        {...props}
        viewBox="0 0 40 41"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M26.6668 3.8335H13.3335C6.66683 3.8335 3.3335 7.16683 3.3335 13.8335V35.5002C3.3335 36.4168 4.0835 37.1668 5.00016 37.1668H26.6668C33.3335 37.1668 36.6668 33.8335 36.6668 27.1668V13.8335C36.6668 7.16683 33.3335 3.8335 26.6668 3.8335Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M11.6665 16.3335H28.3332"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M11.6665 24.6665H23.3332"
            stroke={stroke}
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
export default MessageTextSVG
