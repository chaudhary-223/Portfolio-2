import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, RotateCw, Sparkles } from 'lucide-react';

const ROPE_NODES = 6;
const SEGMENT_LENGTH = 40; // ~200px resting strap length from top edge
const GRAVITY = 0.42;
const DAMPING = 0.955;
const CONSTRAINT_ITERS = 14;
const FIXED_DT = 1000 / 60; // Normalize physics to 60Hz regardless of monitor refresh rate

// Deterministic decorative QR matrix (11x11) for crisp SVG rendering
const QR_MATRIX = [
  [1, 1, 1, 0, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 0, 1, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0],
  [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1],
  [0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0],
  [1, 1, 0, 0, 1, 1, 0, 0, 1, 1, 0],
  [0, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1],
  [1, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 0, 0, 1, 0],
  [1, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
];

const BARCODE_WIDTHS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2, 1, 1, 2];

const LanyardCard = () => {
  const containerRef = useRef(null);
  const cardAnchorRef = useRef(null);
  const cardTiltRef = useRef(null);
  const glareFrontRef = useRef(null);
  const glareBackRef = useRef(null);
  const strapShadowRef = useRef(null);
  const strapBodyRef = useRef(null);
  const strapStitchRef = useRef(null);
  const claspGroupRef = useRef(null);

  const [isFlipped, setIsFlipped] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  // Mutable physics state kept in refs to run at 60/120fps without React re-renders
  const physicsRef = useRef({
    anchorX: 200,
    anchorY: 0,
    nodes: Array.from({ length: ROPE_NODES }, (_, i) => ({
      x: 200,
      y: i * SEGMENT_LENGTH,
      oldX: 200,
      oldY: i * SEGMENT_LENGTH,
    })),
    cardAngleZ: 0,
    cardVelZ: 0,
    smoothedRopeAngle: 0,
    smoothedVx: 0,
    tiltX: 0,
    tiltY: 0,
    hoverOffset: { x: 0, y: 0, active: false },
    drag: {
      active: false,
      pointerId: null,
      targetX: 200,
      targetY: (ROPE_NODES - 1) * SEGMENT_LENGTH,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      vx: 0,
      vy: 0,
      moved: false,
    },
    prevClipX: 200,
    time: 0,
  });

  useEffect(() => {
    const pInit = physicsRef.current;

    const getAnchorX = () => {
      if (!containerRef.current) return 200;
      return containerRef.current.getBoundingClientRect().width / 2;
    };

    // Reset nodes cleanly along a valid arc (prevents StrictMode double-impulse & frame-1 snapping)
    const initialAnchorX = getAnchorX();
    const initialSwingRad = 0.07; // Subtle ~4deg initial settle instead of violent shake
    pInit.anchorX = initialAnchorX;
    pInit.nodes = Array.from({ length: ROPE_NODES }, (_, i) => {
      const dist = i * SEGMENT_LENGTH;
      const x = initialAnchorX + Math.sin(initialSwingRad) * dist;
      const y = Math.cos(initialSwingRad) * dist;
      return { x, y, oldX: x, oldY: y };
    });
    pInit.prevClipX = pInit.nodes[ROPE_NODES - 1].x;
    pInit.cardAngleZ = -2.5;
    pInit.cardVelZ = 0;
    pInit.smoothedRopeAngle = -4;
    pInit.smoothedVx = 0;
    pInit.tiltX = 0;
    pInit.tiltY = 0;
    pInit.time = 0;

    const updateBounds = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const p = physicsRef.current;
      const prevAnchorX = p.anchorX;
      p.anchorX = rect.width / 2;
      const deltaX = p.anchorX - prevAnchorX;

      if (Math.abs(deltaX) > 0.5) {
        p.nodes.forEach((n) => {
          n.x += deltaX;
          n.oldX += deltaX;
        });
        p.prevClipX += deltaX;
      }
    };

    window.addEventListener('resize', updateBounds);

    const simulateStep = () => {
      const p = physicsRef.current;
      p.time += 1 / 60;

      // 1. Verlet integration for rope nodes
      for (let i = 1; i < ROPE_NODES; i++) {
        const node = p.nodes[i];
        const vx = (node.x - node.oldX) * DAMPING;
        const vy = (node.y - node.oldY) * DAMPING;
        node.oldX = node.x;
        node.oldY = node.y;

        // Ultra-gentle air sway without micro-jitter
        const breeze = Math.sin(p.time * 0.85 + i * 0.25) * 0.005;
        node.x += vx + breeze;
        node.y += vy + GRAVITY;
      }

      // 2. Apply user drag target on the bottom clip node with weighty pull
      const lastIdx = ROPE_NODES - 1;
      if (p.drag.active) {
        const clip = p.nodes[lastIdx];
        clip.x += (p.drag.targetX - clip.x) * 0.24;
        clip.y += (p.drag.targetY - clip.y) * 0.24;
      }

      // 3. Distance constraints
      for (let iter = 0; iter < CONSTRAINT_ITERS; iter++) {
        p.nodes[0].x = p.anchorX;
        p.nodes[0].y = p.anchorY;

        for (let i = 0; i < ROPE_NODES - 1; i++) {
          const a = p.nodes[i];
          const b = p.nodes[i + 1];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.0001;
          const maxLen = p.drag.active ? SEGMENT_LENGTH * 1.12 : SEGMENT_LENGTH;
          const diff = (dist - maxLen) / dist;

          if (i === 0) {
            b.x -= dx * diff;
            b.y -= dy * diff;
          } else {
            const wA = p.drag.active && i + 1 === lastIdx ? 0.72 : 0.5;
            const wB = 1 - wA;
            a.x += dx * diff * wA;
            a.y += dy * diff * wA;
            b.x -= dx * diff * wB;
            b.y -= dy * diff * wB;
          }
        }
      }

      // Keep card inside reasonable vertical bounds
      const clipNode = p.nodes[lastIdx];
      const upperNode = p.nodes[Math.max(0, lastIdx - 2)];
      if (clipNode.y < 60) clipNode.y = 60;

      // 4. Low-pass filtered velocity & angle so solver micro-steps never cause vibration
      const rawClipVx = clipNode.x - p.prevClipX;
      p.prevClipX = clipNode.x;
      p.smoothedVx += (rawClipVx - p.smoothedVx) * 0.16;

      const rawRopeAngleRad = Math.atan2(clipNode.x - upperNode.x, clipNode.y - upperNode.y);
      const rawRopeAngleDeg = (rawRopeAngleRad * 180) / Math.PI;
      p.smoothedRopeAngle += (rawRopeAngleDeg - p.smoothedRopeAngle) * 0.22;

      // Calm pendulum restoring torque with heavy damping
      const targetAngle = -p.smoothedRopeAngle * 0.65;
      const angularForce = (targetAngle - p.cardAngleZ) * 0.05 - p.smoothedVx * 0.04;
      p.cardVelZ = (p.cardVelZ + angularForce) * 0.85;
      p.cardAngleZ = Math.max(-24, Math.min(24, p.cardAngleZ + p.cardVelZ));

      // Gentle 3D X/Y banking from smoothed velocity + subtle hover tilt
      const targetTiltY =
        Math.max(-12, Math.min(12, p.smoothedVx * 0.65)) +
        (p.hoverOffset.active ? p.hoverOffset.x * 6.5 : 0);
      const targetTiltX =
        Math.max(-8, Math.min(8, -(clipNode.y - (ROPE_NODES - 1) * SEGMENT_LENGTH) * 0.06)) +
        (p.hoverOffset.active ? -p.hoverOffset.y * 5.5 : 0);

      p.tiltY += (targetTiltY - p.tiltY) * 0.09;
      p.tiltX += (targetTiltX - p.tiltX) * 0.09;
    };

    const renderFrame = () => {
      const p = physicsRef.current;
      const lastIdx = ROPE_NODES - 1;
      const clipNode = p.nodes[lastIdx];

      if (cardAnchorRef.current) {
        cardAnchorRef.current.style.transform = `translate3d(${clipNode.x.toFixed(2)}px, ${clipNode.y.toFixed(2)}px, 0) rotateZ(${p.cardAngleZ.toFixed(2)}deg)`;
      }

      if (cardTiltRef.current) {
        cardTiltRef.current.style.transform = `rotateX(${p.tiltX.toFixed(2)}deg) rotateY(${p.tiltY.toFixed(2)}deg)`;
      }

      const glareX = 50 + p.tiltY * 2.2 + p.cardAngleZ * 0.6;
      const glareY = 35 - p.tiltX * 2.4;
      const glareBg = `radial-gradient(circle at ${glareX.toFixed(1)}% ${glareY.toFixed(1)}%, rgba(255,255,255,0.2) 0%, rgba(129,140,248,0.08) 28%, transparent 65%)`;
      if (glareFrontRef.current) glareFrontRef.current.style.background = glareBg;
      if (glareBackRef.current) glareBackRef.current.style.background = glareBg;

      const pts = p.nodes;
      let pathD = `M ${pts[0].x.toFixed(1)} ${(pts[0].y - 16).toFixed(1)} L ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) / 2;
        const midY = (pts[i].y + pts[i + 1].y) / 2;
        pathD += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}`;
      }
      pathD += ` L ${clipNode.x.toFixed(1)} ${clipNode.y.toFixed(1)}`;

      if (strapShadowRef.current) strapShadowRef.current.setAttribute('d', pathD);
      if (strapBodyRef.current) strapBodyRef.current.setAttribute('d', pathD);
      if (strapStitchRef.current) strapStitchRef.current.setAttribute('d', pathD);

      if (claspGroupRef.current) {
        const claspRot = -p.smoothedRopeAngle * 0.6;
        claspGroupRef.current.setAttribute(
          'transform',
          `translate(${clipNode.x.toFixed(1)}, ${clipNode.y.toFixed(1)}) rotate(${claspRot.toFixed(1)})`
        );
      }
    };

    let rafId;
    let lastTime = performance.now();
    let accumulator = 0;

    // Paint initial frame immediately
    renderFrame();

    const loop = (now) => {
      const frameDelta = Math.min(40, now - lastTime);
      lastTime = now;
      accumulator += frameDelta;

      while (accumulator >= FIXED_DT) {
        simulateStep();
        accumulator -= FIXED_DT;
      }

      renderFrame();
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updateBounds);
    };
  }, []);

  const handlePointerDown = (e) => {
    if (!containerRef.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);

    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    const p = physicsRef.current;
    p.drag.active = true;
    p.drag.pointerId = e.pointerId;
    p.drag.startX = px;
    p.drag.startY = py;
    p.drag.lastX = px;
    p.drag.lastY = py;
    p.drag.vx = 0;
    p.drag.vy = 0;
    p.drag.moved = false;

    const clip = p.nodes[ROPE_NODES - 1];
    p.drag.offsetX = clip.x - px;
    p.drag.offsetY = clip.y - py;
    p.drag.targetX = clip.x;
    p.drag.targetY = clip.y;

    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    const p = physicsRef.current;

    if (p.drag.active && p.drag.pointerId === e.pointerId) {
      const distFromStart = Math.hypot(px - p.drag.startX, py - p.drag.startY);
      if (distFromStart > 6) {
        p.drag.moved = true;
      }

      p.drag.vx = px - p.drag.lastX;
      p.drag.vy = py - p.drag.lastY;
      p.drag.lastX = px;
      p.drag.lastY = py;

      // Clamp drag area so card stays visible
      const rawX = px + p.drag.offsetX;
      const rawY = py + p.drag.offsetY;
      p.drag.targetX = Math.max(40, Math.min(rect.width - 40, rawX));
      p.drag.targetY = Math.max(70, Math.min(rect.height - 160, rawY));
    } else {
      // Subtle 3D tilt toward cursor on hover
      const clip = p.nodes[ROPE_NODES - 1];
      const normX = Math.max(-1, Math.min(1, (px - clip.x) / 150));
      const normY = Math.max(-1, Math.min(1, (py - (clip.y + 180)) / 200));
      p.hoverOffset = { x: normX, y: normY, active: true };
    }
  };

  const handlePointerUp = (e) => {
    const p = physicsRef.current;
    if (!p.drag.active || p.drag.pointerId !== e.pointerId) return;

    p.drag.active = false;
    p.drag.pointerId = null;
    setIsDragging(false);

    // Cap existing Verlet release velocity gently so flinging feels weighty without snapping
    const clip = p.nodes[ROPE_NODES - 1];
    const relVx = Math.max(-12, Math.min(12, clip.x - clip.oldX));
    const relVy = Math.max(-12, Math.min(12, clip.y - clip.oldY));
    clip.oldX = clip.x - relVx;
    clip.oldY = clip.y - relVy;

    if (!p.drag.moved) {
      setIsFlipped((prev) => !prev);
      // Gentle impulse when flipping
      p.cardVelZ += (Math.random() > 0.5 ? 1 : -1) * 0.6;
    }
  };

  const handlePointerLeave = () => {
    physicsRef.current.hoverOffset.active = false;
  };

  return (
    <div
      ref={containerRef}
      onPointerLeave={handlePointerLeave}
      className="relative w-full h-[640px] sm:h-[670px] lg:h-[720px] select-none overflow-visible"
    >
      {/* Mobile / tablet top anchor pin so the strap visibly mounts below hero text */}
      <div
        className="lg:hidden pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 w-5 h-5 rounded-full bg-gradient-to-b from-zinc-400 to-zinc-800 border border-white/25 shadow-[0_4px_12px_rgba(0,0,0,0.8)] flex items-center justify-center"
        aria-hidden="true"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-black/80" />
      </div>

      {/* Ambient glow behind the card */}
      <div className="pointer-events-none absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-96 rounded-full bg-indigo-500/[0.09] blur-[90px]" />

      {/* SVG Woven Lanyard Strap + Metal Swivel Clasp */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full overflow-visible z-20"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="lanyardWeave"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(45)"
          >
            <rect width="8" height="8" fill="#121216" />
            <line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
            <line x1="0" y1="4" x2="8" y2="4" stroke="rgba(0,0,0,0.45)" strokeWidth="1.5" />
          </pattern>

          <linearGradient id="metalGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f4f4f5" />
            <stop offset="45%" stopColor="#71717a" />
            <stop offset="100%" stopColor="#27272a" />
          </linearGradient>

          <linearGradient id="darkMetalGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3f3f46" />
            <stop offset="50%" stopColor="#18181b" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
        </defs>

        {/* Soft drop shadow beneath strap */}
        <path
          ref={strapShadowRef}
          fill="none"
          stroke="rgba(0,0,0,0.6)"
          strokeWidth="30"
          strokeLinecap="round"
          transform="translate(4, 8)"
        />

        {/* Main woven fabric lanyard */}
        <path
          ref={strapBodyRef}
          fill="none"
          stroke="url(#lanyardWeave)"
          strokeWidth="26"
          strokeLinecap="butt"
        />

        {/* Subtle center stitched edge highlights */}
        <path
          ref={strapStitchRef}
          fill="none"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="26"
          strokeDasharray="1 5"
          strokeOpacity="0.4"
        />

        {/* Metal crimp clamp + swivel lobster clasp */}
        <g ref={claspGroupRef}>
          {/* Crimp collar holding the strap */}
          <rect
            x="-15"
            y="-10"
            width="30"
            height="14"
            rx="3"
            fill="url(#darkMetalGrad)"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1"
          />
          <line x1="-11" y1="-3" x2="11" y2="-3" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />

          {/* Swivel post & ring */}
          <rect x="-4" y="4" width="8" height="9" rx="2" fill="url(#metalGrad)" />
          <circle
            cx="0"
            cy="18"
            r="6.5"
            fill="none"
            stroke="url(#metalGrad)"
            strokeWidth="2.8"
          />

          {/* Lobster clasp hooking into the card slot */}
          <path
            d="M -4 23 C -7 29, -6 38, 0 40 C 6 38, 7 29, 4 23"
            fill="none"
            stroke="url(#metalGrad)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Card Anchor positioned at the bottom of the lanyard */}
      <div
        ref={cardAnchorRef}
        className="absolute top-0 left-0 z-10 origin-[0_0]"
        style={{ willChange: 'transform' }}
      >
        {/* Perspective stage centered on the card slot */}
        <div
          className="-translate-x-1/2 translate-y-[24px]"
          style={{ perspective: '1200px' }}
        >
          {/* 3D velocity + hover tilt wrapper */}
          <div
            ref={cardTiltRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative w-[268px] sm:w-[292px] h-[396px] sm:h-[428px] touch-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            style={{
              transformStyle: 'preserve-3d',
              willChange: 'transform',
            }}
          >
            {/* Flip wrapper (Front <-> Back) */}
            <div
              className="relative w-full h-full transition-transform duration-700"
              style={{
                transformStyle: 'preserve-3d',
                transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {/* ==================== FRONT FACE ==================== */}
              <div
                className="absolute inset-0 rounded-[24px] bg-[#09090c] border border-white/15 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)] overflow-hidden flex flex-col justify-between p-5 sm:p-6"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Subtle dot grid texture */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.22]"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(255,255,255,0.22) 1px, transparent 1px)',
                    backgroundSize: '16px 16px',
                  }}
                />

                {/* Top ambient indigo gradient */}
                <div className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-indigo-500/20 blur-3xl" />

                {/* Dynamic Specular Glare */}
                <div
                  ref={glareFrontRef}
                  className="pointer-events-none absolute inset-0 z-20 mix-blend-screen transition-opacity duration-300"
                />

                {/* Die-cut lanyard slot */}
                <div className="relative z-10 flex flex-col items-center">
                  <div className="w-14 h-3 rounded-full bg-black border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)] mb-4" />

                  <div className="w-full flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-zinc-400">
                    <span className="font-semibold text-white">
                      U<span className="text-indigo-400">C</span>
                    </span>
                    <span className='ml-7'>2026</span>
                    <span className="inline-flex items-center gap-1.5 text-emerald-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      OPEN
                    </span>
                  </div>
                </div>

                {/* Avatar Emblem & Identity */}
                <div className="relative z-10 flex flex-col items-center text-center my-auto py-3">
                  <div className="relative mb-4">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-black border border-white/15 shadow-[0_12px_30px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.12)] flex items-center justify-center overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/15 via-transparent to-purple-500/15" />
                      <span className="relative text-3xl sm:text-4xl font-bold tracking-tighter text-gradient">
                        <img src="/myPhoto.jpeg" alt="UC" />
                      </span>
                    </div>
                    <div className="absolute -bottom-1.5 -right-1.5 bg-[#09090c] rounded-full p-0.5 border border-white/10">
                      {/* <CheckCircle2 size={18} className="text-indigo-400 fill-indigo-500/20" /> */}
                    </div>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white leading-tight">
                    Upendar Chaudhary
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-indigo-300/90 mt-1">
                    Full Stack Developer
                  </p>

                  {/* Compact Spec Grid
                  <div className="grid grid-cols-3 gap-2 w-full mt-5">
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] py-2 px-1.5">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">
                        Stack
                      </p>
                      <p className="text-[11px] font-semibold text-zinc-200 mt-0.5">MERN</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] py-2 px-1.5">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">
                        Focus
                      </p>
                      <p className="text-[11px] font-semibold text-zinc-200 mt-0.5">Systems</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.07] py-2 px-1.5">
                      <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500">
                        Base
                      </p>
                      <p className="text-[11px] font-semibold text-zinc-200 mt-0.5">India</p>
                    </div>
                  </div> */}
                </div>

                {/* Bottom Barcode & Interactive Hint */}
                <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between">
                  <div className="flex items-end gap-[2px] h-5 opacity-75" aria-hidden="true">
                    {BARCODE_WIDTHS.map((w, idx) => (
                      <span
                        key={idx}
                        className="bg-zinc-300 rounded-[0.5px]"
                        style={{
                          width: `${w}px`,
                          height: idx % 3 === 0 ? '100%' : '76%',
                        }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-mono text-zinc-400">
                    <RotateCw size={10} className="text-indigo-400" />
                    <span>Drag / Flip</span>
                  </div>
                </div>
              </div>

              {/* ==================== BACK FACE ==================== */}
              <div
                className="absolute inset-0 rounded-[24px] bg-[#08080b] border border-white/15 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_rgba(255,255,255,0.16)] overflow-hidden flex flex-col justify-between p-5 sm:p-6"
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
              >
                {/* Dynamic Specular Glare */}
                <div
                  ref={glareBackRef}
                  className="pointer-events-none absolute inset-0 z-20 mix-blend-screen"
                />

                {/* Top slot + magnetic stripe */}
                <div className="relative z-10">
                  <div className="flex justify-center mb-4">
                    <div className="w-14 h-3 rounded-full bg-black border border-white/15 shadow-[inset_0_2px_4px_rgba(0,0,0,0.95)]" />
                  </div>
                  <div className="-mx-6 h-10 bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 border-y border-white/10 flex items-center px-6 justify-between">
                    <span className="text-[9px] font-mono tracking-[0.22em] text-zinc-500 uppercase">
                      Authorized Access
                    </span>
                    {/* <Sparkles size={12} className="text-indigo-400/70" /> */}
                  </div>
                </div>

                {/* Core Skills & QR Verification */}
                <div className="relative z-10 space-y-4 my-auto">
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-2">
                      Core Capabilities
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {['C++','React.js', 'Node.js', 'MySQL', 'MongoDB', 'Django', 'SwiftUI'].map(
                        (skill) => (
                          <span
                            key={skill}
                            className="px-2 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[10px] font-medium text-zinc-200"
                          >
                            {skill}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* QR Box */}
                  <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-3 flex items-center gap-3.5">
                    <div className="p-1.5 rounded-lg bg-white shrink-0">
                      <svg width="56" height="56" viewBox="0 0 11 11" shapeRendering="crispEdges">
                        {QR_MATRIX.map((row, rIdx) =>
                          row.map((cell, cIdx) =>
                            cell ? (
                              <rect
                                key={`${rIdx}-${cIdx}`}
                                x={cIdx}
                                y={rIdx}
                                width="1"
                                height="1"
                                fill="#09090b"
                              />
                            ) : null
                          )
                        )}
                      </svg>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-mono uppercase tracking-wider text-indigo-400">
                        ID // UC-001
                      </p>
                      <p className="text-xs font-semibold text-white mt-0.5 truncate">
                        Verified Developer
                      </p>
                      <p className="text-[10px] text-zinc-400 mt-0.5 truncate">
                        upenderchaudharydh23@gmail.com
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="relative z-10 pt-3 border-t border-white/[0.08] flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>LPU • B.Tech CSE</span>
                  <span className="inline-flex items-center gap-1 text-zinc-300">
                    <RotateCw size={10} className="text-indigo-400" />
                    Flip Front
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanyardCard;
