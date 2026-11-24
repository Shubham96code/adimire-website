'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import ThreeCanvasShell from './ThreeCanvasShell';
import { Network } from 'lucide-react';

const NetworkMesh3DInner = dynamic(() => import('./NetworkMesh3DInner'), {
  ssr: false,
  loading: () => <NetworkStaticFallback />,
});

function NetworkStaticFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 rounded-2xl bg-blue-500/15 border border-blue-400/30 flex items-center justify-center text-sky-400 mb-3">
        <Network className="w-9 h-9" />
      </div>
      <div className="text-xs font-mono text-slate-300">
        Connected API, AI &amp; Database Nodes
      </div>
    </div>
  );
}

export default function NetworkMesh3D({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative rounded-3xl bg-[#0A1628] border border-slate-800/80 overflow-hidden shadow-lg ${className}`}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(14,165,233,0.16) 0%, transparent 70%)',
        }}
      />
      <ThreeCanvasShell className="w-full h-full" minWidth={0} fallback={<NetworkStaticFallback />}>
        <NetworkMesh3DInner />
      </ThreeCanvasShell>
    </div>
  );
}
