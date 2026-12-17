import { TheoryDiagramId } from '../types/course';

export function TheoryDiagram({ diagramId }: { diagramId: TheoryDiagramId }) {
  switch (diagramId) {
    // ── MODULE 1 ──────────────────────────────────────────────────────────────
    case 'python-vs-cpp':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="Python vs C++ and Java syntax comparison">
          <rect x="14" y="18" width="148" height="138" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="88" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">Python (1 line)</text>
          <rect x="26" y="64" width="124" height="36" rx="8" fill="#1E2024" />
          <text x="88" y="87" textAnchor="middle" fontSize="12" fill="#A4C639" fontFamily="monospace">print("Go")</text>
          <text x="88" y="128" textAnchor="middle" fontSize="11" fill="#54575F">No ; or {'{ }'} braces</text>

          <rect x="178" y="18" width="148" height="138" rx="12" fill="#E4E5E7" stroke="#9EA3A8" strokeWidth="1.5" />
          <text x="252" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">C++ (5 lines)</text>
          <rect x="190" y="54" width="124" height="86" rx="8" fill="#262626" />
          <text x="200" y="73" fontSize="10" fill="#C4C7CE" fontFamily="monospace">#include &lt;iostream&gt;</text>
          <text x="200" y="89" fontSize="10" fill="#C4C7CE" fontFamily="monospace">int main() {'{'}</text>
          <text x="208" y="105" fontSize="10" fill="#EAEBEC" fontFamily="monospace">cout &lt;&lt; "Go";</text>
          <text x="200" y="121" fontSize="10" fill="#C4C7CE" fontFamily="monospace">{'}'}</text>
        </svg>
      );

    case 'variable-box':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Variable labelled box diagram">
          <rect x="75" y="48" width="170" height="82" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <rect x="100" y="24" width="120" height="32" rx="8" fill="#F2541B" />
          <text x="160" y="45" textAnchor="middle" fill="#EAEBEC" fontSize="15" fontWeight="700" fontFamily="monospace">speed</text>
          <text x="160" y="96" textAnchor="middle" fill="#262626" fontSize="28" fontWeight="700" fontFamily="monospace">1.4</text>
          <text x="160" y="118" textAnchor="middle" fill="#54575F" fontSize="11">float (decimal)</text>
        </svg>
      );

    case 'dict-spec':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Dictionary labelled drawers diagram">
          <rect x="34" y="24" width="252" height="50" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <rect x="34" y="88" width="252" height="50" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <rect x="44" y="34" width="96" height="30" rx="6" fill="#262626" />
          <rect x="44" y="98" width="96" height="30" rx="6" fill="#F2541B" />
          <text x="92" y="54" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontFamily="monospace">"name"</text>
          <text x="92" y="118" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontFamily="monospace">"speed"</text>
          <text x="212" y="55" textAnchor="middle" fill="#262626" fontSize="17" fontWeight="700" fontFamily="monospace">"Rover-1"</text>
          <text x="212" y="119" textAnchor="middle" fill="#262626" fontSize="17" fontWeight="700" fontFamily="monospace">1.4</text>
        </svg>
      );

    case 'data-structures':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="List, Tuple, and Dict comparison">
          <rect x="14" y="18" width="98" height="138" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="63" y="42" textAnchor="middle" fontSize="13" fontWeight="700">List [ ]</text>
          <text x="63" y="64" textAnchor="middle" fontSize="11" fill="#54575F">Editable</text>
          <text x="63" y="98" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#F2541B">[10, 20]</text>
          <text x="63" y="132" textAnchor="middle" fontSize="10" fill="#54575F">waypoints</text>

          <rect x="121" y="18" width="98" height="138" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="170" y="42" textAnchor="middle" fontSize="13" fontWeight="700">Tuple ( )</text>
          <text x="170" y="64" textAnchor="middle" fontSize="11" fill="#54575F">Locked</text>
          <text x="170" y="98" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#262626">(3, 4)</text>
          <text x="170" y="132" textAnchor="middle" fontSize="10" fill="#54575F">fixed GPS</text>

          <rect x="228" y="18" width="98" height="138" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="277" y="42" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">Dict {'{ }'}</text>
          <text x="277" y="64" textAnchor="middle" fontSize="11" fill="#54575F">Key: Value</text>
          <text x="277" y="98" textAnchor="middle" fontSize="12" fontFamily="monospace">{'{"v": 12}'}</text>
          <text x="277" y="132" textAnchor="middle" fontSize="10" fill="#54575F">spec sheet</text>
        </svg>
      );

    case 'string-beads':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="String letter beads and slicing diagram">
          <text x="170" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">Letter Beads: msg[0:5] -&gt; "ROVER"</text>
          {['R', 'O', 'V', 'E', 'R', '-', '1'].map((ch, idx) => (
            <g key={idx}>
              <rect
                x={24 + idx * 42}
                y="48"
                width="36"
                height="46"
                rx="8"
                fill={idx < 5 ? '#F2541B' : '#EFF0F2'}
                stroke="#262626"
                strokeWidth="1.5"
              />
              <text
                x={42 + idx * 42}
                y="77"
                textAnchor="middle"
                fontSize="16"
                fontWeight="700"
                fontFamily="monospace"
                fill={idx < 5 ? '#EAEBEC' : '#262626'}
              >
                {ch}
              </text>
              <text x={42 + idx * 42} y="114" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#54575F">
                {idx}
              </text>
            </g>
          ))}
          <text x="170" y="144" textAnchor="middle" fontSize="12" fontWeight="600" fill="#F2541B">
            Stop index 5 is excluded · .strip() &amp; .split() clean text
          </text>
        </svg>
      );

    case 'operators-map':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="Four Python operator categories">
          <rect x="14" y="16" width="150" height="66" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="89" y="38" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">Calculator (Math)</text>
          <text x="89" y="62" textAnchor="middle" fontSize="13" fontFamily="monospace">+ - * / // % **</text>

          <rect x="176" y="16" width="150" height="66" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="251" y="38" textAnchor="middle" fontSize="12" fontWeight="700">Scale (Compare)</text>
          <text x="251" y="62" textAnchor="middle" fontSize="13" fontFamily="monospace">== != &lt; &gt; &lt;= &gt;=</text>

          <rect x="14" y="94" width="150" height="66" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="89" y="116" textAnchor="middle" fontSize="12" fontWeight="700">Judge (Logic)</text>
          <text x="89" y="140" textAnchor="middle" fontSize="13" fontFamily="monospace">and   or   not</text>

          <rect x="176" y="94" width="150" height="66" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="251" y="116" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6B8A14">Update (Assign)</text>
          <text x="251" y="140" textAnchor="middle" fontSize="13" fontFamily="monospace">=   +=   -=   *=</text>
        </svg>
      );

    // ── MODULE 2 ──────────────────────────────────────────────────────────────
    case 'flow-fork':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Traffic light branching decision fork diagram">
          <line x1="20" y1="82" x2="96" y2="82" stroke="#262626" strokeWidth="2.5" />
          <polygon points="134,46 178,82 134,118 90,82" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="134" y="87" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace">&lt; 0.3?</text>
          <path d="M178 82 L214 38 L292 38" fill="none" stroke="#F2541B" strokeWidth="2.5" />
          <path d="M178 82 L214 82 L292 82" fill="none" stroke="#D97706" strokeWidth="2" />
          <path d="M178 82 L214 126 L292 126" fill="none" stroke="#6B8A14" strokeWidth="2" />
          <text x="252" y="29" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">if: STOP</text>
          <text x="252" y="73" textAnchor="middle" fontSize="12" fontWeight="700" fill="#D97706">elif: SLOW</text>
          <text x="252" y="117" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6B8A14">else: GO</text>
        </svg>
      );

    case 'loop-track':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="While loop stirring soup / robot laps diagram">
          <rect x="46" y="34" width="228" height="96" rx="48" fill="none" stroke="#262626" strokeWidth="2.5" />
          <circle cx="160" cy="34" r="11" fill="#F2541B" />
          <path d="M196 34 L180 25 L180 43 Z" fill="#262626" />
          <text x="160" y="78" textAnchor="middle" fontSize="16" fontWeight="700">while condition:</text>
          <text x="160" y="102" textAnchor="middle" fontSize="12" fill="#54575F">Check rule, update value, repeat</text>
        </svg>
      );

    case 'for-houses':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="For loop visiting a row of houses">
          <text x="170" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">for stop in ["Dock", "Lab", "Bay"]:</text>
          {['Dock', 'Lab', 'Bay'].map((name, i) => (
            <g key={name}>
              <rect x={28 + i * 102} y="52" width="84" height="58" rx="12" fill={i === 1 ? '#F2541B' : '#EFF0F2'} stroke="#262626" strokeWidth="1.75" />
              <text x={70 + i * 102} y="86" textAnchor="middle" fontSize="15" fontWeight="700" fill={i === 1 ? '#EAEBEC' : '#262626'}>
                {name}
              </text>
            </g>
          ))}
          <text x="170" y="138" textAnchor="middle" fontSize="12" fontWeight="600" fill="#262626">
            range(0, 6, 2) -&gt; 0, 2, 4 (stop 6 excluded)
          </text>
        </svg>
      );

    case 'nested-grid':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="Nested loop grid scan diagram">
          <text x="170" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#54575F">Outer row r · Inner col c (Clock Hands)</text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => {
              const active = r === 1 && c === 2;
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={58 + c * 58}
                    y={40 + r * 38}
                    width="48"
                    height="30"
                    rx="6"
                    fill={active ? '#F2541B' : '#EFF0F2'}
                    stroke="#262626"
                    strokeWidth="1.5"
                  />
                  <text
                    x={82 + c * 58}
                    y={60 + r * 38}
                    textAnchor="middle"
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="700"
                    fill={active ? '#EAEBEC' : '#262626'}
                  >
                    ({r},{c})
                  </text>
                </g>
              );
            })
          )}
        </svg>
      );

    case 'loop-controls':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="break, continue, and pass side by side">
          <rect x="14" y="22" width="98" height="122" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="63" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill="#F2541B">break</text>
          <text x="63" y="82" textAnchor="middle" fontSize="12" fontWeight="600">Stop Button</text>
          <text x="63" y="106" textAnchor="middle" fontSize="11" fill="#54575F">Exit loop now</text>

          <rect x="121" y="22" width="98" height="122" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="170" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace">continue</text>
          <text x="170" y="82" textAnchor="middle" fontSize="12" fontWeight="600">Skip One</text>
          <text x="170" y="106" textAnchor="middle" fontSize="11" fill="#54575F">Jump to next</text>

          <rect x="228" y="22" width="98" height="122" rx="12" fill="#EFF0F2" stroke="#9EA3A8" strokeWidth="1.75" />
          <text x="277" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill="#54575F">pass</text>
          <text x="277" y="82" textAnchor="middle" fontSize="12" fontWeight="600">Empty Sign</text>
          <text x="277" y="106" textAnchor="middle" fontSize="11" fill="#54575F">Do nothing yet</text>
        </svg>
      );

    case 'assert-guard':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Assert security guard and return diagram">
          <rect x="20" y="30" width="136" height="106" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="88" y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">assert (Guard)</text>
          <text x="88" y="82" textAnchor="middle" fontSize="12" fontFamily="monospace">dist &gt;= 0</text>
          <text x="88" y="108" textAnchor="middle" fontSize="11" fill="#54575F">False -&gt; Stop fast!</text>

          <rect x="184" y="30" width="136" height="106" rx="14" fill="#EFF0F2" stroke="#A4C639" strokeWidth="2" />
          <text x="252" y="56" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6B8A14">return (Exit)</text>
          <text x="252" y="82" textAnchor="middle" fontSize="12" fontFamily="monospace">return 0.0</text>
          <text x="252" y="108" textAnchor="middle" fontSize="11" fill="#54575F">Send value back</text>
        </svg>
      );

    // ── MODULE 3 ──────────────────────────────────────────────────────────────
    case 'egg-tray-array':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Typed array egg tray analogy">
          <text x="170" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">Egg Tray: array('d', [...]) = Same Type Only</text>
          <rect x="26" y="48" width="288" height="62" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          {[1.2, 0.8, 2.4, 3.1].map((val, idx) => (
            <g key={idx}>
              <circle cx={68 + idx * 68} cy="79" r="22" fill={idx === 1 ? '#F2541B' : '#E4E5E7'} stroke="#262626" strokeWidth="1.5" />
              <text x={68 + idx * 68} y="84" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill={idx === 1 ? '#EAEBEC' : '#262626'}>
                {val}
              </text>
            </g>
          ))}
          <text x="170" y="138" textAnchor="middle" fontSize="12" fill="#54575F">'i' = ints · 'd' = decimals · tight RAM row</text>
        </svg>
      );

    case 'lidar-sectors':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="LiDAR left front right sectors diagram">
          <path d="M160 138 L62 62 A122 122 0 0 1 124 26 Z" fill="#D8DADF" stroke="#262626" strokeWidth="1.5" />
          <path d="M160 138 L124 26 A122 122 0 0 1 196 26 Z" fill="#F2541B" fillOpacity="0.2" stroke="#F2541B" strokeWidth="2.2" />
          <path d="M160 138 L196 26 A122 122 0 0 1 258 62 Z" fill="#D8DADF" stroke="#262626" strokeWidth="1.5" />
          <circle cx="160" cy="138" r="10" fill="#262626" />
          <text x="98" y="72" textAnchor="middle" fontSize="12" fontWeight="700">LEFT [:2]</text>
          <text x="160" y="54" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">FRONT [2:4]</text>
          <text x="222" y="72" textAnchor="middle" fontSize="12" fontWeight="700">RIGHT [4:]</text>
        </svg>
      );

    case 'vector-math':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="NumPy vectorised array math diagram">
          <text x="160" y="30" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">One operation hits every slot at once</text>
          <rect x="20" y="56" width="120" height="48" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <line x1="60" y1="56" x2="60" y2="104" stroke="#C2C5CC" strokeWidth="1.5" />
          <line x1="100" y1="56" x2="100" y2="104" stroke="#C2C5CC" strokeWidth="1.5" />
          <text x="40" y="85" textAnchor="middle" fontSize="14" fontFamily="monospace">1</text>
          <text x="80" y="85" textAnchor="middle" fontSize="14" fontFamily="monospace">2</text>
          <text x="120" y="85" textAnchor="middle" fontSize="14" fontFamily="monospace">3</text>
          <text x="168" y="86" textAnchor="middle" fontSize="16" fontWeight="700" fill="#F2541B" fontFamily="monospace">* 10</text>
          <rect x="196" y="56" width="104" height="48" rx="10" fill="#F2541B" />
          <text x="248" y="85" textAnchor="middle" fill="#EAEBEC" fontSize="14" fontWeight="700" fontFamily="monospace">10 20 30</text>
          <text x="160" y="136" textAnchor="middle" fontSize="12" fill="#54575F">No slow Python for-loop needed</text>
        </svg>
      );

    case 'polar-cartesian':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="Polar to Cartesian coordinates diagram">
          <line x1="56" y1="136" x2="292" y2="136" stroke="#9EA3A8" strokeWidth="1.5" />
          <line x1="56" y1="136" x2="56" y2="24" stroke="#9EA3A8" strokeWidth="1.5" />
          <line x1="56" y1="136" x2="242" y2="48" stroke="#F2541B" strokeWidth="3" />
          <line x1="242" y1="48" x2="242" y2="136" stroke="#262626" strokeWidth="1.5" strokeDasharray="4 4" />
          <circle cx="56" cy="136" r="6" fill="#262626" />
          <circle cx="242" cy="48" r="8" fill="#F2541B" />
          <text x="142" y="82" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">r = 2.0m</text>
          <text x="108" y="128" textAnchor="middle" fontSize="12" fontWeight="700">θ</text>
          <text x="150" y="156" textAnchor="middle" fontSize="12" fontFamily="monospace">x = r * np.cos(θ)</text>
          <text x="280" y="96" textAnchor="middle" fontSize="12" fontFamily="monospace">y = r * np.sin(θ)</text>
        </svg>
      );

    // ── MODULE 4 ──────────────────────────────────────────────────────────────
    case 'function-recipe':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Function vending machine input and return diagram">
          <rect x="96" y="42" width="148" height="76" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="170" y="76" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace">move_to(x, y)</text>
          <text x="170" y="98" textAnchor="middle" fontSize="11" fill="#54575F">Vending Machine</text>
          <line x1="18" y1="80" x2="90" y2="80" stroke="#262626" strokeWidth="2" />
          <polygon points="94,80 84,74 84,86" fill="#262626" />
          <line x1="246" y1="80" x2="314" y2="80" stroke="#F2541B" strokeWidth="2.5" />
          <polygon points="322,80 310,74 310,86" fill="#F2541B" />
          <text x="54" y="66" textAnchor="middle" fontSize="12" fontFamily="monospace">(3, 4)</text>
          <text x="284" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B" fontFamily="monospace">return 5.0</text>
        </svg>
      );

    case 'args-pizza':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Positional vs keyword arguments pizza analogy">
          <rect x="14" y="20" width="150" height="126" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="89" y="46" textAnchor="middle" fontSize="13" fontWeight="700">Positional (Order)</text>
          <text x="89" y="78" textAnchor="middle" fontSize="12" fontFamily="monospace" fill="#F2541B">move_to(3, 4)</text>
          <text x="89" y="108" textAnchor="middle" fontSize="11" fill="#54575F">Seat 1 -&gt; x = 3</text>
          <text x="89" y="126" textAnchor="middle" fontSize="11" fill="#54575F">Seat 2 -&gt; y = 4</text>

          <rect x="176" y="20" width="150" height="126" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="251" y="46" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">Keyword (Name Tag)</text>
          <text x="251" y="78" textAnchor="middle" fontSize="11" fontFamily="monospace">move_to(y=4, x=3)</text>
          <text x="251" y="108" textAnchor="middle" fontSize="11" fill="#54575F">Name tags never</text>
          <text x="251" y="126" textAnchor="middle" fontSize="11" fill="#54575F">mix up values!</text>
        </svg>
      );

    case 'lambda-note':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Lambda sticky note one-line function">
          <rect x="20" y="26" width="136" height="112" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="88" y="52" textAnchor="middle" fontSize="13" fontWeight="700">def Recipe Card</text>
          <text x="88" y="82" textAnchor="middle" fontSize="11" fontFamily="monospace">def dbl(x):</text>
          <text x="88" y="102" textAnchor="middle" fontSize="11" fontFamily="monospace">  return x * 2</text>

          <rect x="184" y="26" width="136" height="112" rx="12" fill="#FEF3C7" stroke="#F2541B" strokeWidth="2" />
          <text x="252" y="52" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">lambda Sticky Note</text>
          <text x="252" y="86" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">lambda x: x * 2</text>
          <text x="252" y="114" textAnchor="middle" fontSize="11" fill="#54575F">1 line · map / filter</text>
        </svg>
      );

    case 'module-toolbox':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="User robotkit module and Python standard modules">
          <rect x="18" y="24" width="144" height="118" rx="14" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="90" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">robotkit.py</text>
          <text x="90" y="76" textAnchor="middle" fontSize="11" fontFamily="monospace">move_to()</text>
          <text x="90" y="96" textAnchor="middle" fontSize="11" fontFamily="monospace">stop_motors()</text>
          <text x="90" y="116" textAnchor="middle" fontSize="11" fontFamily="monospace">battery_left()</text>

          <rect x="178" y="24" width="144" height="118" rx="14" fill="#262626" />
          <text x="250" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#EAEBEC">Standard Library</text>
          <text x="250" y="76" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#A4C639">math · random</text>
          <text x="250" y="96" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#A4C639">time · pathlib</text>
          <text x="250" y="116" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#A4C639">json · logging</text>
        </svg>
      );

    // ── MODULE 5 ──────────────────────────────────────────────────────────────
    case 'class-blueprint':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Cookie cutter class blueprint to objects">
          <rect x="18" y="42" width="110" height="80" rx="12" fill="#D8DADF" stroke="#262626" strokeWidth="2" strokeDasharray="5 3" />
          <text x="73" y="74" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">class Robot</text>
          <text x="73" y="96" textAnchor="middle" fontSize="11" fill="#54575F">Cookie Cutter</text>
          <line x1="132" y1="68" x2="196" y2="46" stroke="#9EA3A8" strokeWidth="2" />
          <line x1="132" y1="96" x2="196" y2="118" stroke="#9EA3A8" strokeWidth="2" />
          <rect x="200" y="22" width="116" height="46" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <rect x="200" y="96" width="116" height="46" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="258" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">Rover-1</text>
          <text x="258" y="124" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">Rover-2</text>
        </svg>
      );

    case 'self-nametag':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="self name tag keeping two robots separate">
          <rect x="20" y="26" width="136" height="114" rx="14" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <rect x="44" y="14" width="88" height="24" rx="12" fill="#F2541B" />
          <text x="88" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">self is r1</text>
          <text x="88" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">name = "R1"</text>
          <text x="88" y="98" textAnchor="middle" fontSize="13" fontFamily="monospace">bat = 90%</text>
          <text x="88" y="124" textAnchor="middle" fontSize="11" fill="#54575F">__init__ setup</text>

          <rect x="184" y="26" width="136" height="114" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <rect x="208" y="14" width="88" height="24" rx="12" fill="#262626" />
          <text x="252" y="30" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">self is r2</text>
          <text x="252" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">name = "R2"</text>
          <text x="252" y="98" textAnchor="middle" fontSize="13" fontFamily="monospace">bat = 45%</text>
          <text x="252" y="124" textAnchor="middle" fontSize="11" fill="#54575F">__init__ setup</text>
        </svg>
      );

    case 'instance-vs-class':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Instance variable water bottle vs class variable cooler">
          <rect x="18" y="22" width="144" height="120" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="90" y="48" textAnchor="middle" fontSize="13" fontWeight="700">Instance (self.bat)</text>
          <text x="90" y="78" textAnchor="middle" fontSize="12" fill="#54575F">Own Water Bottle</text>
          <text x="90" y="108" textAnchor="middle" fontSize="11" fontFamily="monospace">r1: 90  |  r2: 45</text>

          <rect x="178" y="22" width="144" height="120" rx="14" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="250" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">Class (fleet_count)</text>
          <text x="250" y="78" textAnchor="middle" fontSize="12" fill="#54575F">Shared Room Cooler</text>
          <text x="250" y="108" textAnchor="middle" fontSize="11" fontFamily="monospace">Robot.count = 2</text>
        </svg>
      );

    case 'inheritance-tree':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Robot inheritance tree diagram">
          <rect x="92" y="12" width="136" height="34" rx="10" fill="#262626" />
          <text x="160" y="34" textAnchor="middle" fill="#EAEBEC" fontSize="14" fontWeight="700" fontFamily="monospace">Robot</text>
          <line x1="160" y1="46" x2="160" y2="64" stroke="#9EA3A8" strokeWidth="2" />
          <rect x="76" y="64" width="168" height="34" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="160" y="86" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace">MobileRobot</text>
          <line x1="160" y1="98" x2="160" y2="116" stroke="#F2541B" strokeWidth="2" />
          <rect x="60" y="116" width="200" height="34" rx="10" fill="#F2541B" />
          <text x="160" y="138" textAnchor="middle" fill="#EAEBEC" fontSize="14" fontWeight="700" fontFamily="monospace">DiffDriveRobot</text>
        </svg>
      );

    case 'polymorphism-remote':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Polymorphism one Sensor.read() button diagram">
          <rect x="98" y="14" width="144" height="36" rx="18" fill="#262626" />
          <text x="170" y="37" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">sensor.read()</text>
          <line x1="120" y1="50" x2="62" y2="84" stroke="#9EA3A8" strokeWidth="1.8" />
          <line x1="170" y1="50" x2="170" y2="84" stroke="#9EA3A8" strokeWidth="1.8" />
          <line x1="220" y1="50" x2="278" y2="84" stroke="#9EA3A8" strokeWidth="1.8" />

          <rect x="14" y="86" width="96" height="58" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="62" y="110" textAnchor="middle" fontSize="12" fontWeight="700">Ultrasonic</text>
          <text x="62" y="130" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#F2541B">1.42 m</text>

          <rect x="122" y="86" width="96" height="58" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="170" y="110" textAnchor="middle" fontSize="12" fontWeight="700">LiDAR</text>
          <text x="170" y="130" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#F2541B">360 pts</text>

          <rect x="230" y="86" width="96" height="58" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <text x="278" y="110" textAnchor="middle" fontSize="12" fontWeight="700">IMU</text>
          <text x="278" y="130" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#F2541B">yaw 12°</text>
        </svg>
      );

    // ── MODULE 6 ──────────────────────────────────────────────────────────────
    case 'try-safety-net':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Try except safety net diagram">
          <rect x="96" y="18" width="128" height="38" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="160" y="42" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace">try: read()</text>
          <line x1="160" y1="56" x2="160" y2="86" stroke="#F2541B" strokeWidth="2" strokeDasharray="4 4" />
          <path d="M40 94 Q160 128 280 94" fill="none" stroke="#F2541B" strokeWidth="3" />
          <text x="160" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B" fontFamily="monospace">
            except SensorTimeout: safe stop
          </text>
        </svg>
      );

    case 'with-file':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="with open file auto-close notebook diagram">
          <rect x="24" y="26" width="136" height="112" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="92" y="54" textAnchor="middle" fontSize="13" fontWeight="700">with open(...) as f:</text>
          <text x="92" y="84" textAnchor="middle" fontSize="11" fontFamily="monospace">'r' read · 'a' add</text>
          <text x="92" y="106" textAnchor="middle" fontSize="11" fontFamily="monospace">'w' fresh write</text>

          <rect x="180" y="26" width="136" height="112" rx="12" fill="#EFF0F2" stroke="#A4C639" strokeWidth="2" />
          <text x="248" y="54" textAnchor="middle" fontSize="13" fontWeight="700" fill="#6B8A14">Auto-Close</text>
          <text x="248" y="84" textAnchor="middle" fontSize="12">CSV &amp; JSON logs</text>
          <text x="248" y="106" textAnchor="middle" fontSize="11" fill="#54575F">Never forgets close()</text>
        </svg>
      );

    case 'generator-conveyor':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Generator yield lazy chef conveyor belt diagram">
          <text x="160" y="28" textAnchor="middle" fontSize="13" fontWeight="700">Lazy Chef (yield): 1 item on next()</text>
          <rect x="34" y="96" width="252" height="28" rx="14" fill="#D8DADF" stroke="#262626" strokeWidth="2" />
          <circle cx="62" cy="110" r="6" fill="#262626" />
          <circle cx="160" cy="110" r="6" fill="#262626" />
          <circle cx="258" cy="110" r="6" fill="#262626" />
          <rect x="64" y="48" width="56" height="38" rx="8" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <rect x="134" y="48" width="66" height="38" rx="8" fill="#F2541B" />
          <text x="92" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">2.1m</text>
          <text x="167" y="72" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontWeight="700" fontFamily="monospace">yield</text>
          <text x="160" y="148" textAnchor="middle" fontSize="11" fill="#54575F">Streams millions of scans using tiny RAM</text>
        </svg>
      );

    case 'any-all-check':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="any vs all truth check diagram">
          <rect x="18" y="26" width="144" height="114" rx="14" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="90" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill="#F2541B">any()</text>
          <text x="90" y="80" textAnchor="middle" fontSize="12" fontWeight="600">Anybody home?</text>
          <text x="90" y="108" textAnchor="middle" fontSize="11" fontFamily="monospace">[F, T, F] -&gt; True</text>

          <rect x="178" y="26" width="144" height="114" rx="14" fill="#EFF0F2" stroke="#A4C639" strokeWidth="2" />
          <text x="250" y="54" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill="#6B8A14">all()</text>
          <text x="250" y="80" textAnchor="middle" fontSize="12" fontWeight="600">Everybody ready?</text>
          <text x="250" y="108" textAnchor="middle" fontSize="11" fontFamily="monospace">[T, F, T] -&gt; False</text>
        </svg>
      );

    case 'zlib-vacuum':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="zlib vacuum bag log compression diagram">
          <rect x="18" y="34" width="128" height="92" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="82" y="64" textAnchor="middle" fontSize="12" fontWeight="700">Raw Log (240 B)</text>
          <text x="82" y="92" textAnchor="middle" fontSize="10" fill="#54575F">Fluffy Duvet</text>
          <line x1="150" y1="80" x2="188" y2="80" stroke="#F2541B" strokeWidth="2.5" />
          <polygon points="196,80 184,74 184,86" fill="#F2541B" />
          <rect x="200" y="50" width="120" height="60" rx="14" fill="#262626" />
          <text x="260" y="76" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">zlib (35 B)</text>
          <text x="260" y="96" textAnchor="middle" fontSize="10" fill="#A4C639">100% lossless pack</text>
        </svg>
      );

    // ── MODULE 7 ──────────────────────────────────────────────────────────────
    case 'numpy-reshape':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="NumPy 12 eggs reshaped to 3x4 grid">
          <text x="170" y="26" textAnchor="middle" fontSize="12" fontWeight="700" fill="#54575F">12 items -&gt; .reshape(3, 4) · shape=(3, 4) · ndim=2</text>
          <rect x="18" y="64" width="122" height="36" rx="8" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="79" y="87" textAnchor="middle" fontSize="12" fontFamily="monospace">[0, 1, ... 11]</text>
          <line x1="146" y1="82" x2="180" y2="82" stroke="#F2541B" strokeWidth="2.5" />
          <polygon points="186,82 176,76 176,88" fill="#F2541B" />
          <rect x="192" y="42" width="130" height="82" rx="10" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          {[0, 1, 2].map((r) => (
            <text key={r} x="257" y={66 + r * 22} textAnchor="middle" fontSize="11" fontFamily="monospace">
              [{r*4}  {r*4+1}  {r*4+2}  {r*4+3}]
            </text>
          ))}
          <text x="170" y="148" textAnchor="middle" fontSize="11" fill="#54575F">hstack / vstack join · split cuts · newaxis adds dim</text>
        </svg>
      );

    case 'dataframe-table':
      return (
        <svg viewBox="0 0 320 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Pandas DataFrame smart spreadsheet diagram">
          <rect x="34" y="22" width="252" height="114" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <rect x="34" y="22" width="252" height="34" rx="8" fill="#262626" />
          <line x1="118" y1="22" x2="118" y2="136" stroke="#C2C5CC" strokeWidth="1.5" />
          <line x1="202" y1="22" x2="202" y2="136" stroke="#C2C5CC" strokeWidth="1.5" />
          <line x1="34" y1="94" x2="286" y2="94" stroke="#C2C5CC" strokeWidth="1.5" />
          <text x="76" y="44" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontFamily="monospace">bot</text>
          <text x="160" y="44" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontFamily="monospace">volts</text>
          <text x="244" y="44" textAnchor="middle" fill="#EAEBEC" fontSize="13" fontFamily="monospace">dist</text>
          <text x="76" y="79" textAnchor="middle" fontSize="13" fontFamily="monospace">R1</text>
          <text x="160" y="79" textAnchor="middle" fontSize="13" fontFamily="monospace">12.4</text>
          <text x="244" y="79" textAnchor="middle" fontSize="13" fontFamily="monospace">2.4</text>
          <text x="76" y="121" textAnchor="middle" fontSize="13" fontFamily="monospace">R2</text>
          <text x="160" y="121" textAnchor="middle" fontSize="13" fill="#F2541B" fontWeight="700" fontFamily="monospace">NaN</text>
          <text x="244" y="121" textAnchor="middle" fontSize="13" fontFamily="monospace">0.9</text>
          <text x="160" y="155" textAnchor="middle" fontSize="11" fill="#54575F">loc = label · iloc = number · fillna() cleans NaN</text>
        </svg>
      );

    case 'plot-anatomy':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="Matplotlib Figure and Axes canvas anatomy">
          <rect x="18" y="16" width="304" height="142" rx="14" fill="#EFF0F2" stroke="#9EA3A8" strokeWidth="1.5" />
          <text x="170" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#54575F">Figure (Whole Canvas)</text>
          <rect x="54" y="44" width="232" height="92" rx="8" fill="#EAEBEC" stroke="#262626" strokeWidth="1.75" />
          <text x="170" y="60" textAnchor="middle" fontSize="11" fontWeight="700">Axes Title + Legend</text>
          <polyline points="72,118 118,96 168,104 222,74 268,68" fill="none" stroke="#F2541B" strokeWidth="2.8" />
          <circle cx="222" cy="74" r="4.5" fill="#262626" />
          <text x="170" y="152" textAnchor="middle" fontSize="11" fill="#54575F">line · scatter · bar · hist · subplots(1, 2)</text>
        </svg>
      );

    case 'advanced-charts':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Pie, stacked bar, area, and heatmap charts">
          <circle cx="58" cy="76" r="34" fill="#EFF0F2" stroke="#262626" strokeWidth="1.5" />
          <path d="M58 76 L58 42 A34 34 0 1 1 28 94 Z" fill="#F2541B" />
          <text x="58" y="132" textAnchor="middle" fontSize="11" fontWeight="700">Pie (Shares)</text>

          <rect x="134" y="76" width="24" height="34" fill="#262626" />
          <rect x="134" y="48" width="24" height="28" fill="#F2541B" />
          <rect x="172" y="84" width="24" height="26" fill="#262626" />
          <rect x="172" y="56" width="24" height="28" fill="#F2541B" />
          <text x="165" y="132" textAnchor="middle" fontSize="11" fontWeight="700">Stacked (bottom=)</text>

          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <rect
                key={`${r}-${c}`}
                x={236 + c * 26}
                y={42 + r * 24}
                width="24"
                height="22"
                fill={(r + c) % 2 === 0 ? '#262626' : '#F2541B'}
                opacity={0.25 + (r + c) * 0.16}
              />
            ))
          )}
          <text x="275" y="132" textAnchor="middle" fontSize="11" fontWeight="700">Heatmap (imshow)</text>
        </svg>
      );

    case 'timeseries-resample':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Time series to_datetime and resample pipeline">
          <rect x="14" y="46" width="94" height="62" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="61" y="72" textAnchor="middle" fontSize="11" fontWeight="700">1. to_datetime</text>
          <text x="61" y="92" textAnchor="middle" fontSize="10" fill="#54575F">Text -&gt; Clock</text>
          <line x1="112" y1="77" x2="128" y2="77" stroke="#F2541B" strokeWidth="2" />
          <rect x="130" y="46" width="90" height="62" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="175" y="72" textAnchor="middle" fontSize="11" fontWeight="700">2. set_index</text>
          <text x="175" y="92" textAnchor="middle" fontSize="10" fill="#54575F">Sort by time</text>
          <line x1="224" y1="77" x2="240" y2="77" stroke="#F2541B" strokeWidth="2" />
          <rect x="242" y="46" width="84" height="62" rx="10" fill="#F2541B" />
          <text x="284" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">3. resample</text>
          <text x="284" y="92" textAnchor="middle" fontSize="10" fill="#EAEBEC">2min mean</text>
          <text x="170" y="138" textAnchor="middle" fontSize="11" fill="#54575F">Smooths noisy 1-min sensor data cleanly</text>
        </svg>
      );

    // ── PAPER 2 · MODULE 1 (ROS 2 FUNDAMENTALS) ─────────────────────────────
    case 'ros-vs-ros2':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 1 roscore vs ROS 2 peer-to-peer DDS">
          <rect x="14" y="20" width="148" height="126" rx="12" fill="#EFF0F2" stroke="#9EA3A8" strokeWidth="1.75" />
          <text x="88" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#54575F">ROS 1 (Old)</text>
          <rect x="46" y="54" width="84" height="28" rx="8" fill="#262626" />
          <text x="88" y="72" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#EAEBEC">roscore</text>
          <text x="88" y="106" textAnchor="middle" fontSize="11" fill="#B91C1C">Single point of</text>
          <text x="88" y="122" textAnchor="middle" fontSize="11" fill="#B91C1C">failure!</text>

          <rect x="178" y="20" width="148" height="126" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="252" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">ROS 2 (DDS Mesh)</text>
          <circle cx="216" cy="84" r="18" fill="#262626" />
          <circle cx="288" cy="84" r="18" fill="#F2541B" />
          <line x1="234" y1="84" x2="270" y2="84" stroke="#A4C639" strokeWidth="3" />
          <text x="216" y="88" textAnchor="middle" fontSize="10" fill="#EAEBEC" fontFamily="monospace">N1</text>
          <text x="288" y="88" textAnchor="middle" fontSize="10" fill="#EAEBEC" fontFamily="monospace">N2</text>
          <text x="252" y="126" textAnchor="middle" fontSize="11" fill="#54575F">No master · Peer-to-peer</text>
        </svg>
      );

    case 'ros-layers':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 stack layers from OS to Nodes">
          <rect x="34" y="16" width="272" height="34" rx="10" fill="#F2541B" />
          <text x="170" y="38" textAnchor="middle" fontSize="13" fontWeight="700" fill="#EAEBEC">Your Robot Nodes (rclpy / rclcpp)</text>
          <rect x="34" y="62" width="272" height="34" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="170" y="84" textAnchor="middle" fontSize="12" fontWeight="700">ROS 2 + DDS Middleware (QoS)</text>
          <rect x="34" y="108" width="272" height="34" rx="10" fill="#262626" />
          <text x="170" y="130" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">Ubuntu 22.04 LTS (Humble)</text>
        </svg>
      );

    case 'dds-discovery':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="DDS Domain ID walkie-talkie channels">
          <rect x="14" y="22" width="148" height="120" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="88" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">ROS_DOMAIN_ID = 0</text>
          <text x="88" y="80" textAnchor="middle" fontSize="12" fontFamily="monospace">/cmd_vel &lt;-&gt; bot</text>
          <text x="88" y="114" textAnchor="middle" fontSize="11" fill="#54575F">Channel 0 hears Ch 0</text>

          <rect x="178" y="22" width="148" height="120" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="252" y="46" textAnchor="middle" fontSize="12" fontWeight="700">ROS_DOMAIN_ID = 7</text>
          <text x="252" y="80" textAnchor="middle" fontSize="12" fontFamily="monospace">Your lab robot</text>
          <text x="252" y="114" textAnchor="middle" fontSize="11" fill="#6B8A14">Zero crosstalk!</text>
        </svg>
      );

    case 'ros-workspace':
      return (
        <svg viewBox="0 0 340 175" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 workspace 4 folders src build install log">
          <text x="170" y="24" textAnchor="middle" fontSize="12" fontWeight="700" fill="#54575F">~/ros2_ws/ Workspace Overlay</text>
          {[
            { name: 'src/', desc: 'Your code', color: '#F2541B', text: '#EAEBEC' },
            { name: 'build/', desc: 'Temp files', color: '#EFF0F2', text: '#262626' },
            { name: 'install/', desc: 'Run this!', color: '#262626', text: '#A4C639' },
            { name: 'log/', desc: 'Build logs', color: '#EFF0F2', text: '#54575F' },
          ].map((f, i) => (
            <g key={f.name}>
              <rect x={16 + i * 79} y="44" width="72" height="72" rx="10" fill={f.color} stroke="#262626" strokeWidth="1.5" />
              <text x={52 + i * 79} y="74" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill={f.text}>{f.name}</text>
              <text x={52 + i * 79} y="96" textAnchor="middle" fontSize="10" fill={f.text}>{f.desc}</text>
            </g>
          ))}
          <text x="170" y="144" textAnchor="middle" fontSize="11" fontFamily="monospace" fontWeight="700" fill="#F2541B">
            Always: source install/setup.bash
          </text>
        </svg>
      );

    case 'colcon-build-flow':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="colcon build and source install setup flow">
          <rect x="16" y="48" width="90" height="58" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="61" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace">src/pkg</text>
          <text x="61" y="92" textAnchor="middle" fontSize="10" fill="#54575F">Edit code</text>
          <line x1="110" y1="77" x2="128" y2="77" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="130" y="48" width="94" height="58" rx="10" fill="#F2541B" />
          <text x="177" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">colcon</text>
          <text x="177" y="92" textAnchor="middle" fontSize="10" fill="#EAEBEC">build</text>
          <line x1="228" y1="77" x2="246" y2="77" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="248" y="48" width="76" height="58" rx="10" fill="#262626" />
          <text x="286" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#A4C639">source</text>
          <text x="286" y="92" textAnchor="middle" fontSize="10" fill="#EAEBEC">setup.bash</text>
          <text x="170" y="138" textAnchor="middle" fontSize="11" fill="#54575F">--symlink-install skips rebuilds for Python!</text>
        </svg>
      );

    case 'ros-cli-map':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 CLI inspect commands map">
          <rect x="14" y="18" width="148" height="60" rx="10" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="88" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#F2541B">ros2 node list</text>
          <text x="88" y="62" textAnchor="middle" fontSize="10" fill="#54575F">Who is running?</text>

          <rect x="178" y="18" width="148" height="60" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="252" y="42" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">ros2 topic echo</text>
          <text x="252" y="62" textAnchor="middle" fontSize="10" fill="#54575F">Read live stream</text>

          <rect x="14" y="90" width="148" height="60" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="88" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">ros2 service call</text>
          <text x="88" y="134" textAnchor="middle" fontSize="10" fill="#54575F">One-shot ask</text>

          <rect x="178" y="90" width="148" height="60" rx="10" fill="#EFF0F2" stroke="#A4C639" strokeWidth="2" />
          <text x="252" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#6B8A14">ros2 bag record</text>
          <text x="252" y="134" textAnchor="middle" fontSize="10" fill="#54575F">Flight recorder</text>
        </svg>
      );

    // ── PAPER 2 · MODULE 2 (ROS 2 PROGRAMMING) ──────────────────────────────
    case 'rclpy-spin-loop':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="rclpy init node spin shutdown lifecycle">
          <rect x="14" y="48" width="66" height="54" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="47" y="79" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace">init()</text>
          <line x1="82" y1="75" x2="100" y2="75" stroke="#F2541B" strokeWidth="2" />
          <rect x="102" y="40" width="136" height="70" rx="35" fill="#F2541B" />
          <text x="170" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">rclpy.spin()</text>
          <text x="170" y="90" textAnchor="middle" fontSize="10" fill="#EAEBEC">Timers + Callbacks</text>
          <line x1="240" y1="75" x2="258" y2="75" stroke="#262626" strokeWidth="2" />
          <rect x="260" y="48" width="66" height="54" rx="10" fill="#262626" />
          <text x="293" y="79" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">shutdown</text>
          <text x="170" y="140" textAnchor="middle" fontSize="11" fill="#54575F">Never block callbacks with time.sleep()!</text>
        </svg>
      );

    case 'pubsub-topic':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Publisher Topic Subscriber radio station analogy">
          <rect x="16" y="46" width="84" height="58" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="58" y="72" textAnchor="middle" fontSize="12" fontWeight="700">Publisher</text>
          <text x="58" y="90" textAnchor="middle" fontSize="10" fill="#54575F">Radio DJ</text>
          <line x1="102" y1="75" x2="128" y2="75" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="130" y="52" width="82" height="46" rx="23" fill="#F2541B" />
          <text x="171" y="79" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">/scan</text>
          <line x1="214" y1="75" x2="240" y2="52" stroke="#F2541B" strokeWidth="2" />
          <line x1="214" y1="75" x2="240" y2="104" stroke="#F2541B" strokeWidth="2" />
          <rect x="242" y="24" width="82" height="42" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="283" y="49" textAnchor="middle" fontSize="11" fontWeight="700">Sub 1</text>
          <rect x="242" y="84" width="82" height="42" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="283" y="109" textAnchor="middle" fontSize="11" fontWeight="700">Sub 2</text>
          <text x="170" y="146" textAnchor="middle" fontSize="11" fill="#54575F">Many-to-many · One-way stream</text>
        </svg>
      );

    case 'service-client':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 Service Client Request and Server Response">
          <rect x="18" y="42" width="102" height="68" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="69" y="72" textAnchor="middle" fontSize="13" fontWeight="700">Client</text>
          <text x="69" y="92" textAnchor="middle" fontSize="10" fill="#54575F">Asks once</text>
          <line x1="124" y1="60" x2="216" y2="60" stroke="#F2541B" strokeWidth="2.5" />
          <polygon points="220,60 210,54 210,66" fill="#F2541B" />
          <text x="172" y="50" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B">Request (a, b)</text>
          <line x1="216" y1="92" x2="124" y2="92" stroke="#6B8A14" strokeWidth="2.5" />
          <polygon points="120,92 130,86 130,98" fill="#6B8A14" />
          <text x="172" y="112" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B8A14">Response (sum)</text>
          <rect x="222" y="42" width="100" height="68" rx="14" fill="#262626" />
          <text x="272" y="72" textAnchor="middle" fontSize="13" fontWeight="700" fill="#EAEBEC">Server</text>
          <text x="272" y="92" textAnchor="middle" fontSize="10" fill="#A4C639">Replies fast</text>
          <text x="170" y="144" textAnchor="middle" fontSize="11" fill="#54575F">Use call_async() — never block spin()!</text>
        </svg>
      );

    case 'action-feedback':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 Action Goal Feedback Result and Cancel">
          <rect x="16" y="34" width="96" height="84" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="64" y="70" textAnchor="middle" fontSize="12" fontWeight="700">Action Client</text>
          <text x="64" y="90" textAnchor="middle" fontSize="10" fill="#54575F">Can Cancel!</text>
          <line x1="116" y1="48" x2="220" y2="48" stroke="#F2541B" strokeWidth="2.5" />
          <text x="168" y="39" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B">1. Goal (order)</text>
          <line x1="220" y1="76" x2="116" y2="76" stroke="#262626" strokeWidth="2" strokeDasharray="4 3" />
          <text x="168" y="69" textAnchor="middle" fontSize="11" fontWeight="700">2. Feedback (%)</text>
          <line x1="220" y1="104" x2="116" y2="104" stroke="#6B8A14" strokeWidth="2.5" />
          <text x="168" y="120" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B8A14">3. Final Result</text>
          <rect x="224" y="34" width="100" height="84" rx="14" fill="#262626" />
          <text x="274" y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">Action Server</text>
          <text x="274" y="90" textAnchor="middle" fontSize="10" fill="#A4C639">Long task</text>
          <text x="170" y="146" textAnchor="middle" fontSize="11" fill="#54575F">Goal + Feedback + Result = Built for motion</text>
        </svg>
      );

    case 'custom-interface-build':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Custom .msg .srv .action rosidl CMake package build">
          <rect x="14" y="32" width="96" height="86" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="62" y="58" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">.msg / .srv</text>
          <text x="62" y="80" textAnchor="middle" fontSize="11" fontFamily="monospace">--- divider</text>
          <text x="62" y="100" textAnchor="middle" fontSize="10" fill="#54575F">Req / Res / Fb</text>
          <line x1="114" y1="75" x2="132" y2="75" stroke="#262626" strokeWidth="2" />
          <rect x="134" y="32" width="90" height="86" rx="12" fill="#262626" />
          <text x="179" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">rosidl</text>
          <text x="179" y="86" textAnchor="middle" fontSize="10" fill="#A4C639">CMake + xml</text>
          <line x1="228" y1="75" x2="246" y2="75" stroke="#262626" strokeWidth="2" />
          <rect x="248" y="32" width="78" height="86" rx="12" fill="#EFF0F2" stroke="#6B8A14" strokeWidth="2" />
          <text x="287" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#6B8A14">Py + C++</text>
          <text x="287" y="86" textAnchor="middle" fontSize="10" fill="#54575F">Auto classes</text>
          <text x="170" y="144" textAnchor="middle" fontSize="11" fill="#54575F">Keep custom interfaces in a separate CMake pkg</text>
        </svg>
      );

    case 'param-yaml':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="YAML parameter file loaded into ROS 2 node at runtime">
          <rect x="16" y="26" width="136" height="112" rx="12" fill="#1E2024" />
          <text x="84" y="48" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B" fontFamily="monospace">params.yaml</text>
          <text x="28" y="74" fontSize="10.5" fontFamily="monospace" fill="#EAEBEC">bot_node:</text>
          <text x="36" y="92" fontSize="10.5" fontFamily="monospace" fill="#EAEBEC">ros__parameters:</text>
          <text x="44" y="110" fontSize="10.5" fontFamily="monospace" fill="#A4C639">max_speed: 1.4</text>
          <line x1="156" y1="82" x2="188" y2="82" stroke="#F2541B" strokeWidth="2.5" />
          <polygon points="194,82 184,76 184,88" fill="#F2541B" />
          <rect x="198" y="38" width="126" height="88" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="261" y="70" textAnchor="middle" fontSize="12" fontWeight="700">Live Node</text>
          <text x="261" y="92" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#F2541B">declare_parameter</text>
          <text x="261" y="112" textAnchor="middle" fontSize="10" fill="#54575F">Tune without rebuild</text>
        </svg>
      );

    case 'qos-policies':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="QoS Reliable vs Best Effort compatibility table">
          <rect x="16" y="20" width="146" height="122" rx="12" fill="#EFF0F2" stroke="#6B8A14" strokeWidth="2" />
          <text x="89" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#6B8A14">RELIABLE</text>
          <text x="89" y="74" textAnchor="middle" fontSize="11">Resends lost packets</text>
          <text x="89" y="98" textAnchor="middle" fontSize="10" fill="#54575F">Goals, params, maps</text>
          <text x="89" y="124" textAnchor="middle" fontSize="11" fontWeight="700">Signed parcel</text>

          <rect x="178" y="20" width="146" height="122" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="251" y="46" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">BEST_EFFORT</text>
          <text x="251" y="74" textAnchor="middle" fontSize="11">Latest frame only</text>
          <text x="251" y="98" textAnchor="middle" fontSize="10" fill="#54575F">Camera, LiDAR, IMU</text>
          <text x="251" y="124" textAnchor="middle" fontSize="11" fontWeight="700">Live TV stream</text>
        </svg>
      );

    case 'lifecycle-states':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ROS 2 Managed Lifecycle Node States">
          {[
            { label: 'Unconf', x: 14, fill: '#EFF0F2', tc: '#262626' },
            { label: 'Inactive', x: 122, fill: '#262626', tc: '#EAEBEC' },
            { label: 'Active', x: 230, fill: '#A4C639', tc: '#262626' },
          ].map((st) => (
            <g key={st.label}>
              <rect x={st.x} y="48" width="96" height="54" rx="14" fill={st.fill} stroke="#262626" strokeWidth="1.75" />
              <text x={st.x + 48} y="80" textAnchor="middle" fontSize="12" fontWeight="700" fill={st.tc}>{st.label}</text>
            </g>
          ))}
          <line x1="112" y1="75" x2="120" y2="75" stroke="#F2541B" strokeWidth="2.5" />
          <line x1="220" y1="75" x2="228" y2="75" stroke="#F2541B" strokeWidth="2.5" />
          <text x="170" y="136" textAnchor="middle" fontSize="11" fill="#54575F">configure -&gt; activate -&gt; deactivate -&gt; cleanup</text>
        </svg>
      );

    case 'launch-file-tree':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Launch file orchestrating multiple nodes and YAML">
          <rect x="92" y="16" width="156" height="36" rx="12" fill="#F2541B" />
          <text x="170" y="39" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">robot.launch.py</text>
          <line x1="130" y1="52" x2="64" y2="88" stroke="#262626" strokeWidth="2" />
          <line x1="170" y1="52" x2="170" y2="88" stroke="#262626" strokeWidth="2" />
          <line x1="210" y1="52" x2="276" y2="88" stroke="#262626" strokeWidth="2" />
          <rect x="18" y="90" width="92" height="48" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="64" y="119" textAnchor="middle" fontSize="11" fontWeight="700">Node A + YAML</text>
          <rect x="124" y="90" width="92" height="48" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="170" y="119" textAnchor="middle" fontSize="11" fontWeight="700">Node B (ns)</text>
          <rect x="230" y="90" width="92" height="48" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="276" y="119" textAnchor="middle" fontSize="11" fontWeight="700">Remappings</text>
        </svg>
      );

    // ── PAPER 2 · MODULE 3 (FUSION 360) ──────────────────────────────────────
    case 'fusion-z-up':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Fusion 360 Z-Up coordinate system matching ROS 2 REP-103">
          <line x1="140" y1="120" x2="140" y2="30" stroke="#3B82F6" strokeWidth="3.5" />
          <line x1="140" y1="120" x2="246" y2="120" stroke="#F2541B" strokeWidth="3.5" />
          <line x1="140" y1="120" x2="86" y2="146" stroke="#6B8A14" strokeWidth="3.5" />
          <circle cx="140" cy="120" r="6" fill="#262626" />
          <text x="152" y="42" fontSize="13" fontWeight="700" fill="#3B82F6">Z UP (ROS Match)</text>
          <text x="252" y="124" fontSize="13" fontWeight="700" fill="#F2541B">X Forward</text>
          <text x="36" y="150" fontSize="13" fontWeight="700" fill="#6B8A14">Y Left</text>
        </svg>
      );

    case 'sketch-constraints':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Under-constrained blue vs fully constrained black sketch lines">
          <rect x="18" y="24" width="142" height="114" rx="12" fill="#EFF0F2" stroke="#3B82F6" strokeWidth="2" />
          <text x="89" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#3B82F6">Blue = Loose</text>
          <rect x="46" y="64" width="86" height="50" fill="none" stroke="#3B82F6" strokeWidth="2.5" strokeDasharray="5 3" />

          <rect x="180" y="24" width="142" height="114" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="251" y="48" textAnchor="middle" fontSize="12" fontWeight="700">Black = Locked</text>
          <rect x="208" y="64" width="86" height="50" fill="none" stroke="#262626" strokeWidth="2.5" />
          <text x="251" y="94" textAnchor="middle" fontSize="11" fontFamily="monospace">200 x 140 mm</text>
        </svg>
      );

    case 'fusion-3d-ops':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Extrude, Revolve, Sweep, and Loft 3D operations">
          {[
            { name: 'Extrude', desc: 'Push flat', x: 14 },
            { name: 'Revolve', desc: 'Spin axis', x: 96 },
            { name: 'Sweep', desc: 'Follow path', x: 178 },
            { name: 'Loft', desc: 'Blend shapes', x: 260 },
          ].map((op, i) => (
            <g key={op.name}>
              <rect x={op.x} y="32" width="70" height="96" rx="12" fill="#EFF0F2" stroke={i === 0 ? '#F2541B' : '#262626'} strokeWidth="1.75" />
              <text x={op.x + 35} y="70" textAnchor="middle" fontSize="12" fontWeight="700" fill={i === 0 ? '#F2541B' : '#262626'}>{op.name}</text>
              <text x={op.x + 35} y="96" textAnchor="middle" fontSize="10" fill="#54575F">{op.desc}</text>
            </g>
          ))}
        </svg>
      );

    case 'components-vs-bodies':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Fusion 360 Bodies vs Components for URDF Links">
          <rect x="16" y="24" width="144" height="114" rx="12" fill="#EFF0F2" stroke="#9EA3A8" strokeWidth="1.75" />
          <text x="88" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#54575F">Body (Clay Lump)</text>
          <text x="88" y="84" textAnchor="middle" fontSize="11">Cannot take Joints</text>
          <text x="88" y="108" textAnchor="middle" fontSize="11" fill="#54575F">Stays inside 1 part</text>

          <rect x="180" y="24" width="144" height="114" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="252" y="50" textAnchor="middle" fontSize="13" fontWeight="700" fill="#F2541B">Component</text>
          <text x="252" y="84" textAnchor="middle" fontSize="11" fontWeight="700">Own origin + motion</text>
          <text x="252" y="108" textAnchor="middle" fontSize="11" fill="#6B8A14">= 1 URDF &lt;link&gt;!</text>
        </svg>
      );

    case 'fusion-joints-urdf':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Fusion 360 Joint mapping to URDF joint types">
          <rect x="14" y="26" width="146" height="112" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="87" y="52" textAnchor="middle" fontSize="12" fontWeight="700">Fusion Joints</text>
          <text x="87" y="78" textAnchor="middle" fontSize="11">Rigid · Revolute</text>
          <text x="87" y="100" textAnchor="middle" fontSize="11">Slider (rail)</text>
          <line x1="164" y1="82" x2="180" y2="82" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="184" y="26" width="142" height="112" rx="12" fill="#262626" />
          <text x="255" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">URDF Joints</text>
          <text x="255" y="78" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#EAEBEC">fixed · continuous</text>
          <text x="255" y="100" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#A4C639">prismatic</text>
        </svg>
      );

    case 'parametric-fx':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Parametric variables driving CAD chassis dimensions">
          <rect x="20" y="26" width="140" height="112" rx="12" fill="#1E2024" />
          <text x="90" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">User Parameters (fx)</text>
          <text x="34" y="78" fontSize="11" fontFamily="monospace" fill="#EAEBEC">wheel_r = 45 mm</text>
          <text x="34" y="100" fontSize="11" fontFamily="monospace" fill="#A4C639">chassis_w = 220 mm</text>
          <line x1="164" y1="82" x2="188" y2="82" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="192" y="34" width="128" height="96" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="256" y="72" textAnchor="middle" fontSize="12" fontWeight="700">Whole Robot</text>
          <text x="256" y="96" textAnchor="middle" fontSize="11" fill="#54575F">Auto-resizes cleanly</text>
        </svg>
      );

    case 'stl-meter-scale':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="STL millimeter to Gazebo meter scale 0.001">
          <rect x="16" y="34" width="114" height="84" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="73" y="66" textAnchor="middle" fontSize="12" fontWeight="700">Fusion STL</text>
          <text x="73" y="88" textAnchor="middle" fontSize="11" fontFamily="monospace">200 mm</text>
          <line x1="134" y1="76" x2="190" y2="76" stroke="#F2541B" strokeWidth="2.5" />
          <text x="162" y="64" textAnchor="middle" fontSize="11" fontWeight="700" fill="#F2541B">× 0.001</text>
          <rect x="194" y="34" width="130" height="84" rx="12" fill="#262626" />
          <text x="259" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">URDF / Gazebo</text>
          <text x="259" y="88" textAnchor="middle" fontSize="11" fontFamily="monospace" fill="#A4C639">0.200 m</text>
          <text x="170" y="144" textAnchor="middle" fontSize="11" fill="#B91C1C">Forget 0.001 -&gt; 200-meter skyscraper robot!</text>
        </svg>
      );

    // ── PAPER 2 · MODULE 4 (URDF, TF2, GAZEBO, ROS2_CONTROL) ────────────────
    case 'urdf-sandwich':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="URDF link joint link sandwich">
          <rect x="16" y="48" width="90" height="58" rx="12" fill="#262626" />
          <text x="61" y="75" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">&lt;link&gt;</text>
          <text x="61" y="93" textAnchor="middle" fontSize="10" fill="#A4C639">base_link</text>
          <rect x="122" y="54" width="96" height="46" rx="23" fill="#F2541B" />
          <text x="170" y="81" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">&lt;joint&gt;</text>
          <rect x="234" y="48" width="90" height="58" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="279" y="75" textAnchor="middle" fontSize="12" fontWeight="700">&lt;link&gt;</text>
          <text x="279" y="93" textAnchor="middle" fontSize="10" fill="#54575F">wheel_left</text>
          <text x="170" y="138" textAnchor="middle" fontSize="11" fill="#54575F">Links are bones · Joints are hinges</text>
        </svg>
      );

    case 'urdf-tags':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Visual, Collision, and Inertial tags inside a URDF link">
          {[
            { tag: '<visual>', desc: 'Pretty skin', c: '#F2541B', tc: '#EAEBEC', x: 14 },
            { tag: '<collision>', desc: 'Bump box', c: '#EFF0F2', tc: '#262626', x: 122 },
            { tag: '<inertial>', desc: 'Mass + spin', c: '#262626', tc: '#A4C639', x: 230 },
          ].map((item) => (
            <g key={item.tag}>
              <rect x={item.x} y="32" width="96" height="88" rx="12" fill={item.c} stroke="#262626" strokeWidth="1.75" />
              <text x={item.x + 48} y="68" textAnchor="middle" fontSize="11.5" fontWeight="700" fontFamily="monospace" fill={item.tc}>{item.tag}</text>
              <text x={item.x + 48} y="94" textAnchor="middle" fontSize="11" fill={item.c === '#EFF0F2' ? '#54575F' : '#EAEBEC'}>{item.desc}</text>
            </g>
          ))}
          <text x="170" y="144" textAnchor="middle" fontSize="11" fill="#54575F">Missing &lt;inertial&gt; -&gt; Gazebo drops or explodes link!</text>
        </svg>
      );

    case 'xacro-macros':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="XACRO macro expanding into left and right wheels">
          <rect x="16" y="42" width="114" height="72" rx="12" fill="#F2541B" />
          <text x="73" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">xacro:macro</text>
          <text x="73" y="92" textAnchor="middle" fontSize="10.5" fill="#EAEBEC">1 wheel cookie cutter</text>
          <line x1="134" y1="68" x2="196" y2="48" stroke="#262626" strokeWidth="2" />
          <line x1="134" y1="88" x2="196" y2="108" stroke="#262626" strokeWidth="2" />
          <rect x="200" y="24" width="122" height="44" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="261" y="50" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">left_wheel</text>
          <rect x="200" y="88" width="122" height="44" rx="10" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="261" y="114" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="monospace">right_wheel</text>
        </svg>
      );

    case 'tf2-rep105':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="REP-105 TF2 frame chain map odom base_link sensor">
          {[
            { name: 'map', x: 12, fill: '#262626', tc: '#EAEBEC' },
            { name: 'odom', x: 96, fill: '#EFF0F2', tc: '#262626' },
            { name: 'base_link', x: 180, fill: '#F2541B', tc: '#EAEBEC' },
            { name: 'laser', x: 266, fill: '#EFF0F2', tc: '#6B8A14' },
          ].map((f, idx) => (
            <g key={f.name}>
              {idx > 0 && <line x1={f.x - 14} y1="76" x2={f.x} y2="76" stroke="#262626" strokeWidth="2" />}
              <rect x={f.x} y="50" width="70" height="52" rx="10" fill={f.fill} stroke="#262626" strokeWidth="1.75" />
              <text x={f.x + 35} y="80" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill={f.tc}>{f.name}</text>
            </g>
          ))}
          <text x="170" y="136" textAnchor="middle" fontSize="11" fill="#54575F">odom drifts smoothly · map jumps to fix</text>
        </svg>
      );

    case 'gazebo-bridge-clock':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Gazebo Fortress ros_gz_bridge and /clock synchronization">
          <rect x="14" y="34" width="96" height="84" rx="12" fill="#262626" />
          <text x="62" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#EAEBEC">Gazebo</text>
          <text x="62" y="88" textAnchor="middle" fontSize="10" fill="#A4C639">Physics + /clock</text>
          <rect x="122" y="42" width="96" height="68" rx="12" fill="#F2541B" />
          <text x="170" y="72" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#EAEBEC">ros_gz_bridge</text>
          <text x="170" y="92" textAnchor="middle" fontSize="10" fill="#EAEBEC">Translates msgs</text>
          <rect x="230" y="34" width="96" height="84" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="278" y="68" textAnchor="middle" fontSize="12" fontWeight="700">ROS 2</text>
          <text x="278" y="88" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#F2541B">use_sim_time</text>
          <text x="170" y="144" textAnchor="middle" fontSize="11" fill="#54575F">Bridge /clock so ROS 2 and Gazebo share one watch</text>
        </svg>
      );

    case 'sdf-sensors':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="SDF World + LiDAR + Camera + IMU sensors">
          <rect x="18" y="24" width="304" height="114" rx="14" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="170" y="48" textAnchor="middle" fontSize="12" fontWeight="700">SDF World (Rooms, Walls, Sun, Physics)</text>
          {[
            { name: 'gpu_lidar', topic: '/scan', x: 34 },
            { name: 'camera', topic: '/image_raw', x: 130 },
            { name: 'imu', topic: '/imu', x: 226 },
          ].map((s) => (
            <g key={s.name}>
              <rect x={s.x} y="66" width="80" height="54" rx="10" fill="#262626" />
              <text x={s.x + 40} y="89" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="monospace" fill="#F2541B">{s.name}</text>
              <text x={s.x + 40} y="108" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#A4C639">{s.topic}</text>
            </g>
          ))}
        </svg>
      );

    case 'ros2-control-loop':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="ros2_control Hardware Interface, Controller Manager, and Controllers">
          <rect x="14" y="34" width="96" height="82" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="62" y="68" textAnchor="middle" fontSize="11" fontWeight="700">Controllers</text>
          <text x="62" y="88" textAnchor="middle" fontSize="10" fill="#54575F">diff_drive</text>
          <line x1="112" y1="75" x2="124" y2="75" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="126" y="34" width="92" height="82" rx="12" fill="#F2541B" />
          <text x="172" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">Controller</text>
          <text x="172" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">Manager</text>
          <line x1="220" y1="75" x2="232" y2="75" stroke="#F2541B" strokeWidth="2.5" />
          <rect x="234" y="34" width="92" height="82" rx="12" fill="#262626" />
          <text x="280" y="68" textAnchor="middle" fontSize="11" fontWeight="700" fill="#EAEBEC">Hardware</text>
          <text x="280" y="88" textAnchor="middle" fontSize="10" fill="#A4C639">Sim or Real</text>
          <text x="170" y="142" textAnchor="middle" fontSize="11" fill="#54575F">command_interfaces (write) · state_interfaces (read)</text>
        </svg>
      );

    case 'diff-drive-stamped':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="diff_drive_controller Twist vs TwistStamped Humble setting">
          <rect x="16" y="24" width="144" height="114" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="88" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">ROS 2 Humble</text>
          <text x="88" y="76" textAnchor="middle" fontSize="11" fontFamily="monospace">use_stamped_vel:</text>
          <text x="88" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="monospace">false</text>
          <text x="88" y="120" textAnchor="middle" fontSize="10" fill="#54575F">Matches teleop Twist</text>

          <rect x="180" y="24" width="144" height="114" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="252" y="48" textAnchor="middle" fontSize="12" fontWeight="700">Outputs</text>
          <text x="252" y="76" textAnchor="middle" fontSize="11" fontFamily="monospace">/odom</text>
          <text x="252" y="98" textAnchor="middle" fontSize="11" fontFamily="monospace">/tf (odom-&gt;base)</text>
          <text x="252" y="120" textAnchor="middle" fontSize="10" fill="#6B8A14">Ready for Nav2!</text>
        </svg>
      );

    // ── PAPER 2 · MODULE 5 (MANIPULATORS & MOTION PLANNING) ───────────────────
    case 'fk-2link':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="2-link arm forward kinematics L1 L2 q1 q2">
          <line x1="40" y1="138" x2="310" y2="138" stroke="#9EA3A8" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="65" y1="138" x2="165" y2="75" stroke="#262626" strokeWidth="9" strokeLinecap="round" />
          <line x1="165" y1="75" x2="265" y2="60" stroke="#F2541B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="65" cy="138" r="8" fill="#EFF0F2" stroke="#262626" strokeWidth="2.5" />
          <circle cx="165" cy="75" r="7" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2.5" />
          <circle cx="265" cy="60" r="6" fill="#A4C639" stroke="#262626" strokeWidth="2" />
          <text x="108" y="95" fontSize="12" fontWeight="700" fontFamily="monospace">L1, q1</text>
          <text x="215" y="55" fontSize="12" fontWeight="700" fontFamily="monospace" fill="#F2541B">L2, q2</text>
          <text x="276" y="64" fontSize="11" fontWeight="700" fill="#6B8A14">(x, y)</text>
          <text x="170" y="156" textAnchor="middle" fontSize="11" fill="#54575F">Angles (q1, q2) go IN -&gt; Tip (x, y) comes OUT</text>
        </svg>
      );

    case 'dh-standard':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Standard Distal DH 4 parameters theta d a alpha">
          {[
            { sym: 'theta', desc: 'spin Z', x: 16, col: '#F2541B' },
            { sym: 'd', desc: 'slide Z', x: 96, col: '#262626' },
            { sym: 'a', desc: 'bar X', x: 176, col: '#262626' },
            { sym: 'alpha', desc: 'tilt X', x: 256, col: '#6B8A14' },
          ].map((p) => (
            <g key={p.sym}>
              <rect x={p.x} y="28" width="70" height="84" rx="12" fill="#EFF0F2" stroke={p.col} strokeWidth="2" />
              <text x={p.x + 35} y="62" textAnchor="middle" fontSize="14" fontWeight="700" fontFamily="monospace" fill={p.col}>{p.sym}</text>
              <text x={p.x + 35} y="88" textAnchor="middle" fontSize="11" fill="#54575F">{p.desc}</text>
            </g>
          ))}
          <text x="170" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#54575F">
            Standard (Distal) DH: RotZ(theta) * TransZ(d) * TransX(a) * RotX(alpha)
          </text>
        </svg>
      );

    case 'ik-branches':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Elbow up vs elbow down two IK solutions">
          <circle cx="70" cy="95" r="7" fill="#262626" />
          <path d="M 70 95 L 155 42 L 265 95" fill="none" stroke="#F2541B" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 70 95 L 155 142 L 265 95" fill="none" stroke="#262626" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="265" cy="95" r="8" fill="#A4C639" stroke="#262626" strokeWidth="2" />
          <text x="155" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">Elbow Up (-q2)</text>
          <text x="155" y="158" textAnchor="middle" fontSize="12" fontWeight="700">Elbow Down (+q2)</text>
          <text x="292" y="99" fontSize="11" fontWeight="700" fill="#6B8A14">Goal</text>
        </svg>
      );

    case 'jacobian-singularity':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Singularity at straight arm where det(J) equals zero">
          <line x1="45" y1="82" x2="155" y2="82" stroke="#262626" strokeWidth="9" strokeLinecap="round" />
          <line x1="155" y1="82" x2="265" y2="82" stroke="#F2541B" strokeWidth="7" strokeLinecap="round" />
          <circle cx="45" cy="82" r="8" fill="#EFF0F2" stroke="#262626" strokeWidth="2.5" />
          <circle cx="155" cy="82" r="7" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2.5" />
          <circle cx="265" cy="82" r="7" fill="#DC2626" />
          <text x="170" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#DC2626">Singularity (q2 = 0°)</text>
          <text x="170" y="128" textAnchor="middle" fontSize="11" fill="#54575F">det(J) = L1 * L2 * sin(0) = 0 · Use Damped Least Squares</text>
        </svg>
      );

    case 'euler-vs-newton':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Euler-Lagrange energy vs Newton-Euler force chain">
          <rect x="16" y="22" width="146" height="116" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="89" y="48" textAnchor="middle" fontSize="12" fontWeight="700">Euler–Lagrange</text>
          <text x="89" y="76" textAnchor="middle" fontSize="13" fontFamily="monospace" fill="#F2541B">L = T - V</text>
          <text x="89" y="102" textAnchor="middle" fontSize="10" fill="#54575F">Energy budget method</text>
          <text x="89" y="120" textAnchor="middle" fontSize="10" fill="#54575F">Great for 1–2 links</text>

          <rect x="178" y="22" width="146" height="116" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="251" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">Newton–Euler</text>
          <text x="251" y="76" textAnchor="middle" fontSize="12" fontFamily="monospace">F = m*a chain</text>
          <text x="251" y="102" textAnchor="middle" fontSize="10" fill="#54575F">Link-by-link push</text>
          <text x="251" y="120" textAnchor="middle" fontSize="10" fill="#6B8A14">Fast O(n) for 6-DOF</text>
        </svg>
      );

    case 'pid-thermostat':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="PID P I D closed-loop blocks">
          {[
            { k: 'P', t: 'Push now', x: 20, col: '#F2541B' },
            { k: 'I', t: 'Lift droop', x: 125, col: '#262626' },
            { k: 'D', t: 'Brake early', x: 230, col: '#6B8A14' },
          ].map((b) => (
            <g key={b.k}>
              <rect x={b.x} y="26" width="90" height="84" rx="12" fill="#EFF0F2" stroke={b.col} strokeWidth="2" />
              <text x={b.x + 45} y="62" textAnchor="middle" fontSize="22" fontWeight="800" fill={b.col}>{b.k}</text>
              <text x={b.x + 45} y="88" textAnchor="middle" fontSize="11" fill="#54575F">{b.t}</text>
            </g>
          ))}
          <text x="170" y="140" textAnchor="middle" fontSize="11" fill="#54575F">Measures error (target - actual) · Never learns or guesses</text>
        </svg>
      );

    case 'traj-scaling':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="Path vs smooth timed trajectory velocity curve">
          <rect x="20" y="24" width="138" height="114" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="1.75" />
          <text x="89" y="48" textAnchor="middle" fontSize="12" fontWeight="700">Path (Map)</text>
          <path d="M 42 112 L 89 72 L 136 88" fill="none" stroke="#9EA3A8" strokeWidth="3" strokeDasharray="4 3" />
          <text x="89" y="124" textAnchor="middle" fontSize="10" fill="#54575F">No clock, sharp bends</text>

          <rect x="182" y="24" width="138" height="114" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="251" y="48" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">Trajectory (Timed)</text>
          <path d="M 200 110 L 222 72 L 280 72 L 302 110" fill="none" stroke="#F2541B" strokeWidth="3.5" strokeLinecap="round" />
          <text x="251" y="124" textAnchor="middle" fontSize="10" fill="#54575F">Trapezoid / Quintic</text>
        </svg>
      );

    case 'rrt-vs-prm':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="RRT single tree vs PRM multi-query roadmap">
          <rect x="16" y="22" width="146" height="118" rx="12" fill="#EFF0F2" stroke="#F2541B" strokeWidth="2" />
          <text x="89" y="44" textAnchor="middle" fontSize="12" fontWeight="700" fill="#F2541B">RRT (1 Tree)</text>
          <path d="M 40 118 L 70 95 L 95 68 M 70 95 L 110 105 L 136 62" fill="none" stroke="#F2541B" strokeWidth="2.5" />
          <text x="89" y="130" textAnchor="middle" fontSize="10" fill="#54575F">Fast single query</text>

          <rect x="178" y="22" width="146" height="118" rx="12" fill="#EFF0F2" stroke="#262626" strokeWidth="2" />
          <text x="251" y="44" textAnchor="middle" fontSize="12" fontWeight="700">PRM (Subway Map)</text>
          <path d="M 200 112 L 235 72 L 285 65 L 300 108 L 235 72 M 200 112 L 265 110 L 285 65" fill="none" stroke="#262626" strokeWidth="2" />
          <text x="251" y="130" textAnchor="middle" fontSize="10" fill="#54575F">Reuse static map</text>
        </svg>
      );

    case 'moveit-pipeline':
      return (
        <svg viewBox="0 0 340 165" className="w-full h-44 text-[#262626]" role="img" aria-label="MoveIt 2 pipeline from Goal to IK to OMPL to ros2_control">
          {[
            { l: 'Goal Pose', x: 12, bg: '#EFF0F2', fg: '#262626' },
            { l: 'KDL / IK', x: 96, bg: '#262626', fg: '#EAEBEC' },
            { l: 'OMPL RRT', x: 180, bg: '#F2541B', fg: '#EAEBEC' },
            { l: 'ros2_ctrl', x: 264, bg: '#A4C639', fg: '#262626' },
          ].map((b) => (
            <g key={b.l}>
              <rect x={b.x} y="46" width="66" height="62" rx="10" fill={b.bg} stroke="#262626" strokeWidth="1.5" />
              <text x={b.x + 33} y="81" textAnchor="middle" fontSize="10.5" fontWeight="700" fill={b.fg}>{b.l}</text>
            </g>
          ))}
          <text x="170" y="138" textAnchor="middle" fontSize="11" fill="#54575F">Verify MoveIt 2 &amp; controller names on your Humble lab machine</text>
        </svg>
      );
  }
}
