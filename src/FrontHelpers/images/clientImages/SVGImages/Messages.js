import * as React from 'react'
const Messages = (props, width, height, stroke) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M16.998 18.4301H12.998L8.54803 21.39C7.88803 21.83 6.99805 21.3601 6.99805 20.5601V18.4301C3.99805 18.4301 1.99805 16.4301 1.99805 13.4301V7.42999C1.99805 4.42999 3.99805 2.42999 6.99805 2.42999H16.998C19.998 2.42999 21.998 4.42999 21.998 7.42999V13.4301C21.998 16.4301 19.998 18.4301 16.998 18.4301Z"
            // stroke="#292929"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.9959 11.3599V11.1499C11.9959 10.4699 12.4159 10.1099 12.8359 9.81989C13.2459 9.53989 13.6559 9.1799 13.6559 8.5199C13.6559 7.5999 12.9159 6.85986 11.9959 6.85986C11.0759 6.85986 10.3359 7.5999 10.3359 8.5199"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M11.9916 13.7501H12.0006"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
export default Messages
