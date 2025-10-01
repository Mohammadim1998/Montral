import * as React from "react";
const MakeupServicesSVG = (props) => (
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
      d="M20.16 39c2.562-2.57 2.562-6.623 0-9.194-2.56-2.57-6.599-2.57-9.16 0 .886 4.844 4.039 7.909 9.16 9.194ZM13.069 34.65l2.66-2.669M15.334 36.924l2.66-2.67"
    />
    <path
      stroke={props.stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeMiterlimit={10}
      d="m21.343 31.092-2.364-2.373 17.14-17.2c.69-.692 1.773-.692 2.364 0 .69.692.69 1.78 0 2.372l-17.14 17.2ZM22.427 25.26l2.364 2.372"
    />
  </svg>
);
export default MakeupServicesSVG;
