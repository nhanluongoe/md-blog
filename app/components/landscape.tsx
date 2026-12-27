export function Landscape() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 340 220"
      className="w-full max-w-80 justify-self-center dark:brightness-90"
    >
      <defs>
        <filter id="grain">
          <feTurbulence
            baseFrequency=".55"
            numOctaves="3"
            stitchTiles="stitch"
          />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <path
          id="pine"
          d="M0 0 -5 16 -3 15 -9 26 -5 24 -13 38 -8 36 -16 50 -2 47 -2 56 2 56 2 47 15 50 8 36 12 38 5 24 9 26 3 15 5 16Z"
        />
        <g id="valley">
          <circle cx="219" cy="69" r="44" fill="#ff7445" />
          <path
            fill="#e7bd92"
            d="M22 149 85 98 99 103 146 60 174 89 193 82 212 94 251 65 319 151Z"
          />
          <path
            fill="#879d9a"
            d="M12 157 66 132 102 96 114 91 152 42 199 101 212 105 238 132 282 161Z"
          />
          <path
            fill="#fff2d9"
            d="M102 96 114 91 152 42 187 86 165 72 168 84 150 66 133 93 137 77Z"
          />
          <path
            fill="#526f71"
            d="M152 42 199 101 212 105 238 132 278 162 194 149 165 120 181 126 144 87 162 98 150 66 168 84 165 72 187 86Z"
          />
          <path
            fill="#344f54"
            d="M5 159Q61 128 114 150T218 135L284 101 326 162Q180 187 5 159"
          />
          <path fill="#a9c5bd" d="M40 165Q138 157 298 164L217 190 111 185Z" />
          <path
            stroke="#fff2d9"
            strokeWidth="2"
            d="M152 169h45m-66 5h37m9 5h33m-60 5h20"
          />
          <g fill="#192f34">
            <path d="M2 159Q86 157 153 194Q56 185 2 159M335 161Q248 155 183 202Q311 180 335 161" />
            {[
              [37, 123, 0.8],
              [56, 93, 1.45],
              [78, 133, 0.73],
              [91, 147, 0.5],
              [251, 132, 0.85],
              [269, 113, 1.1],
              [291, 72, 1.73],
              [315, 125, 0.7],
            ].map(([x, y, scale]) => (
              <use
                key={x}
                href="#pine"
                transform={`translate(${x} ${y}) scale(${scale})`}
              />
            ))}
          </g>
        </g>
      </defs>
      <use href="#valley" />
      <use href="#valley" filter="url(#grain)" opacity=".35" />
      <path
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        d="M64 61q6 0 10 5 3-7 10-8m2-15q5 0 8 4 2-6 8-6m-3 24q4 0 6 3 2-4 6-5"
      />
    </svg>
  );
}
