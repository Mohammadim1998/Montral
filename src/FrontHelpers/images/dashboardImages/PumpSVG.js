import * as React from 'react'
const PumpSVG = (props, width, height) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
      fill="#00B69B"
      d="m16 6 2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6h-6Z"
    />
    </svg>
)
export default PumpSVG
