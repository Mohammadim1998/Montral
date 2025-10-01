import * as React from 'react'
const CircleArrowLeftSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 18}
        viewBox="0 0 18 18"
        fill="none"
        {...props}
    >
        <path
            fill="#FEFEFE"
            d="M8.992 17.065C4.545 17.065.93 13.45.93 9.003.93 4.555 4.545.94 8.992.94c4.448 0 8.063 3.615 8.063 8.063 0 4.447-3.615 8.062-8.063 8.062Zm0-15a6.946 6.946 0 0 0-6.937 6.938 6.946 6.946 0 0 0 6.937 6.937 6.946 6.946 0 0 0 6.938-6.937 6.946 6.946 0 0 0-6.938-6.938Z"
        />
        <path
            fill="#FEFEFE"
            d="M9.95 12.211a.556.556 0 0 1-.397-.165L6.905 9.4a.566.566 0 0 1 0-.795l2.648-2.648a.566.566 0 0 1 .795 0 .566.566 0 0 1 0 .795l-2.25 2.25 2.25 2.25a.566.566 0 0 1 0 .795.532.532 0 0 1-.398.165Z"
        />
    </svg>
)
export default CircleArrowLeftSVG
