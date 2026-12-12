import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BlueprintEdge, BlueprintNode } from '../types/portfolio';

interface BlueprintDiagramProps {
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
  mode?: 'compact' | 'interactive';
}

const LAYER_STYLES: Record<
  BlueprintNode['layer'],
  { bg: string; border: string; badge: string; text: string }
> = {
  input: {
    bg: 'bg-white/95',
    border: 'border-[#e6ccd3]',
    badge: 'bg-[#f8e9ee] text-[#963c53]',
    text: 'Client / Input',
  },
  gateway: {
    bg: 'bg-[#fdf7f9]',
    border: 'border-[#dfb8c3]',
    badge: 'bg-[#f5e1e7] text-[#8c3149]',
    text: 'Gateway / Auth',
  },
  engine: {
    bg: 'bg-[#f6f3fc]',
    border: 'border-[#cfc2eb]',
    badge: 'bg-[#e7dff7] text-[#5e4899]',
    text: 'Core Engine',
  },
  router: {
    bg: 'bg-[#faf4f7]',
    border: 'border-[#dec4d4]',
    badge: 'bg-[#f2e4ee] text-[#7c3d63]',
    text: 'Router / Pipeline',
  },
  storage: {
    bg: 'bg-[#f8f6fb]',
    border: 'border-[#d6cbe6]',
    badge: 'bg-[#ebe5f5] text-[#5c4e82]',
    text: 'Persistence',
  },
  output: {
    bg: 'bg-white/95',
    border: 'border-[#d7c6d3]',
    badge: 'bg-[#f2e8ee] text-[#5e3851]',
    text: 'Output / Delivery',
  },
};

export const BlueprintDiagram: React.FC<BlueprintDiagramProps> = ({
  nodes,
  edges,
  mode = 'compact',
}) => {
  const [activeNodeId, setActiveNodeId] = useState<string | null>(
    mode === 'interactive' && nodes.length > 0 ? nodes[0].id : null
  );

  if (mode === 'compact') {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-[#b8536b]/15 bg-[#fbf6f8]/90 p-3.5">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#963c53]">
            System Architecture Flow
          </span>
          <span className="font-mono text-[10px] text-[#7c67b2]">
            {nodes.length} nodes · {edges.length} links
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {nodes.map((node, index) => {
            const style = LAYER_STYLES[node.layer];
            const isLastOdd = index === nodes.length - 1 && nodes.length % 2 === 1;
            return (
              <div
                key={node.id}
                className={`rounded-xl border ${style.border} ${style.bg} px-2.5 py-2 shadow-xs ${
                  isLastOdd ? 'col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-mono text-[9px] font-bold text-[#963c53]">
                    0{index + 1}
                  </span>
                  <span className="truncate font-mono text-[9px] text-[#7c67b2]">
                    {node.tech || style.text}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] font-semibold text-[#1b1620]">
                  {node.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const activeNode = nodes.find((n) => n.id === activeNodeId) ?? nodes[0];
  const connectedEdges = edges.filter(
    (e) => e.from === activeNode?.id || e.to === activeNode?.id
  );

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-2xl border border-[#b8536b]/18 bg-[#fbf6f8] p-4 sm:p-5 bg-studio-grid">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#963c53]">
            Interactive Architecture Blueprint — Click any block to trace links
          </span>
          <span className="rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[10px] text-[#584e5e] border border-[#b8536b]/15">
            {nodes.length} Modules · {edges.length} Verified Data Flows
          </span>
        </div>

        {/* Interactive Pipeline Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {nodes.map((node, idx) => {
            const style = LAYER_STYLES[node.layer];
            const isSelected = activeNode?.id === node.id;
            const isLinked = connectedEdges.some(
              (e) => e.from === node.id || e.to === node.id
            );

            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => setActiveNodeId(node.id)}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                className={`group relative flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all cursor-pointer ${
                  style.bg
                } ${
                  isSelected
                    ? 'border-[#b8536b] ring-2 ring-[#b8536b]/25 shadow-md'
                    : isLinked
                    ? 'border-[#7c67b2]/60 shadow-sm'
                    : `${style.border} opacity-90 hover:opacity-100`
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${style.badge}`}
                  >
                    0{idx + 1} · {style.text}
                  </span>
                  {node.tech && (
                    <span className="font-mono text-[10px] text-[#584e5e]">
                      {node.tech}
                    </span>
                  )}
                </div>
                <p className="text-sm font-bold text-[#1b1620]">{node.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-[#584e5e]">
                  {node.sublabel}
                </p>
              </motion.button>
            );
          })}
        </div>

        {/* Directional Edge Flow Trace */}
        <div className="mt-4 rounded-xl border border-[#b8536b]/14 bg-white/85 p-3">
          <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6c57a6]">
            Data &amp; Control Flow Paths
          </p>
          <div className="flex flex-wrap gap-2">
            {edges.map((edge, idx) => {
              const fromNode = nodes.find((n) => n.id === edge.from);
              const toNode = nodes.find((n) => n.id === edge.to);
              const highlighted =
                activeNode &&
                (edge.from === activeNode.id || edge.to === activeNode.id);
              return (
                <div
                  key={`${edge.from}-${edge.to}-${idx}`}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1 text-xs transition-colors ${
                    highlighted
                      ? 'border-[#b8536b]/45 bg-[#fdf2f5] text-[#1b1620] font-semibold'
                      : 'border-[#e6d8dd] bg-[#fcf9fa] text-[#584e5e]'
                  }`}
                >
                  <span>{fromNode?.label.split(' ')[0]}</span>
                  <ArrowRight className="h-3 w-3 text-[#b8536b]" />
                  {edge.label && (
                    <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#6c57a6] border border-[#7c67b2]/20">
                      {edge.label}
                    </span>
                  )}
                  <ArrowRight className="h-3 w-3 text-[#b8536b]" />
                  <span>{toNode?.label.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
