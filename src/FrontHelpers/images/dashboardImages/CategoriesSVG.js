import * as React from 'react'
const CategoriesSVG = (props, width, height) => (
    <svg
        width={width ? width : 14}
        height={height ? height : 16}
        viewBox="0 0 14 16"
        fill="none"
        {...props}
    >
        <path
            stroke="#4E4E4E"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.667}
            d="M3.664 14.667V6.334m0 8.333-2.5-2.5m2.5 2.5 2.5-2.5m4.167-10.833v8.333m0-8.333 2.5 2.5m-2.5-2.5-2.5 2.5"
        />
    </svg>
)
export default CategoriesSVG
