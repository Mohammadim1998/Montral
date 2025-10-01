import * as React from 'react'
const DumpSVG = (props, width, height) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            fill="#F93C65"
            d="m16 18 2.29-2.29-4.88-4.88-4 4L2 7.41 3.41 6l6 6 4-4 6.3 6.29L22 12v6h-6Z"
        />
    </svg>
)
export default DumpSVG
