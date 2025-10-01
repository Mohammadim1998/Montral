import * as React from 'react'
const SortSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 20 20"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M6.66797 16.6673V8.33398M6.66797 16.6673L4.16797 14.1673M6.66797 16.6673L9.16797 14.1673M13.3346 3.33398V11.6673M13.3346 3.33398L15.8346 5.83398M13.3346 3.33398L10.8346 5.83398"
            // stroke="#4E4E4E"
            stroke={stroke}
            strokeWidth="1.66667"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
export default SortSVG
