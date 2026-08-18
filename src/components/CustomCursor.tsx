import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverText, setHoverText] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile/touch
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsMobile(true);
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest('a, button, [data-cursor]');
      if (interactiveEl) {
        setIsHovered(true);
        const text = interactiveEl.getAttribute('data-cursor-text');
        setHoverText(text || '');
      } else {
        setIsHovered(false);
        setHoverText('');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (isMobile) return null;

  return (
    <>
      {/* Main Cursor Ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full flex items-center justify-center border border-purple-400/50 mix-blend-screen"
        animate={{
          x: position.x - (isHovered ? 28 : 10),
          y: position.y - (isHovered ? 28 : 10),
          width: isHovered ? 56 : 20,
          height: isHovered ? 56 : 20,
          backgroundColor: isHovered ? 'rgba(139, 92, 246, 0.15)' : 'rgba(255, 255, 255, 0)',
          borderColor: isHovered ? 'rgba(192, 132, 252, 0.8)' : 'rgba(139, 92, 246, 0.5)',
        }}
        transition={{ type: 'spring', stiffness: 450, damping: 28, mass: 0.5 }}
      >
        {hoverText && (
          <span className="text-[9px] font-bold tracking-wider uppercase text-purple-200">
            {hoverText}
          </span>
        )}
      </motion.div>

      {/* Center Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 w-1.5 h-1.5 bg-cyan-400 rounded-full shadow-[0_0_8px_#38bdf8]"
        animate={{
          x: position.x - 3,
          y: position.y - 3,
          scale: isHovered ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 700, damping: 35 }}
      />
    </>
  );
};
