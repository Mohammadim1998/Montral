import * as React from 'react'

const PersonnelSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        // className="svgColor"
    >
        <path
            opacity="0.4"
            d="M29.9969 11.933C29.8969 11.9163 29.7802 11.9163 29.6802 11.933C27.3802 11.8497 25.5469 9.96634 25.5469 7.63301C25.5469 5.24968 27.4635 3.33301 29.8469 3.33301C32.2302 3.33301 34.1469 5.26634 34.1469 7.63301C34.1302 9.96634 32.2969 11.8497 29.9969 11.933Z"
            // stroke="#FDF6F6"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M28.2775 24.0666C30.5609 24.4499 33.0775 24.0499 34.8442 22.8666C37.1942 21.2999 37.1942 18.7333 34.8442 17.1666C33.0609 15.9833 30.5109 15.5833 28.2275 15.9833"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M9.9459 11.933C10.0459 11.9163 10.1626 11.9163 10.2626 11.933C12.5626 11.8497 14.3959 9.96634 14.3959 7.63301C14.3959 5.24968 12.4792 3.33301 10.0959 3.33301C7.71257 3.33301 5.7959 5.26634 5.7959 7.63301C5.81257 9.96634 7.6459 11.8497 9.9459 11.933Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M11.6641 24.0666C9.38079 24.4499 6.86413 24.0499 5.09746 22.8666C2.74746 21.2999 2.74746 18.7333 5.09746 17.1666C6.88079 15.9833 9.43079 15.5833 11.7141 15.9833"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M19.9998 24.3832C19.8998 24.3665 19.7831 24.3665 19.6831 24.3832C17.3831 24.2999 15.5498 22.4165 15.5498 20.0832C15.5498 17.6999 17.4665 15.7832 19.8498 15.7832C22.2331 15.7832 24.1498 17.7165 24.1498 20.0832C24.1331 22.4165 22.2998 24.3165 19.9998 24.3832Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M15.1492 29.6331C12.7992 31.1998 12.7992 33.7664 15.1492 35.3331C17.8159 37.1164 22.1826 37.1164 24.8492 35.3331C27.1992 33.7664 27.1992 31.1998 24.8492 29.6331C22.1992 27.8664 17.8159 27.8664 15.1492 29.6331Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default PersonnelSVG
