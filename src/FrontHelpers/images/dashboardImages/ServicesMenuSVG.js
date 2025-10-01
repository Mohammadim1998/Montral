import * as React from 'react'

const ServicesMenuSVG = (props, width, height, fill, stroke) => (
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
            opacity="0.4"
            d="M44.6663 24.6663V32.9997C44.6663 41.333 41.333 44.6663 32.9997 44.6663H22.9997C14.6663 44.6663 11.333 41.333 11.333 32.9997V22.9997C11.333 14.6663 14.6663 11.333 22.9997 11.333H31.333"
            stroke="#222E44"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M44.6663 24.6663H37.9997C32.9997 24.6663 31.333 22.9997 31.333 17.9997V11.333L44.6663 24.6663Z"
            stroke="#222E44"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ServicesMenuSVG
