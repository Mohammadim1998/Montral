import * as React from 'react'

const ProfileCircleSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            opacity="0.4"
            d="M16.1583 17.04C16.065 17.0266 15.945 17.0266 15.8383 17.04C13.4917 16.96 11.625 15.04 11.625 12.68C11.625 10.2666 13.5717 8.30664 15.9983 8.30664C18.4117 8.30664 20.3717 10.2666 20.3717 12.68C20.3583 15.04 18.505 16.96 16.1583 17.04Z"
            stroke={stroke}
            // stroke="#004096"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.34"
            d="M24.989 25.8401C22.6156 28.0134 19.469 29.3334 16.0023 29.3334C12.5356 29.3334 9.38896 28.0134 7.01562 25.8401C7.14896 24.5867 7.94896 23.3601 9.37562 22.4001C13.029 19.9734 19.0023 19.9734 22.629 22.4001C24.0556 23.3601 24.8556 24.5867 24.989 25.8401Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M15.9974 29.3327C23.3612 29.3327 29.3307 23.3631 29.3307 15.9993C29.3307 8.63555 23.3612 2.66602 15.9974 2.66602C8.6336 2.66602 2.66406 8.63555 2.66406 15.9993C2.66406 23.3631 8.6336 29.3327 15.9974 29.3327Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ProfileCircleSVG
