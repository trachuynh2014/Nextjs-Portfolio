interface NodeMeshProps {
  className?: string;
}

type NodeId =
  | "hub"
  | "a"
  | "b"
  | "c"
  | "d"
  | "e"
  | "f"
  | "g"
  | "s1"
  | "s2";

const NODES: Record<NodeId, { x: number; y: number }> = {
  hub: { x: 100, y: 100 },
  a: { x: 36, y: 58 },
  b: { x: 88, y: 26 },
  c: { x: 158, y: 44 },
  d: { x: 174, y: 112 },
  e: { x: 138, y: 168 },
  f: { x: 64, y: 178 },
  g: { x: 24, y: 128 },
  // square nodes — read as servers/services among the circular peers
  s1: { x: 56, y: 96 },
  s2: { x: 140, y: 80 },
};

const EDGES: [NodeId, NodeId][] = [
  ["a", "b"],
  ["b", "c"],
  ["c", "d"],
  ["d", "e"],
  ["e", "f"],
  ["f", "g"],
  ["g", "a"],
  ["hub", "s1"],
  ["hub", "s2"],
  ["hub", "b"],
  ["hub", "e"],
  ["s1", "a"],
  ["s1", "g"],
  ["s2", "c"],
  ["s2", "d"],
];

// Dashed edges = standby/failover links, a detail straight from real
// network topology diagrams.
const DASHED_EDGES: [NodeId, NodeId][] = [
  ["hub", "d"],
  ["s1", "f"],
];

const midpoint = (a: NodeId, b: NodeId) => ({
  x: (NODES[a].x + NODES[b].x) / 2,
  y: (NODES[a].y + NODES[b].y) / 2,
});

// In-flight packets sitting on two of the hub's links.
const PACKETS = [midpoint("hub", "s2"), midpoint("hub", "e")];

/**
 * A network-topology graph: a hub node, peer nodes on a ring, two square
 * "server" nodes, solid links plus dashed failover links, and packet dots
 * in flight. Replaces the earlier sacred-geometry motif with the same
 * thin-line gold language, but drawn from the backend engineer's actual
 * world — infrastructure diagrams, not mysticism.
 */
const NodeMesh: React.FC<NodeMeshProps> = ({ className }) => {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="0.75" opacity="0.8">
        {EDGES.map(([from, to]) => (
          <line
            key={`${from}-${to}`}
            x1={NODES[from].x}
            y1={NODES[from].y}
            x2={NODES[to].x}
            y2={NODES[to].y}
          />
        ))}
        {DASHED_EDGES.map(([from, to]) => (
          <line
            key={`${from}-${to}-dashed`}
            x1={NODES[from].x}
            y1={NODES[from].y}
            x2={NODES[to].x}
            y2={NODES[to].y}
            strokeDasharray="3 4"
          />
        ))}
      </g>

      <g fill="currentColor">
        {/* hub: filled core + stroked ring */}
        <circle cx={NODES.hub.x} cy={NODES.hub.y} r="3.5" />
        <circle
          cx={NODES.hub.x}
          cy={NODES.hub.y}
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.75"
        />

        {(["a", "b", "c", "d", "e", "f", "g"] as NodeId[]).map((id) => (
          <circle key={id} cx={NODES[id].x} cy={NODES[id].y} r="2.5" />
        ))}

        {(["s1", "s2"] as NodeId[]).map((id) => (
          <rect
            key={id}
            x={NODES[id].x - 3.5}
            y={NODES[id].y - 3.5}
            width="7"
            height="7"
          />
        ))}

        {PACKETS.map((p, i) => (
          <circle key={`packet-${i}`} cx={p.x} cy={p.y} r="1.3" />
        ))}
      </g>
    </svg>
  );
};

export default NodeMesh;
