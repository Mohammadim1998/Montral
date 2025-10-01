import * as React from 'react'
const PaperSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 28}
        height={height ? height : 30}
        viewBox="0 0 28 30"
        fill="none"
        {...props}
    >
        <path
            stroke="#292929"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.25}
            d="M17.458 20.175h-8.1M14.392 14.158H9.358"
        />
        <path
            stroke="#292929"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.25}
            d="m26.238 9.45-8.505-8.1a27.298 27.298 0 0 0-3.675-.225C4.623 1.125 1.473 4.605 1.473 15c0 10.41 3.15 13.875 12.585 13.875 9.45 0 12.6-3.465 12.6-13.875 0-2.13-.135-3.975-.42-5.55Z"
            clipRule="evenodd"
        />
        <path
            stroke="#292929"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.25}
            d="M16.895 1.25v3.99a5.045 5.045 0 0 0 5.046 5.045h4.427"
        />
    </svg>
)
export default PaperSVG
