import * as React from 'react'
const StickTopSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 28 24"
        fill="none"
        {...props}
    >
        <path
            fill="#334155"
            d="M0 14h27.866c-2.386 0-4.773 0-8.352-3L7.284.75C5.985-.34 4.004.588 4.004 2.287V12C4.003 14 0 14 0 14Z"
        />
    </svg>
)
export default StickTopSVG
