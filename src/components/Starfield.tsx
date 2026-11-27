import { CSSProperties } from 'react';

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
}

interface GlowingParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  duration: number;
  delay: number;
  driftX: number;
  driftY: number;
}

const STAR_PALETTE = [
  'rgba(245, 239, 230, 0.95)', // warm ivory
  'rgba(245, 239, 230, 0.85)',
  'rgba(200, 192, 220, 0.9)',  // muted lavender
  'rgba(232, 210, 160, 0.9)',  // subtle gold
];

const PARTICLE_PALETTE = [
  'rgba(232, 210, 160, 0.28)', // warm champagne dust
  'rgba(184, 174, 216, 0.24)', // muted lavender glow
];

// Deterministic pseudo-random helper so stars never jump across renders
function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const STARS: Star[] = Array.from({ length: 52 }, (_, index) => {
  const s1 = seededValue(index + 1);
  const s2 = seededValue(index + 101);
  const s3 = seededValue(index + 201);
  const s4 = seededValue(index + 301);
  const s5 = seededValue(index + 401);

  return {
    id: index,
    x: Number((s1 * 96 + 2).toFixed(2)),
    y: Number((s2 * 94 + 3).toFixed(2)),
    size: Number((1.25 + s3 * 1.65).toFixed(2)),
    color: STAR_PALETTE[index % STAR_PALETTE.length],
    minOpacity: Number((0.15 + s4 * 0.2).toFixed(2)),
    maxOpacity: Number((0.6 + s5 * 0.35).toFixed(2)),
    duration: Number((4.8 + s3 * 4.7).toFixed(2)),
    delay: Number((s4 * 5).toFixed(2)),
  };
});

const PARTICLES: GlowingParticle[] = Array.from({ length: 12 }, (_, index) => {
  const s1 = seededValue(index + 601);
  const s2 = seededValue(index + 701);
  const s3 = seededValue(index + 801);
  const s4 = seededValue(index + 901);

  return {
    id: index,
    x: Number((s1 * 88 + 6).toFixed(2)),
    y: Number((s2 * 84 + 8).toFixed(2)),
    size: Number((4 + s3 * 5).toFixed(2)),
    color: PARTICLE_PALETTE[index % PARTICLE_PALETTE.length],
    duration: Number((14 + s3 * 10).toFixed(2)),
    delay: Number((s4 * 6).toFixed(2)),
    driftX: Number(((s4 - 0.5) * 32).toFixed(1)),
    driftY: Number((-18 - s3 * 24).toFixed(1)),
  };
});

interface StarfieldProps {
  paused: boolean;
}

export default function Starfield({ paused }: StarfieldProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 overflow-hidden ${
        paused ? 'stars-paused' : ''
      }`}
    >
      {/* Deep midnight navy atmospheric base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 90% 70% at 50% 20%, rgba(20, 29, 64, 0.85) 0%, rgba(10, 16, 38, 0.95) 55%, #070b18 100%)',
        }}
      />

      {/* Muted lavender atmospheric glow */}
      <div
        className="nebula-orb nebula-drift-slow -top-24 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 sm:h-[44rem] sm:w-[44rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(151, 139, 189, 0.14) 0%, rgba(151, 139, 189, 0.04) 45%, transparent 72%)',
        }}
      />

      {/* Subtle warm champagne-gold horizon whisper */}
      <div
        className="nebula-orb nebula-drift-alt -bottom-32 left-1/2 h-[28rem] w-[36rem] -translate-x-1/2 sm:h-[36rem] sm:w-[50rem]"
        style={{
          background:
            'radial-gradient(circle, rgba(216, 184, 120, 0.08) 0%, rgba(151, 139, 189, 0.05) 45%, transparent 72%)',
        }}
      />

      {/* Twinkling starfield */}
      {STARS.map((star) => {
        const style = {
          left: `${star.x}%`,
          top: `${star.y}%`,
          width: `${star.size}px`,
          height: `${star.size}px`,
          backgroundColor: star.color,
          boxShadow:
            star.size > 2.2 ? `0 0 8px ${star.color}` : undefined,
          opacity: star.maxOpacity * 0.85,
          '--twinkle-duration': `${star.duration}s`,
          '--twinkle-delay': `${star.delay}s`,
          '--star-min-opacity': star.minOpacity,
          '--star-max-opacity': star.maxOpacity,
        } as CSSProperties;

        return <span key={star.id} className="star-dot star-twinkle" style={style} />;
      })}

      {/* Gentle glowing ambient particles */}
      {PARTICLES.map((particle) => {
        const style = {
          left: `${particle.x}%`,
          top: `${particle.y}%`,
          width: `${particle.size}px`,
          height: `${particle.size}px`,
          background: `radial-gradient(circle, ${particle.color} 0%, transparent 72%)`,
          opacity: 0.45,
          '--particle-duration': `${particle.duration}s`,
          '--particle-delay': `${particle.delay}s`,
          '--particle-drift-x': `${particle.driftX}px`,
          '--particle-drift-y': `${particle.driftY}px`,
        } as CSSProperties;

        return (
          <span
            key={particle.id}
            className="ambient-particle particle-float"
            style={style}
          />
        );
      })}
    </div>
  );
}
