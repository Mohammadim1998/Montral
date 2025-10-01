import * as React from 'react'
const BusSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 23}
        height={height ? height : 22}
        viewBox="0 0 23 22"
        fill="none"
        {...props}
    >
        <path
            stroke="#292D32"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17 18v3M6 18v3m.5-6h1m8 0h1m-15-8v2m20-2v2M4 4h15M4 12h15m-7.5 0V4m-8 5c0-3.771 0-5.657 1.172-6.828C5.844 1.001 7.729 1 11.5 1c3.771 0 5.657 0 6.828 1.172C19.499 3.344 19.5 5.229 19.5 9v3c0 2.828 0 4.243-.879 5.121C17.743 18 16.328 18 13.5 18h-4c-2.828 0-4.243 0-5.121-.879C3.5 16.243 3.5 14.828 3.5 12V9Z"
        />
    </svg>
)
export default BusSVG
