import * as React from 'react'
const TrashSVG = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.width ?? 25}
        height={props.width ?? 25}
        viewBox="0 0 25 25"
        fill="none"
        {...props}
    >
        <path
            stroke={props.stroke ?? '#004096'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M21.25 6.276c-3.33-.33-6.68-.5-10.02-.5-1.98 0-3.96.1-5.94.3l-2.04.2"
        />
        <path
            stroke={props.stroke ?? '#004096'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="m8.75 5.266.22-1.31c.16-.95.28-1.66 1.97-1.66h2.62c1.69 0 1.82.75 1.97 1.67l.22 1.3"
            opacity={0.34}
        />
        <path
            stroke={props.stroke ?? '#004096'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="m19.1 9.436-.65 10.07c-.11 1.57-.2 2.79-2.99 2.79H9.04c-2.79 0-2.88-1.22-2.99-2.79L5.4 9.436"
        />
        <path
            stroke={props.stroke ?? '#004096'}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M10.58 16.796h3.33M9.75 12.796h5"
            opacity={0.34}
        />
    </svg>
)
export default TrashSVG
