import * as React from 'react'

const HelpRepoSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 24 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M12 22.5C17.5228 22.5 22 18.0228 22 12.5C22 6.97715 17.5228 2.5 12 2.5C6.47715 2.5 2 6.97715 2 12.5C2 18.0228 6.47715 22.5 12 22.5Z"
            stroke="#5D38DE"
            strokeWidth="2"
        />
        <path
            d="M12 16.5C14.2091 16.5 16 14.7091 16 12.5C16 10.2909 14.2091 8.5 12 8.5C9.79086 8.5 8 10.2909 8 12.5C8 14.7091 9.79086 16.5 12 16.5Z"
            stroke="#5D38DE"
            strokeWidth="2"
        />
        <path
            opacity="0.5"
            d="M15 9.5L19 5.5"
            stroke="#5D38DE"
            strokeWidth="2"
        />
        <path
            opacity="0.5"
            d="M5 19.5L9 15.5"
            stroke="#5D38DE"
            strokeWidth="2"
        />
        <path opacity="0.5" d="M9 9.5L5 5.5" stroke="#5D38DE" strokeWidth="2" />
        <path
            opacity="0.5"
            d="M19 19.5L15 15.5"
            stroke="#5D38DE"
            strokeWidth="2"
        />
    </svg>
)

export default HelpRepoSVG
