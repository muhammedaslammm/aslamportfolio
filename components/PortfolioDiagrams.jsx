function DiagramGrid({ id }) {
  return (
    <>
      <defs>
        <pattern id={id} width="16" height="16" patternUnits="userSpaceOnUse">
          <path
            d="M16 0H0V16"
            fill="none"
            stroke="#ffffff"
            strokeOpacity=".065"
            strokeWidth=".6"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </>
  );
}

export function FullStackDiagram() {
  const nodes = [
    { x: 105, y: 7, w: 110, label: "Client" },
    { x: 105, y: 51, w: 110, label: "User Interface" },
    { x: 105, y: 95, w: 110, label: "API & Logic" },
    { x: 12, y: 153, w: 110, label: "Database" },
    { x: 198, y: 153, w: 110, label: "Services" },
  ];
  return (
    <svg
      role="img"
      aria-label="Client connects to user interface, then API and logic, which connects to database and services."
      viewBox="0 0 320 192"
      className="block w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <DiagramGrid id="full-stack-grid" />
      <path
        d="M160 39V51 M160 83V95 M160 127V141H67V153 M160 141H253V153"
        fill="none"
        stroke="#737373"
        strokeWidth="1.2"
      />
      {nodes.map(({ x, y, w, label }) => (
        <g key={label}>
          <rect
            x={x}
            y={y}
            width={w}
            height="32"
            rx="2"
            fill="#151515"
            stroke="#555555"
            strokeWidth="1.2"
          />
          <text
            x={x + w / 2}
            y={y + 16}
            dominantBaseline="central"
            textAnchor="middle"
            fill="#dedede"
            fontSize="10.5"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function MinimalCycleDiagram() {
  const nodes = [
    { x: 140, y: 41, label: "Understand" },
    { x: 221, y: 122, label: "Design" },
    { x: 140, y: 203, label: "Build" },
    { x: 59, y: 122, label: "Improve" },
  ];
  return (
    <svg
      role="img"
      aria-label="Continuous improvement cycle: understand, design, build, improve, then repeat."
      viewBox="0 0 280 245"
      className="block w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <DiagramGrid id="development-cycle-grid" />
      <circle
        cx="140"
        cy="122"
        r="81"
        fill="none"
        stroke="#555555"
        strokeWidth="1"
        strokeDasharray="4 5"
      />
      <g
        fill="none"
        stroke="#888888"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M193 58L199 68L188 67" />
        <path d="M203 174L193 181L194 170" />
        <path d="M86 187L79 177L90 178" />
        <path d="M77 70L87 63L86 74" />
      </g>
      <circle cx="140" cy="122" r="43" stroke="#333333" fill="#111111" />
      <text x="140" y="119" fill="#dddddd" fontSize="10" textAnchor="middle">
        Continuous
      </text>
      <text x="140" y="134" fill="#dddddd" fontSize="10" textAnchor="middle">
        improvement
      </text>
      {nodes.map(({ x, y, label }) => (
        <g key={label}>
          <rect
            x={x - 39}
            y={y - 14}
            width="78"
            height="28"
            rx="2"
            fill="#151515"
            stroke="#555555"
          />
          <text
            x={x}
            y={y + 4}
            fill="#dddddd"
            fontSize="10"
            textAnchor="middle"
          >
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}
