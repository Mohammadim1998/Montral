import * as React from 'react'

const NoteSVG = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect width="56" height="56" rx="15" fill={fill} fillOpacity="0.5" />
        <path
            d="M21.333 11.333V16.333"
            stroke="#222E44"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M34.667 11.333V16.333"
            stroke="#222E44"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.667 29.667H33.0003"
            stroke="#222E44"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M19.667 36.333H28.0003"
            stroke="#222E44"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M34.6667 13.833C40.2167 14.133 43 16.2497 43 24.083V34.383C43 41.2497 41.3333 44.683 33 44.683H23C14.6667 44.683 13 41.2497 13 34.383V24.083C13 16.2497 15.7833 14.1497 21.3333 13.833H34.6667Z"
            stroke="#222E44"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default NoteSVG
