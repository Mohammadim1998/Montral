import * as React from "react";
const HairServicesSVG = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={40}
    height={40}
    fill="none"
    {...props}
  >
    <path
      stroke={props.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      d="M22.2 20.1s1.1 7.4 7.9 8.4c6.8 1 6 6.6 6 6.6s8.9-12.3-2.3-20.2c0 0-2-5.9-7.9-5.9s-8.8 5.9-8.8 5.9-6.1.5-6.1 7.1 5.4 7.4 5.4 7.4-1.1-7.5 5.8-9.3Z"
    />
    <path
      stroke={props.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      d="M34.4 31.4s-4.1 9.5-9.2 9.5c-3.957 0-7.037-5.575-8.15-7.9"
    />
  </svg>
);
export default HairServicesSVG;
