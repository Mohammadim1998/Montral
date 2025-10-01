import * as React from 'react'
const CommentSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 18}
        viewBox="0 0 18 18"
        fill="none"
        {...props}
    >
        <path
            stroke="#606060"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.25}
            d="M16.5 8.583a6.982 6.982 0 0 1-.75 3.167 7.084 7.084 0 0 1-6.333 3.917 6.983 6.983 0 0 1-3.167-.75L1.5 16.5l1.583-4.75a6.983 6.983 0 0 1-.75-3.167A7.083 7.083 0 0 1 6.25 2.25a6.983 6.983 0 0 1 3.167-.75h.416A7.067 7.067 0 0 1 16.5 8.167v.416Z"
        />
    </svg>
)
export default CommentSVG
