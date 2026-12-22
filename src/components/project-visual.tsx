import { CalendarDays, FileText, ListChecks, ScanLine, Signature, Sparkles } from "lucide-react";
import brainScan from "@/assets/brain-scan.jpg";
import workshop from "@/assets/divya-vaahan.jpg";
import type { projects } from "@/lib/portfolio-data";

function ContractPreview() {
  return (
    <div className="contract-art">
      <div className="sheet">
        <div>
          <FileText /> Service Agreement
        </div>
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <Signature className="signature" />
        <div className="scan-beam" />
      </div>
      <div className="extract summary">
        <Sparkles />
        Summary
      </div>
      <div className="extract dates">
        <CalendarDays />
        Key dates
      </div>
      <div className="extract clauses">
        <ListChecks />
        Clauses
      </div>
    </div>
  );
}

// Decorative city grid and analytics illustrations, with no simulated model results.
function CityGrid() {
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern
          id="blocks"
          width="108"
          height="78"
          patternTransform="rotate(-26) skewX(12)"
          patternUnits="userSpaceOnUse"
        >
          <path
            fill="#192444"
            stroke="#405082"
            strokeWidth=".7"
            d="M4 5H29V35H4Z M36 5H104V35H36Z M4 41H74V74H4Z M80 41H104V74H80Z"
          />
          <path
            stroke="#0d1436"
            strokeWidth="1.3"
            d="M16 5V35 M36 20H104 M63 5V20 M41 42V74 M53 42V74"
          />
        </pattern>
        <radialGradient id="pin">
          <stop stopColor="#fff" />
          <stop offset=".18" stopColor="#ffbfab" />
          <stop offset="1" stopColor="#ff415e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path fill="url(#blocks)" d="M0 0H600V300H0Z" />
      <path d="M99 -10Q242 64 175 148T223 320" stroke="#060e29" strokeWidth="31" fill="none" />
      <path
        d="M-1 109L129 152Q201 171 252 135L485 -20M-10 289L328 135Q357 124 403 169L545 310M412 -10L591 190"
        stroke="#6376bc"
        opacity=".65"
        fill="none"
        strokeWidth="4"
      />
      {[
        [98, 140, 25],
        [233, 90, 18],
        [304, 166, 54],
        [353, 101, 26],
        [448, 215, 23],
        [426, 51, 15],
        [510, 135, 39],
        [224, 245, 18],
        [115, 231, 28],
        [379, 217, 14],
        [61, 74, 15],
      ].map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={r} fill="url(#pin)" opacity=".9" />
          <circle r={r} fill="none" stroke="#ff8672" strokeOpacity=".65" />
          <circle r="4" fill="#fff9ec" />
        </g>
      ))}
    </svg>
  );
}

function Analytics() {
  return (
    <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="glass" x2="0" y2="1">
          <stop stopColor="#45eac7" stopOpacity=".64" />
          <stop offset="1" stopColor="#10475e" stopOpacity=".12" />
        </linearGradient>
        <pattern id="lattice" width="52" height="26" patternUnits="userSpaceOnUse">
          <path d="M0 0L52 26M0 26L52 0" stroke="#4cdbdb" strokeOpacity=".19" />
        </pattern>
      </defs>
      <path d="M0 0H600V300H0Z" fill="url(#lattice)" />
      {[45, 81, 67, 130, 104, 153, 192].map((height, i) => (
        <g
          key={i}
          transform={`translate(${125 + i * 58} ${234 - height})`}
          strokeWidth="1"
          stroke="#57f2ec"
        >
          <path
            d={`M-24 0L0 12 24 0v${height}l-24 12 -24 -12Z`}
            fill="url(#glass)"
            strokeOpacity=".46"
          />
          <path d={`M0 12v${height}`} opacity=".5" />
          <path d="M-24 0L0 -12 24 0 0 12Z" fill="#65f1da" />
        </g>
      ))}
      <path
        d="M35 251L124 208 182 222 240 161 301 179 357 142 417 160 481 103 557 68"
        fill="none"
        strokeWidth="3"
        stroke="#affff2"
        style={{ filter: "drop-shadow(0px 0px 7px cyan)" }}
      />
    </svg>
  );
}

export function ProjectVisual({ id }: { id: (typeof projects)[number]["id"] }) {
  return (
    <div className={`project-art ${id}`} aria-hidden="true">
      {id === "contract" && <ContractPreview />}
      {id === "divya" && <img src={workshop} width="1920" height="1080" loading="lazy" alt="" />}
      {id === "brain" && (
        <>
          <img src={brainScan} width="1024" height="768" loading="lazy" alt="" />
          <span className="mri-note">
            <ScanLine size={14} />
            Illustrative MRI
          </span>
        </>
      )}
      {id === "crime" && <CityGrid />}
      {id === "business" && <Analytics />}
    </div>
  );
}
