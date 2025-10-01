import * as React from 'react'
const AngleSVG = ( props, width, height ) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 9}
        height={height ? height : 5}
        viewBox="0 0 9 5"
        fill="none"
        {...props}
    >
        <path
            fill="#242424"
            fillRule="evenodd"
            d="M8.818 4.823a.63.63 0 0 1-.878 0l-3.444-3.36-3.443 3.36a.63.63 0 0 1-.871-.008.599.599 0 0 1-.008-.85L4.057.178a.63.63 0 0 1 .878 0l3.883 3.789a.599.599 0 0 1 0 .857Z"
            clipRule="evenodd"
        />
    </svg>
)
export default AngleSVG
