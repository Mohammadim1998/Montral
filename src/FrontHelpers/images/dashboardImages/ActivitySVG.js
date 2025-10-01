import * as React from 'react'

const ActivitySVG = (props, width, height, fill) => (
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
            d="M44.6663 27.9997C44.6663 37.1997 37.1997 44.6663 27.9997 44.6663C18.7997 44.6663 11.333 37.1997 11.333 27.9997C11.333 18.7997 18.7997 11.333 27.9997 11.333C37.1997 11.333 44.6663 18.7997 44.6663 27.9997Z"
            stroke="#222E44"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M34.1838 33.2999L29.0171 30.2166C28.1171 29.6833 27.3838 28.3999 27.3838 27.3499V20.5166"
            stroke="#222E44"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ActivitySVG
