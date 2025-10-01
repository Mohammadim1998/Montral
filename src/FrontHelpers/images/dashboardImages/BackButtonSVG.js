import * as React from 'react'
const BackButtonSVG = (props, width, height) => (
    <svg
        width={width ? width : 22}
        height={height ? height : 23}
        viewBox="0 0 22 23"
        fill="none"
        {...props}
    >
        <path
            stroke="#000"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16.041 9.209h-6.91a3.173 3.173 0 0 0 0 6.346h4.16m2.75-6.346L13.98 7.305m2.062 1.904-2.062 1.903"
        />
        <path
            stroke="#000"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M20.166 11.5c0 4.32 0 6.482-1.342 7.824-1.343 1.342-3.503 1.342-7.824 1.342-4.322 0-6.482 0-7.825-1.342C1.833 17.98 1.833 15.82 1.833 11.5c0-4.322 0-6.482 1.342-7.825C4.518 2.333 6.678 2.333 11 2.333c4.32 0 6.482 0 7.824 1.342.892.893 1.192 2.147 1.292 4.158"
        />
    </svg>
)
export default BackButtonSVG
