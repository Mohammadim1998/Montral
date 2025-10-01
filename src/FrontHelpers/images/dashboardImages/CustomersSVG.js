import * as React from 'react'

const CustomersSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        stroke={stroke}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="svgColor"
    >
        <path
            opacity="0.4"
            d="M20.2668 18.1168C20.1001 18.1002 19.9001 18.1002 19.7168 18.1168C15.7501 17.9835 12.6001 14.7335 12.6001 10.7335C12.6001 6.65016 15.9001 3.3335 20.0001 3.3335C24.0834 3.3335 27.4001 6.65016 27.4001 10.7335C27.3834 14.7335 24.2334 17.9835 20.2668 18.1168Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.9332 24.2665C7.89987 26.9665 7.89987 31.3665 11.9332 34.0498C16.5165 37.1165 24.0332 37.1165 28.6165 34.0498C32.6499 31.3498 32.6499 26.9498 28.6165 24.2665C24.0499 21.2165 16.5332 21.2165 11.9332 24.2665Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default CustomersSVG
