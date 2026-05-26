import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Eight-point approximation of circular orbit at given radius
const circleKeyframes = (r: number, startAngleDeg = 0) => {
  const angles = [0, 45, 90, 135, 180, 225, 270, 315, 360].map(
    (a) => ((a + startAngleDeg) * Math.PI) / 180,
  );
  return {
    x: angles.map((a) => r * Math.cos(a)),
    y: angles.map((a) => r * Math.sin(a)),
  };
};

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({
  onComplete,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onComplete, 800);
    }, 2400);
    return () => clearTimeout(timer);
  }, [onComplete]);

  // Hexagon path — center (60,60), radius 50, flat-top orientation
  const hexPath =
    "M 103.3,35 L 103.3,85 L 60,110 L 16.7,85 L 16.7,35 L 60,10 Z";

  // Inner diamond path — center (60,60), radius 24
  const diamondPath = "M 60,36 L 84,60 L 60,84 L 36,60 Z";

  const particles: { color: string; phase: number }[] = [
    { color: "var(--accent-cyan)", phase: 0 },
    { color: "var(--accent-violet)", phase: 120 },
    { color: "var(--accent-pink)", phase: 240 },
  ];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "var(--bg-primary)",
            overflow: "hidden",
          }}
        >
          {/* Grid background with radial fade */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage: `
                linear-gradient(to right, var(--border) 1px, transparent 1px),
                linear-gradient(to bottom, var(--border) 1px, transparent 1px)
              `,
              backgroundSize: "40px 40px",
              maskImage:
                "radial-gradient(ellipse 55% 55% at 50% 50%, black 0%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 55% 55% at 50% 50%, black 0%, transparent 100%)",
            }}
          />

          {/* ── Central symbol ── */}
          <div
            style={{
              position: "relative",
              width: 180,
              height: 180,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Outer dashed ring — slow CW */}
            <motion.svg
              width="180"
              height="180"
              style={{ position: "absolute", top: 0, left: 0 }}
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <linearGradient
                  id="outerRingGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--accent-cyan)"
                    stopOpacity="0.7"
                  />
                  <stop
                    offset="50%"
                    stopColor="var(--accent-violet)"
                    stopOpacity="0.3"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent-pink)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <circle
                cx="90"
                cy="90"
                r="82"
                fill="none"
                stroke="url(#outerRingGrad)"
                strokeWidth="1"
                strokeDasharray="18 10"
              />
            </motion.svg>

            {/* Inner dashed ring — faster CCW */}
            <motion.svg
              width="140"
              height="140"
              style={{ position: "absolute", top: 20, left: 20 }}
              animate={{ rotate: -360 }}
              transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
            >
              <defs>
                <linearGradient
                  id="innerRingGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--accent-pink)"
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent-violet)"
                    stopOpacity="0"
                  />
                </linearGradient>
              </defs>
              <circle
                cx="70"
                cy="70"
                r="62"
                fill="none"
                stroke="url(#innerRingGrad)"
                strokeWidth="1"
                strokeDasharray="8 16"
              />
            </motion.svg>

            {/* Hexagon — draws itself in */}
            <svg
              width="120"
              height="120"
              style={{ position: "absolute", top: 30, left: 30 }}
            >
              <defs>
                <linearGradient
                  id="hexGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="var(--accent-cyan)" />
                  <stop offset="50%" stopColor="var(--accent-violet)" />
                  <stop offset="100%" stopColor="var(--accent-pink)" />
                </linearGradient>
              </defs>
              <motion.path
                d={hexPath}
                fill="none"
                stroke="url(#hexGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.6, ease: "easeInOut", delay: 0.1 }}
              />
            </svg>

            {/* Diamond — draws itself in, slightly delayed */}
            <svg
              width="120"
              height="120"
              style={{ position: "absolute", top: 30, left: 30 }}
            >
              <defs>
                <linearGradient
                  id="diamGrad"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop
                    offset="0%"
                    stopColor="var(--accent-violet)"
                    stopOpacity="0.6"
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--accent-cyan)"
                    stopOpacity="0.6"
                  />
                </linearGradient>
              </defs>
              <motion.path
                d={diamondPath}
                fill="none"
                stroke="url(#diamGrad)"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: "easeInOut", delay: 0.5 }}
              />
            </svg>

            {/* 3 orbiting particles at radius ~78 (relative to 180×180 center at 90,90) */}
            {particles.map((p, i) => {
              const kf = circleKeyframes(64, p.phase);
              return (
                <motion.div
                  key={i}
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 5,
                    height: 5,
                    borderRadius: "50%",
                    background: p.color,
                    marginTop: -2.5,
                    marginLeft: -2.5,
                  }}
                  animate={kf}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />
              );
            })}

            {/* Pulsing core dot */}
            <motion.div
              style={{
                width: 8,
                height: 8,
                borderRadius: "50%",
                background: "var(--accent-cyan)",
                position: "relative",
                zIndex: 2,
                boxShadow: "0 0 8px var(--accent-cyan)",
              }}
              animate={{
                scale: [1, 1.9, 1],
                opacity: [1, 0.6, 1],
              }}
              transition={{
                duration: 1.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Corner accents */}
          {[
            { top: "18%", left: "18%", rotate: 0 },
            { top: "18%", right: "18%", rotate: 90 },
            { bottom: "18%", left: "18%", rotate: 270 },
            { bottom: "18%", right: "18%", rotate: 180 },
          ].map((pos, i) => (
            <motion.svg
              key={i}
              width="20"
              height="20"
              style={{ position: "absolute", ...pos, opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0.5] }}
              transition={{ duration: 0.6, delay: 0.8 + i * 0.1 }}
            >
              <path
                d="M 18,2 L 2,2 L 2,18"
                fill="none"
                stroke="var(--accent-cyan)"
                strokeWidth="1.2"
                strokeLinecap="square"
                transform={`rotate(${pos.rotate ?? 0}, 10, 10)`}
              />
            </motion.svg>
          ))}

          {/* Progress bar */}
          <div
            style={{
              position: "absolute",
              bottom: "10%",
              width: 160,
              height: 1.5,
              background: "rgba(255,255,255,0.06)",
              borderRadius: 2,
              overflow: "hidden",
            }}
          >
            <motion.div
              style={{
                height: "100%",
                background:
                  "linear-gradient(to right, var(--accent-cyan), var(--accent-violet), var(--accent-pink))",
                borderRadius: 2,
              }}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
