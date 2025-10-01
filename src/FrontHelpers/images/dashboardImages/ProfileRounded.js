import * as React from 'react'
const ProfileRounded = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={41}
        height={40}
        fill="none"
        {...props}
    >
        <rect width={40.767} height={40} x={0.234} fill="#6358D7" rx={20} />
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M20.617 20c2.85 0 5.16-2.239 5.16-5s-2.31-5-5.16-5-5.16 2.239-5.16 5 2.31 5 5.16 5Z"
        />
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M29.483 30c0-3.87-3.973-7-8.865-7-4.891 0-8.864 3.13-8.864 7"
            opacity={0.4}
        />
    </svg>
)
export default ProfileRounded
