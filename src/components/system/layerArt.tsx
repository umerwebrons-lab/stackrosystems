/* Drawings for the five planes of LayerStack, each in a 500 × 320 space. */
const T = ({ x, y, children, fill = "var(--fg)" }: { x: number; y: number; children: string; fill?: string }) =>
  <text x={x} y={y} fontSize="16" fontWeight={600} fill={fill}>{children}</text>;
const Box = ({ x, y, w, h, fill }: { x: number; y: number; w: number; h: number; fill?: string }) =>
  <rect x={x} y={y} width={w} height={h} rx="7" fill={fill ?? "var(--subtle)"} stroke={fill ? "none" : "var(--line-strong)"} />;
const Bar = ({ x, y, w, fill = "var(--line-strong)" }: { x: number; y: number; w: number; fill?: string }) => <rect x={x} y={y} width={w} height="10" rx="5" fill={fill} />;

export const layerArt = [
  <g key="interfaces">
    <T x={28} y={42}>Today</T>
    {[["Orders", "128"], ["To approve", "3"], ["Overdue", "0"]].map(([a, b], i) => (
      <g key={a}><Box x={28 + i * 152} y={60} w={140} h={74} /><T x={42 + i * 152} y={86} fill="var(--muted)">{a}</T><text x={42 + i * 152} y={119} fontSize="25" fontWeight="600" fill="var(--fg)">{b}</text></g>
    ))}
    <Box x={28} y={148} w={292} h={144} />
    {[42, 60, 50, 78, 66, 92, 84].map((h, i) => <rect key={i} x={48 + i * 37} y={274 - h} width="22" height={h} rx="3" fill="var(--c1)" />)}
    <Box x={332} y={148} w={140} h={144} />
    {[78, 104, 78, 104].map((w, i) => <Bar key={i} x={348} y={170 + i * 28} w={w} />)}
  </g>,
  <g key="automation">
    <path d="M130 160H190M300 160C330 160 330 84 360 84M300 160C330 160 330 236 360 236" fill="none" stroke="var(--c2)" strokeWidth="3" />
    <Box x={28} y={128} w={104} h={64} /><T x={50} y={165}>Trigger</T>
    <Box x={190} y={128} w={110} h={64} /><T x={221} y={165}>Check</T>
    <Box x={360} y={52} w={112} h={64} fill="var(--c2)" /><T x={402} y={89} fill="#fff">Act</T>
    <Box x={360} y={204} w={112} h={64} /><T x={401} y={241}>Ask</T>
  </g>,
  <g key="intelligence">
    <Box x={28} y={40} w={190} h={240} />
    {[90, 140, 120, 146, 80, 130, 104].map((w, i) => <Bar key={i} x={48} y={66 + i * 28} w={w} fill={[1, 3, 6].includes(i) ? "var(--c3)" : undefined} />)}
    {([["Supplier", 99, 84], ["Amount", 155, 160], ["Due date", 239, 236]] as const).map(([t, from, to]) => (
      <g key={t}><path d={`M202 ${from}C245 ${from} 240 ${to} 286 ${to}`} fill="none" stroke="var(--c3)" strokeWidth="2.500" /><Box x={286} y={to - 27} w={186} h={54} /><T x={304} y={to + 6}>{t}</T></g>
    ))}
  </g>,
  <g key="data">
    <Box x={28} y={40} w={444} h={240} /><Box x={28} y={40} w={444} h={44} fill="var(--c4)" />
    {["Customer", "Order", "Status"].map((t, i) => <T key={t} x={48 + i * 152} y={68} fill="#fff">{t}</T>)}
    {[0, 1, 2, 3].map((r) => (
      <g key={r}>{[0, 1, 2].map((c) => <Bar key={c} x={48 + c * 152} y={104 + r * 49} w={[96, 64, 80][(c + r) % 3]} />)}{r > 0 && <path d={`M28 ${84 + r * 49}H472`} stroke="var(--line-strong)" />}</g>
    ))}
  </g>,
  <g key="connections">
    {["Email", "Accounting", "Payments", "Calendar", "Online shop", "Files"].map((t, i) => {
      const x = 28 + (i % 3) * 152, y = 48 + Math.floor(i / 3) * 120;
      return <g key={t}><Box x={x} y={y} w={140} h={104} /><circle cx={x + 27} cy={y + 32} r="10" fill="var(--c5)" /><T x={x + 17} y={y + 80}>{t}</T></g>;
    })}
  </g>,
];
