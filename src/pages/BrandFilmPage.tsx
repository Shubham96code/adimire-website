import React, { useRef, useState } from 'react';
import { Link } from '@/lib/navigation';
import { usePageMeta } from '@/lib/seo';
import AdimireLogo from '@/components/ui/AdimireLogo';
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Download,
  ArrowLeft,
  Sparkles,
  Clock,
} from 'lucide-react';

const scenes = [
  { time: '0:00–0:06', title: "Scene 1: India's Digital Awakening", desc: 'Orbit view of India, streaming gold particles, city-light networks bloom.' },
  { time: '0:06–0:12', title: 'Scene 2: Brand Introduction', desc: 'Gold mandala ring expansion, shockwave lock, Adimire logo reveal.' },
  { time: '0:12–0:20', title: 'Scene 3: Company Introduction', desc: 'Floating glass panels unfold into the real Adimire website hero.' },
  { time: '0:20–0:38', title: 'Scene 4: Our 8 Services', desc: '8 rhythmic one-bar cuts at 107 BPM with glass lower-thirds.' },
  { time: '0:38–0:47', title: 'Scene 5: Indian Industry Transformation', desc: '6 real-world sectors (Agri, Health, Prop, Retail, Edu, ERP) with product UI.' },
  { time: '0:47–1:00', title: 'Scene 6: Cinematic Finale', desc: 'Montage, tanpura breath, bass impact, tricolour sweep, closing live URL.' },
];

export default function BrandFilmPage() {
  usePageMeta(
    'ADIMIRE Brand Film — 60s Master Cut | Adimire Ent',
    'Watch the official 60-second Adimire Ent brand film showcasing our 8 services and enterprise platforms.'
  );

  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const seekTo = (seconds: number) => {
    if (!videoRef.current) return;
    videoRef.current.currentTime = seconds;
    if (!isPlaying) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="min-h-screen text-white selection:bg-cyan-400 selection:text-[#040814] pt-8 pb-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-6xl mx-auto relative z-10 space-y-10">
        {/* Top Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/15 pb-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 border border-white/20 text-xs text-slate-200 hover:text-white transition-all font-mono"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Public Site</span>
            </Link>
            <AdimireLogo size="md" theme="dark" />
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/adimire-brand-film.mp4"
              download="Adimire-Brand-Film-60s.mp4"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] font-semibold text-xs transition-all shadow-md active:scale-95"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download MP4 (4.3 MB)</span>
            </a>
          </div>
        </div>

        {/* Film Title & Meta */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-200 text-xs font-mono font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
            <span>Official 60-Second Brand Film • Master 16:9 Cut</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-light tracking-tight text-white leading-tight">
            ADIMIRE — Made in India,{' '}
            <em className="font-serif italic font-normal text-cyan-300">Built</em>{' '}
            for the Future
          </h1>
          <p className="text-sm sm:text-base text-slate-300 font-normal max-w-2xl mx-auto leading-relaxed">
            A 60-second cinematic introduction featuring our 8 enterprise services, 7 software suites, and India&apos;s digital transformation.
          </p>
        </div>

        {/* Cinema Video Container */}
        <div className="relative peach-glass-card rounded-3xl overflow-hidden group">
          <div className="relative aspect-video w-full bg-black/80 flex items-center justify-center">
            <video
              ref={videoRef}
              src="/adimire-brand-film.mp4"
              className="w-full h-full object-contain"
              onTimeUpdate={() => {
                if (videoRef.current) setCurrentTime(videoRef.current.currentTime);
              }}
              onEnded={() => setIsPlaying(false)}
              playsInline
            />

            {!isPlaying && (
              <button
                type="button"
                onClick={togglePlay}
                className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white hover:bg-cyan-100 text-[#0A1628] flex items-center justify-center shadow-[0_0_40px_rgba(56,189,248,0.45)] transition-all hover:scale-110 cursor-pointer z-20"
                aria-label="Play Video"
              >
                <Play className="w-8 h-8 fill-[#0A1628] ml-1" />
              </button>
            )}
          </div>

          {/* Player Bottom Control Dock */}
          <div className="p-4 sm:p-5 bg-[#040B18]/85 backdrop-blur-md border-t border-white/15 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label={isPlaying ? 'Pause' : 'Play'}
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
              </button>

              <button
                type="button"
                onClick={toggleMute}
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
                aria-label={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-300" /> : <Volume2 className="w-4 h-4" />}
              </button>

              <div className="text-xs font-mono text-slate-300 flex items-center gap-1.5 pl-2">
                <Clock className="w-3.5 h-3.5 text-cyan-300" />
                <span className="text-white font-semibold">
                  {Math.floor(currentTime)}s
                </span>
                <span>/ 60.0s</span>
              </div>
            </div>

            <div className="flex-1 mx-4 hidden sm:block">
              <div
                className="w-full h-2 rounded-full bg-white/15 overflow-hidden cursor-pointer"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = (e.clientX - rect.left) / rect.width;
                  seekTo(pct * 60.0);
                }}
              >
                <div
                  className="h-full bg-gradient-to-r from-cyan-400 to-blue-400 transition-all"
                  style={{ width: `${(currentTime / 60.0) * 100}%` }}
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-300 hidden sm:inline">107 BPM • 24 FPS • 1080p</span>
            </div>
          </div>
        </div>

        {/* Storyboard & Screenplay Breakdown */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-white/15 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Screenplay &amp; Storyboard Breakdown</h2>
              <p className="text-xs text-slate-300 mt-1 font-mono">
                Click any scene below to jump directly to its timecode in the film.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenes.map((sc, idx) => (
              <button
                key={sc.time}
                type="button"
                onClick={() => {
                  const startSec = [0, 6, 12, 20, 38, 47][idx];
                  seekTo(startSec);
                }}
                className="peach-glass-card rounded-2xl p-5 text-left transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-cyan-400/15 text-cyan-200 border border-cyan-400/30">
                    {sc.time}
                  </span>
                  <Play className="w-3.5 h-3.5 text-slate-400 group-hover:text-cyan-300 transition-colors" />
                </div>
                <h3 className="font-semibold text-sm text-white group-hover:text-cyan-300 transition-colors mb-1.5">
                  {sc.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {sc.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
