import type { Scene } from "./Studio";
import "./pickup.css";

const directions = [
  { x: 112, y: 345, turn: 0, instruction: "Walk past baggage claim", detail: "Exit 4 · 2 min walk" },
  { x: 112, y: 240, turn: 90, instruction: "Turn right at the café", detail: "Exit 4 · 1 min walk" },
  { x: 279, y: 240, turn: -90, instruction: "Turn left for Exit 4", detail: "Pickup zone B · 30 m" },
  { x: 279, y: 163, turn: 0, instruction: "You’re at zone B", detail: "Exit 4 · Look for Amir" },
] as const;

function Terminal({ step }: Pick<Scene,"step">) {
  const stop = Math.min(step, 3);
  const { x, y } = directions[stop];
  // Pan the world under the rider, then pivot around their new position.
  const anchorX = [112, 200, 200, 207][stop];
  const anchorY = [345, 308, 288, 246][stop];
  return <svg viewBox="0 0 400 400" className="pu-map" aria-hidden>
    <defs>
      <radialGradient id="pu-beam" cx="0" cy="0" r="100" gradientUnits="userSpaceOnUse">
        <stop stopColor="#166aff" stopOpacity=".64"/>
        <stop offset="1" stopColor="#166aff" stopOpacity="0"/>
      </radialGradient>
      <pattern id="pu-tile" width="18" height="18" patternUnits="userSpaceOnUse">
        <rect width="18" height="18" fill="#f9f9f6"/>
        <path d="M18 0H0V18" fill="none" stroke="#ebece8"/>
      </pattern>
      <linearGradient id="pu-roof" x2="0" y2="1">
        <stop stopColor="#222"/><stop offset=".4" stopColor="#67696a"/><stop offset=".65" stopColor="#2e3030"/><stop offset="1" stopColor="#111"/>
      </linearGradient>
      <g id="pu-tree"><circle r="12" cx="2" cy="3" fill="#9fc7aa"/><circle r="11" fill="#88b696"/><circle r="8" cx="-2" cy="-2" fill="#add4ac"/></g>
      <g id="pu-seat" stroke="#b9c0c2" strokeWidth="3" fill="#d7dbdb"><path d="M0 0H46V13H0Z M15 0V13M31 0V13"/></g>
      <g id="pu-car">
        <rect x="-28" y="-11" width="57" height="25" rx="8" fill="#0003"/>
        <rect x="-28" y="-13" width="56" height="25" rx="8" fill="url(#pu-roof)" stroke="#121313"/>
        <path d="M-18-10Q-22 0-18 9L-11 7H9L16 9Q19 0 16-10L9-8H-11Z" fill="#10171d" stroke="#888"/>
        <rect x="-12" y="-8" width="20" height="15" rx="3" fill="url(#pu-roof)"/>
        <path d="M26-9v5m0 7v5" stroke="white" strokeWidth="2"/><path d="M-26-9v5m0 7v5" stroke="#ff5141" strokeWidth="2"/>
      </g>
    </defs>
    <g className="pu-camera" style={{transform: `translate(${anchorX}px,${anchorY}px) scale(${stop === 3 ? 1.27 : 1})`}}>
      <g className="pu-heading">
      <g className="pu-world" style={{transform: `translate(${-x}px,${-y}px)`}}>
      <rect x="-220" y="-220" width="900" height="900" fill="#d7ead9"/>
      <path d="M-250 36H680M-250-35H680" stroke="#fff" strokeWidth="48"/>
      {Array.from({length:28},(_,i)=><use key={i} href="#pu-tree" x={i*32-180} y={78+(i%2)*5}/>)}
      <rect x="-220" y="98" width="900" height="45" fill="#b9bdc0"/>
      <g fill="#fff" opacity=".8">
        {[0,1,2,3,4,5].map(i=><rect key={i} x="77" y={99+i*7.5} width="32" height="4"/>)}
        <path d="M365 106h10v-3l8 5-8 5v-3h-10Z M139 130h10v-3l8 5-8 5v-3h-10Z"/>
      </g>
      <path d="M-220 120H680" stroke="#fafafa" strokeWidth="2" strokeDasharray="14 10"/>
      <rect x="-220" y="143" width="900" height="38" fill="#e3e5e3"/>
      <path d="M188 144H349" stroke="#18835d" strokeWidth="5"/>
      <use href="#pu-car" x="48" y="109" opacity=".35"/>
      <g className="pu-car" style={{transform:"translate("+[ -40,70,178,278 ][stop]+"px,131px)"}}><use href="#pu-car"/></g>
      <rect x="-220" y="181" width="900" height="500" fill="url(#pu-tile)"/>
      <path d="M-220 182H50M84 182H256M302 182H680" stroke="#a6abad" strokeWidth="8"/>
      <path d="M50 182h34m172 0h46" stroke="#9ad7f3" strokeWidth="4"/>
      <path d="M-80 189H27M150 212H223M150 390H314M-12 267H74V400M351 389H441" stroke="#000" opacity=".075" strokeWidth="6" fill="none"/>
      <g fill="#e1e4e3" stroke="#c6cbcb" strokeWidth="2">
        <path d="M-60 186H28V236H-60ZM-60 266H74V410H-60Z M151 186H224V210H151Z M151 275H317V388H151Z M350 186H480V388H350Z"/>
      </g>
      <rect x="157" y="281" width="154" height="100" fill="#ebedeb"/>
      {[0,1,2].map(i=><use key={i} href="#pu-seat" x="362" y={207+i*25}/>)}
      <g fill="none" stroke="#a3aaad" strokeWidth="10">
        <rect x="-33" y="288" width="84" height="92" rx="24"/>
        <rect x="176" y="302" width="115" height="43" rx="21"/>
      </g>
      <g fill="#626a70" textAnchor="middle" fontSize="13" fontWeight="600">
        <text className="pu-past" x="233" y="328">Baggage claim</text>
        <text className="pu-past" x="66" y="167">Exit 3</text>
      </g>
      <g fill="#cad0d0">
        {[0,1,2,3].map(i=><rect key={i} x={157+i*17} y="190" width="12" height="14" rx="2"/>)}
        <rect x="362" y="283" width="37" height="86" rx="4"/>
        <rect x="186" y="361" width="93" height="12" rx="3"/>
      </g>
      <g className="pu-coffee pu-past" transform="translate(67 231)">
        <circle r="17" fill="#977055"/>
        <path d="M-9-6H5V1Q5 8-2 8Q-9 8-9 1Z" fill="white"/>
        <path d="M5-4Q15-4 5 3M-9 10H7" stroke="white" strokeWidth="2" fill="none"/>
      </g>
      <g fill="#222" textAnchor="middle" fontSize="14" fontWeight="600">
        <text className="pu-past pu-cafe-label" x="67" y="264">Café</text>
        <text x="236" y="169">Exit 4</text>
      </g>
      <path d="M112 345V240H279V163" stroke="#1c1c1c" strokeWidth="5.5" strokeLinecap="round" strokeDasharray=".1 11" fill="none"/>
      <path className="pu-trail" d="M112 345V240H279V163" stroke="#f9f9f6" strokeWidth="9" strokeLinecap="round" strokeDasharray="365" strokeDashoffset={365-[0,105,272,349][stop]} fill="none"/>
      <g transform="translate(309 163)">
        <circle r="13" fill="#13704c"/><text y="5" fontWeight="bold" fontSize="15" textAnchor="middle" fill="white">B</text>
      </g>
      </g>
      </g>
      <g className="pu-location">
        <g className="pu-beam-camera">
          <path className="pu-beam" d="M0 0L-57-82A100 100 0 0 1 57-82Z" fill="url(#pu-beam)"/>
        </g>
        <circle r="23" fill="#2279ff" opacity=".17"/>
        <circle r="11" stroke="white" strokeWidth="3.5" fill="#2375eb"/>
      </g>
    </g>
  </svg>;
}

export function Pickup({step}: Scene) {
  const {instruction, detail, turn} = directions[Math.min(3,step)];
  return <div className="pu-app">
    <Terminal step={step}/>
    <div className="pu-guide">
      <svg viewBox="0 0 36 36" fill="none" stroke="currentColor" strokeWidth="3.8" strokeLinejoin="round">
        <path transform={turn < 0 ? "translate(36 0) scale(-1 1)" : undefined} d={step>=3 ? "M5 17l9 9L32 8" : turn ? "M7 33V20Q7 13 14 13H30 M21 3l10 10-10 10" : "M18 33V4M6 16L18 4l12 12"}/>
      </svg>
      <div><strong>{instruction}</strong>{detail}</div>
    </div>
    <div className="pu-sheet">
      <div className="pu-eta">{step<2?"Meet at Exit 4":"Pickup zone B"}<span>{step===0?"2 min":step<3?"1 min":"Here"}</span></div>
      <div className="pu-driver">
        <i aria-hidden/>
        <div><strong>7KTA291</strong>Black Toyota Camry</div>
        <svg viewBox="0 0 24 24" aria-hidden><path d="M4 3h5l2 5-3 2q2 4 6 6l2-3 5 2v5C12 22 2 12 4 3"/></svg>
      </div>
      <div className="pu-action">{step===4?"Exit 4 shared with Amir ✓":step===3?"Tell Amir I’m here":"Message Amir"}{step===3 && <i/>}</div>
    </div>
  </div>;
}
