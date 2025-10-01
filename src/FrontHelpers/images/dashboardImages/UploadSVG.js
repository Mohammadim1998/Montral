import * as React from "react"
const UploadSVG = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={32}
    height={32}
    fill="none"
    {...props}
  >
    <g
      stroke="#004097"
      strokeLinecap="round"
      strokeWidth={2}
      clipPath="url(#a)"
    >
      <path
        strokeLinejoin="round"
        d="m4.002 28.022 1.053-3.83c1.742-6.335 6.345-9.503 10.947-9.503"
      />
      <path
        strokeLinejoin="bevel"
        d="M16 14.646a6.667 6.667 0 1 0 0-13.334 6.667 6.667 0 0 0 0 13.334Z"
      />
      <path
        strokeLinejoin="round"
        d="M22.667 30.667a6.667 6.667 0 1 0 0-13.333 6.667 6.667 0 0 0 0 13.333ZM22.664 21.334v5.333M25.33 24h-5.333"
      />
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M-.002.001h32v32h-32z" />
      </clipPath>
    </defs>
  </svg>
)
export default UploadSVG
