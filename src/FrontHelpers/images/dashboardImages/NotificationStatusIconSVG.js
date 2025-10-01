import * as React from 'react'

const NotificationStatusIconSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 32 33"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="cursor-pointer"
    >
        <path
            opacity="0.4"
            d="M25.3335 11.167C27.5426 11.167 29.3335 9.37613 29.3335 7.16699C29.3335 4.95785 27.5426 3.16699 25.3335 3.16699C23.1244 3.16699 21.3335 4.95785 21.3335 7.16699C21.3335 9.37613 23.1244 11.167 25.3335 11.167Z"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-graySlate"
        />
        <path
            opacity="0.4"
            d="M9.3335 17.833H16.0002"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-graySlate"
        />
        <path
            opacity="0.4"
            d="M9.3335 23.167H21.3335"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-graySlate"
        />
        <path
            d="M18.6665 3.16699H11.9998C5.33317 3.16699 2.6665 5.83366 2.6665 12.5003V20.5003C2.6665 27.167 5.33317 29.8337 11.9998 29.8337H19.9998C26.6665 29.8337 29.3332 27.167 29.3332 20.5003V13.8337"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-graySlate"
        />
    </svg>
)

export default NotificationStatusIconSVG
