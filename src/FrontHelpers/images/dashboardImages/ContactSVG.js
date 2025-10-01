import * as React from 'react'
const ContactSVG = ({ props, width, height, stroke }) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 22 23"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.8601 20.7229C7.47594 20.7229 4.58594 20.1963 4.58594 18.0872C4.58594 15.9783 7.45761 14.0312 10.8601 14.0312C14.2443 14.0312 17.1343 15.9594 17.1343 18.0684C17.1343 20.1766 14.2626 20.7229 10.8601 20.7229Z"
            stroke={stroke}
            // stroke="#C9C9C9"
            strokeWidth="1.375"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M10.8498 11.1089C13.0707 11.1089 14.8706 9.30891 14.8706 7.08808C14.8706 4.86724 13.0707 3.06641 10.8498 3.06641C8.62898 3.06641 6.82815 4.86724 6.82815 7.08808C6.82065 9.30141 8.60815 11.1014 10.8214 11.1089C10.8314 11.1089 10.8406 11.1089 10.8498 11.1089Z"
            stroke={stroke}
            strokeWidth="1.375"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)
export default ContactSVG
