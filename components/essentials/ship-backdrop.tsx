import {useId} from 'react';
import {openings} from './hero.data';
import s from './ship-backdrop.module.css';

const width = 1440;
const lines = openings.map((_, i) => {
  const words = Array.from({length: openings.length}, (_, j) =>
    openings[(i + j) % openings.length].opening
  ).join(' ').split(' ');
  let line = words.shift()!;
  while (line.length < 158 && words.length) line += ' ' + words.shift();
  return line;
});

export default function ShipBackdrop() {
  const id = useId();
  return (
    <div className={s.paper} aria-hidden="true">
      <svg className={s.stream}>
        <defs>
          <filter id={id + '-soft'} y="-5%" height="110%">
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
          <path id={id + '-wave'} d="M0 0 q180 -15 360 0 t360 0 360 0 360 0" />
          <linearGradient id={id + '-focus'}>
            <stop stopColor="white" />
            <stop offset=".24" stopColor="black" />
            <stop offset=".55" stopColor="white" />
            <stop offset=".84" stopColor="black" />
            <stop offset="1" stopColor="white" />
          </linearGradient>
          <mask id={id + '-fade'}>
            <rect width={width} height={lines.length * 32} fill={`url(#${id}-focus)`} />
          </mask>
          <g id={id + '-lines'} fill="currentColor">
            {lines.map((line, i) => (
              <text key={line} transform={`translate(0 ${20 + i * 32})`}>
                <textPath href={'#' + id + '-wave'} textLength={width - 6} lengthAdjust="spacingAndGlyphs">
                  {line}
                </textPath>
              </text>
            ))}
          </g>
          <pattern id={id} width={width} height={lines.length * 32} patternUnits="userSpaceOnUse">
            <use href={'#' + id + '-lines'} filter={`url(#${id}-soft)`} opacity=".75" />
            <use href={'#' + id + '-lines'} mask={`url(#${id}-fade)`} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}
