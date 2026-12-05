export function Glacier() {
  return (
    <>
      {Array.from({ length: 22 }, (_, i) => (
        <circle
          key={i}
          data-motion="snow"
          cx={145 + ((i * 37) % 114)}
          cy={6 + ((i * 17) % 68)}
          r={0.34 + (i % 3) * 0.13}
          fill="currentColor"
          stroke="none"
          style={{ animationDelay: -(i * 1.73) + 's', animationDuration: 6 + (i % 5) + 's' }}
        />
      ))}
      <path d="M35 103 109 63l9 4 34-32 11 12 12-4 25-31 8 12 9 4 27 36 13-11 13 8 14-5 61 49M98 98l54-63-8 25 7-3-18 26m67-71-9 39-8 3-18 31m35-73 3 30 12 9-4-13 33 47m-12-29 12 8 30 34M45 113q91-26 154-12t158-2M79 122q62-19 119-10t109 1" />
      <path
        fill="currentColor"
        opacity=".38"
        d="m200 12-9 39-8 3-18 31 20-18 3 8 10-22-3-7zm3 30 12 9 20 29-25-24 2 7zM152 35l-8 25-24 25z"
      />
      <path
        d="m152 64 13-17-4 13 14-17m12 33 10-16-4 16 10-9 5 18m-37 7 15-11-4 8m45-13 14 14m-120 16 25-8 16-2m38 24 24 2 18-1M112 27h51m-67 5h43m96 4h37m-22 5h45"
        opacity=".7"
      />
      {Array.from({ length: 17 }, (_, i) => (
        <path key={i} d={`M${201 + i * 1.7} ${48 + i * 2.4}l-5 9`} opacity=".55" />
      ))}
    </>
  );
}

export function Letter() {
  return (
    <g transform="rotate(-12 200 70)">
      <path d="M133 46h129v71H133zM133 46l56 38m17 0 56-38m-129 71 48-38m81 38-48-38M138 112h119M151 46V20h98v26M155 23h90" />
      <path
        d="M164 32q7-7 2 4t8-3q-3 6 6 1t8 0l13-2m-36 8q12-3 24 0t27-2m5 0 15-1M150 108l31-24m64 24-32-23"
        opacity=".65"
      />
      <path
        fill="currentColor"
        opacity=".65"
        d="M185 83q1-12 10-11 11-3 14 8 4 11-8 15-14 3-16-12Z"
      />
      <circle cx="197" cy="83" r="9" />
      <path d="m193 87 6-9m-5 1q10-4 5 4l3 4" />
      <path
        data-motion="quill"
        d="M224 105Q245 65 297 19q-5 22-21 30l8-1q-11 17-26 20l6 1-25 14m-9 11q10-40 39-62l-2 9 6-13 24-9m-57 61 46-51m-37 38 2-10m5 4 13-6m-6-4 3-10"
      />
      <path d="M106 123h171m-140 4h83" />
    </g>
  );
}

export function Tower() {
  return (
    <>
      <path data-motion="mist" d="M204 29h36m-22 4h47m-34 4h19" opacity=".7" />
      <circle cx="234" cy="34" r="19" />
      <path d="M108 114q44-13 65-10V32h-4V19h7v6h7v-6h8v6h7v-6h8v6h7v-6h7v13h-4v75l20-1 53 10M169 32h51m-47 4h43m-43 3h43m-43 39-24 16v12m67-39 27 23v15m-27-12h27m-69 12h42m-85 14h142m-117 5h68" />
      {[187, 202].map((x) => (
        <g key={x} transform={`translate(${x} 0)`}>
          <path d="M-4 61V49q4-11 8 0v12zM0 45v16m-4-9h8m-10 11H6" />
          <path fill="currentColor" d="M-2 51v-3l2-2v5z" />
        </g>
      ))}
      <path d="M187 104V85q7-17 15 0v19m-12 0V86q4-12 9 0v18m-5-24v24m-17-62v60m35-60v60M130 43q5-4 9 1 3-6 8-5m-22 15q4-3 7 1 2-4 6-4m85-18h44m-37 5h54" />
      <path data-motion="figure" fill="currentColor" d="M193 56q-2-3 0-4t2 4l2 5h-6z" />
      <path fill="currentColor" d="M216 68l27 22h-27z" opacity=".6" />
      {Array.from({ length: 15 }, (_, i) => (
        <path key={i} d={`M178 ${42 + i * 4}h${i % 2 ? 4 : 7}m24 0h5`} opacity=".52" />
      ))}
    </>
  );
}

function Berry() {
  return (
    <>
      <path d="M0 0C-19-9-19 12-3 29q3 4 6 0C19 12 19-9 0 0Zm0 0-10 5 5-7-4-5 8 3 5-5-1 7 9 4-8 1-2 6z" />
      {Array.from({ length: 4 }, (_, row) =>
        Array.from({ length: 4 - row }, (_, i) => (
          <path key={i} d={`M${(i - (3 - row) / 2) * 5} ${9 + row * 5}l.4 1.3`} />
        )),
      )}
    </>
  );
}

export function Strawberries() {
  return (
    <g data-motion="plant">
      <g data-motion="butterfly">
        <path d="M237 66q-10-14-9-4 0 4 6 5-4 6 3 1 8 4 4-2 7-5 3-8-4-1-7 8Zm0 0-1 5" />
      </g>
      <path d="M201 123Q194 70 201 27m-2 44q-17-32-42-7m42 13q28-29 48 1m-48 5q-8 0-13 12m13-30q24-11 34-34m-33 20q-32-3-41-27" />
      {[
        [-1, 0],
        [1, 0],
      ].map(([side], i) => (
        <g key={i} transform={`translate(200 52) scale(${side} 1)`}>
          <path d="M0 0Q4-21 17-29l1 3 9-8v4l12-4-4 7 4 1-7 7 4 1-8 5 3 2Q16 0 0 0Zm9-6 2-10m5 5 1-11m3 7 9-9m-18 17 12-3m-6-2 11-3" />
        </g>
      ))}
      <path d="M199 41q-15-19-2-32 17 13 2 32Zm-46 61q21 7 44 21 28-11 54-10m-51 10 24-29" />
      <g transform="translate(156 65) rotate(18)">
        <Berry />
      </g>
      <g transform="translate(247 79) rotate(-15)">
        <Berry />
      </g>
      <g transform="translate(186 95) scale(.8)">
        <Berry />
      </g>
      <path d="M224 94c-13 4-14-8-5-8-6-9 6-14 8-5 9-7 14 4 5 8 7 7-3 13-8 5Z" />
      <circle cx="225" cy="88" r="2" />
    </g>
  );
}

export function Piano() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} data-motion="note" style={{ animationDelay: -i * 2 + 's' }}>
          <ellipse cx={155 + i * 6} cy="35" rx="1.8" ry="1.2" fill="currentColor" />
          <path d={`M${157 + i * 6} 35v-9q4 1 4 4`} />
        </g>
      ))}
      <path d="M126 60h146v30H126zM122 55h154v5H122zM126 68h146m-146 15h146m-146 4h146M133 90v32h6l2-32m116 0 2 32h6V90M119 124h161M155 55V32h89v23" />
      <path d="M164 51V17q21-4 35 4 16-8 36-4v34q-20-4-36 3-15-7-35-3Zm35-30v33" />
      {[25, 36].map((y) => (
        <g key={y}>
          {[0, 2, 4, 6, 8].map((n) => (
            <path key={n} d={`M168 ${y + n}h26m10 0h26`} opacity=".45" />
          ))}
        </g>
      ))}
      <path d="M175 31v-9l8 1v9m28-1v-8m10 7v-8m-46 21v-8m12 9v-8m25 6v-7l9-1v9" />
      {Array.from({ length: 35 }, (_, i) => (
        <g key={i} transform={`translate(${130 + i * 4} 68)`}>
          <path d="M0 0v15" />
          {i > 0 && ![0, 3].includes(i % 7) && <path fill="currentColor" d="M-1 0h2v8h-2z" />}
        </g>
      ))}
      <path d="M146 55V31m-3 0h6v17l5 7h-16l5-7V31m3-3q-4-3 0-9 4 6 0 9Zm103 26h13l-4-6V32h-5v16z" />
    </>
  );
}
