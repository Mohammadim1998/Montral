import * as React from 'react'

const Profile = (props, width, height, fill, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 41 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="svgColorMenu"
    >
        <rect x="0.5" width="40" height="40" rx="15" fill={fill} />
        <path
            d="M20.7134 18.4932C20.5801 18.4798 20.4201 18.4798 20.2734 18.4932C17.1001 18.3865 14.5801 15.7865 14.5801 12.5865C14.5801 9.31984 17.2201 6.6665 20.5001 6.6665C23.7667 6.6665 26.4201 9.31984 26.4201 12.5865C26.4067 15.7865 23.8867 18.3865 20.7134 18.4932Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M14.0467 23.4135C10.82 25.5735 10.82 29.0935 14.0467 31.2402C17.7134 33.6935 23.7267 33.6935 27.3934 31.2402C30.62 29.0802 30.62 25.5602 27.3934 23.4135C23.74 20.9735 17.7267 20.9735 14.0467 23.4135Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default Profile
