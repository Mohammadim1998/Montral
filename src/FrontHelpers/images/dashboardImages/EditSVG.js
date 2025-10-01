import * as React from 'react'

const EditSVG = (props, width, height) => (
    <svg
        width={width ?? 24}
        height={width + 1 ?? 25}
        viewBox="0 0 24 25"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M13.2603 4.03576L5.05034 12.7258C4.74034 13.0558 4.44034 13.7058 4.38034 14.1558L4.01034 17.3958C3.88034 18.5658 4.72034 19.3658 5.88034 19.1658L9.10034 18.6158C9.55034 18.5358 10.1803 18.2058 10.4903 17.8658L18.7003 9.17576C20.1203 7.67576 20.7603 5.96576 18.5503 3.87576C16.3503 1.80576 14.6803 2.53576 13.2603 4.03576Z"
            stroke={props.stroke ?? '#222E44'}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M11.8896 5.48535C12.3196 8.24535 14.5596 10.3554 17.3396 10.6354"
            stroke={props.stroke ?? '#222E44'}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M3 22.4355H21"
            stroke={props.stroke ?? '#222E44'}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default EditSVG
