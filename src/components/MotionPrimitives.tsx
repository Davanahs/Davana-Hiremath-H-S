import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useScroll,
  useReducedMotion,
} from 'framer-motion';

export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] z-50 origin-left bg-gradient-to-r from-[#b8536b] via-[#8b74bd] to-[#d98799]"
      style={{ scaleX }}
    />
  );
};

export const KineticAuroraBackground: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const [hasFinePointer, setHasFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)');
    setHasFinePointer(mq.matches);
    if (!mq.matches || prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX - 220);
      mouseY.set(e.clientY - 220);
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, [mouseX, mouseY, prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#fbf7f8]"
    >
      {/* Subtle architectural dot & hairline grid */}
      <div className="absolute inset-0 bg-studio-grid opacity-80" />

      {/* Top-left blush rose aurora */}
      <div
        className="animate-aurora absolute -top-32 -left-28 h-[540px] w-[540px] rounded-full opacity-55 blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(235, 178, 193, 0.72) 0%, rgba(245, 224, 230, 0.25) 60%, transparent 100%)',
        }}
      />

      {/* Right pale lavender aurora */}
      <div
        className="animate-aurora absolute top-[18%] -right-32 h-[580px] w-[580px] rounded-full opacity-55 blur-[105px]"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(214, 202, 245, 0.72) 0%, rgba(238, 233, 248, 0.22) 62%, transparent 100%)',
        }}
      />

      {/* Lower warm rose-ivory glow */}
      <div
        className="animate-aurora absolute -bottom-36 left-[28%] h-[500px] w-[500px] rounded-full opacity-45 blur-[100px]"
        style={{
          animationDelay: '-11s',
          background:
            'radial-gradient(circle, rgba(241, 198, 206, 0.6) 0%, rgba(251, 244, 241, 0.2) 65%, transparent 100%)',
        }}
      />

      {/* Desktop interactive spotlight follower */}
      {hasFinePointer && !prefersReduced && (
        <motion.div
          className="fixed top-0 left-0 h-[440px] w-[440px] rounded-full opacity-45 blur-[80px]"
          style={{
            x: smoothX,
            y: smoothY,
            background:
              'radial-gradient(circle, rgba(184, 83, 107, 0.14) 0%, rgba(124, 103, 178, 0.08) 45%, transparent 72%)',
          }}
        />
      )}
    </div>
  );
};

interface RevealBlockProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export const RevealBlock: React.FC<RevealBlockProps> = ({
  children,
  delay = 0,
  className = '',
}) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.58,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface MagneticCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const MagneticCard: React.FC<MagneticCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 5,
      ry: (x - 0.5) * 6,
      gx: x * 100,
      gy: y * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReduced
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        backgroundImage: prefersReduced
          ? undefined
          : `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.92), rgba(253,248,249,0.74) 60%)`,
      }}
      className={`glass-surface glass-surface-hover rounded-3xl ${className}`}
    >
      {children}
    </div>
  );
};

export const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.main
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="min-h-[calc(100vh-140px)]"
    >
      {children}
    </motion.main>
  );
};
