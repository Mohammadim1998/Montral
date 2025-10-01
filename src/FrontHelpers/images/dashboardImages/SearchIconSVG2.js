import * as React from 'react'

const SearchIconSVG = (props, width, height,stroke , className) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 32 33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M15.3332 28.5003C22.3288 28.5003 27.9998 22.8293 27.9998 15.8337C27.9998 8.83805 22.3288 3.16699 15.3332 3.16699C8.33756 3.16699 2.6665 8.83805 2.6665 15.8337C2.6665 22.8293 8.33756 28.5003 15.3332 28.5003Z"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className ? className : "stroke-[#575757]"}
            stroke={stroke}
        />
        <path
            opacity="0.4"
            d="M29.3332 29.8337L26.6665 27.167"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className ? className : "stroke-[#575757]"}
            stroke={stroke}
        />
      </svg>
)

export default SearchIconSVG
