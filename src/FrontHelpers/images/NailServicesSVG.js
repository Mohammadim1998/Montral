import * as React from "react";
const NailServicesSVG = (props) => (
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
      d="M23.8 10.5v7.6c0 2-1.6 3.5-3.5 3.5-2 0-3.5-1.6-3.5-3.5v-7.6c0-2 1.6-3.5 3.5-3.5 1 0 1.9.4 2.5 1 .6.6 1 1.5 1 2.5Z"
    />
    <path
      stroke={props.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      d="M14 32.9V16.2c0-1.6 1.2-2.9 2.7-3.1v5c0 2 1.6 3.5 3.5 3.5 2 0 3.5-1.6 3.5-3.5v-5c1.5.2 2.7 1.5 2.7 3.1v16.7M18.7 27.9h3.1"
    />
  </svg>
);
export default NailServicesSVG;
