import * as React from 'react'
const MenuSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 12}
        height={height ? height : 12}
        viewBox="0 0 12 12"
        fill="none"
        {...props}
    >
        <path
            fill="#004096"
            d="M6.75.938a.563.563 0 0 0 0 1.125h4.5a.562.562 0 1 0 0-1.126h-4.5ZM.75 5.438a.563.563 0 0 0 0 1.125h10.5a.562.562 0 1 0 0-1.125H.75ZM3.75 9.938a.562.562 0 1 0 0 1.124h7.5a.562.562 0 1 0 0-1.124h-7.5Z"
        />
    </svg>
)
export default MenuSVG
