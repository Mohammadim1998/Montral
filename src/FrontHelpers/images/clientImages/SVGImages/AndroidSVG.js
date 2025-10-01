import * as React from 'react'
const AndroidSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 10}
        fill="none"
        {...props}
    >
        <g clipPath="url(#a)">
            <path
                fill="#867AFD"
                d="M12.847 6.882a.68.68 0 1 1 0-1.36.68.68 0 0 1 0 1.36Zm-7.517 0a.68.68 0 1 1 0-1.36.68.68 0 0 1 0 1.36Zm7.761-4.1 1.36-2.357a.282.282 0 0 0-.104-.387.283.283 0 0 0-.386.104l-1.377 2.386a8.384 8.384 0 0 0-3.496-.749 8.39 8.39 0 0 0-3.495.749L4.216.142a.283.283 0 1 0-.49.283l1.36 2.356c-2.334 1.27-3.93 3.636-4.164 6.43h16.333c-.233-2.794-1.83-5.16-4.164-6.43Z"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="#867AFD" d="M.918 0h16.333v9.211H.918z" />
            </clipPath>
        </defs>
    </svg>
)
export default AndroidSVG
