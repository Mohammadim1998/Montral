import * as React from 'react'
const ChildSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            stroke="#323232"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15.893 10.853a1.51 1.51 0 0 1-1.168.591 1.526 1.526 0 0 1-1.166-.591M10.443 10.853a1.51 1.51 0 0 1-1.166.591 1.528 1.528 0 0 1-1.168-.591"
        />
        <path
            stroke="#323232"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12.002 20.337a8.334 8.334 0 0 0 8.034-6.136 2.21 2.21 0 0 0 0-4.396 8.328 8.328 0 0 0-16.068 0 2.21 2.21 0 0 0 0 4.396 8.333 8.333 0 0 0 8.034 6.136Z"
            clipRule="evenodd"
        />
        <path
            stroke="#323232"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M14.223 15.01a3.381 3.381 0 0 1-4.446 0M10.89 7.19a1.9 1.9 0 0 0 1.112.365 1.946 1.946 0 0 0 0-3.89"
        />
    </svg>
)
export default ChildSVG
