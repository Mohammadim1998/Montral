import * as React from 'react'
const StarSVG = (props, width, height, stroke) => (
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
            d="M25.6499 9.1835L27.9999 13.8835C28.3166 14.5335 29.1666 15.1501 29.8832 15.2835L34.1333 15.9835C36.8499 16.4335 37.4833 18.4001 35.5333 20.3668L32.2166 23.6835C31.6666 24.2335 31.3499 25.3168 31.5333 26.1002L32.4832 30.2002C33.2332 33.4335 31.4999 34.7002 28.6499 33.0002L24.6666 30.6335C23.9499 30.2002 22.7499 30.2002 22.0333 30.6335L18.0499 33.0002C15.1999 34.6835 13.4666 33.4335 14.2166 30.2002L15.1666 26.1002C15.3499 25.3335 15.0333 24.2502 14.4833 23.6835L11.1666 20.3668C9.2166 18.4168 9.84993 16.4501 12.5666 15.9835L16.8166 15.2835C17.5332 15.1668 18.3833 14.5335 18.6999 13.8835L21.0499 9.1835C22.2999 6.6335 24.3666 6.6335 25.6499 9.1835Z"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M13.3335 8.8335H3.3335"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M8.3335 32.1665H3.3335"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M5.00016 20.5H3.3335"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
export default StarSVG
