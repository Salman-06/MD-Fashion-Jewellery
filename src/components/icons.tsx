import React from 'react';

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="48"
    height="48"
    viewBox="0 0 100 100"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="4" fill="transparent" />
    <text
      x="50%"
      y="50%"
      dominantBaseline="middle"
      textAnchor="middle"
      fontSize="48"
      fontFamily="Belleza"
      dy=".1em"
      className="fill-primary"
    >
      MD
    </text>
  </svg>
);
