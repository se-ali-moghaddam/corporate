import { motion } from 'framer-motion';

export function GradientOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-40 -right-32 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-[120px]"
        animate={{ x: [0, 40, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -left-32 h-[450px] w-[450px] rounded-full bg-cyanx-500/15 blur-[120px]"
        animate={{ x: [0, -30, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-brand-500/15 blur-[100px]"
        animate={{ x: [0, 20, 0], y: [0, -30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  );
}

export function GridBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
  );
}
