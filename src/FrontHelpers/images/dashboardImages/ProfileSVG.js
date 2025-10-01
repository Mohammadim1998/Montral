import * as React from 'react'
const ProfileSVG = ({ props, width, height , stroke }) => (
    <svg
        width={width ? width : 40}
        height={height ? height : 40}
        viewBox="0 0 40 40"
        fill="none"
        {...props}
    >
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            stroke={stroke}
            d="M35.133 14.3v11.4c0 1.867-1 3.6-2.617 4.55l-9.9 5.717a5.272 5.272 0 0 1-5.25 0l-9.9-5.716A5.25 5.25 0 0 1 4.85 25.7V14.3c0-1.867 1-3.6 2.616-4.55l9.9-5.717a5.272 5.272 0 0 1 5.25 0l9.9 5.717a5.27 5.27 0 0 1 2.617 4.55Z"
        />
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2.5}
            stroke={stroke}
            d="M20 18.333a3.883 3.883 0 1 0 0-7.767 3.883 3.883 0 0 0 0 7.767ZM26.667 27.767c0-3-2.983-5.433-6.666-5.433-3.684 0-6.667 2.433-6.667 5.433"
            opacity={0.4}
        />
    </svg>
)
export default ProfileSVG
