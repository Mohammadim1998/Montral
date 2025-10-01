import * as React from 'react'
const SvgComponent = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={24}
        fill="none"
        {...props}
    >
        <path
            fill="#717171"
            d="M14.5 21.75h-6C3.07 21.75.75 19.43.75 14V8C.75 2.57 3.07.25 8.5.25h6c5.43 0 7.75 2.32 7.75 7.75v6c0 5.43-2.32 7.75-7.75 7.75Zm-6-20C3.89 1.75 2.25 3.39 2.25 8v6c0 4.61 1.64 6.25 6.25 6.25h6c4.61 0 6.25-1.64 6.25-6.25V8c0-4.61-1.64-6.25-6.25-6.25h-6Z"
        />
    </svg>
)
export default SvgComponent
