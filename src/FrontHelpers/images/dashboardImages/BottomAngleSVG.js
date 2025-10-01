import * as React from 'react'
const BottomAngleSVG = (props, width, height) => (
    <svg
        width={width ? width : 14}
        height={height ? height : 14}
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        stroke="#2e2b2b"
        strokeWidth="2"
        viewBox="0 0 24 24"
        {...props}
    >
        <path d="m19 9-7 7-7-7" />
    </svg>
)
export default BottomAngleSVG
