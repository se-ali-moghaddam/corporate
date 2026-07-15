import { useEffect, useState } from 'react';

export function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    let raf = 0;
    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      setPos({ x: mx, y: my });
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest('a, button, input, textarea, select, [role="button"]'));
    };

    const loop = () => {
      rx += (mx - rx) * 0.15;
      ry += (my - ry) * 0.15;
      setRingPos({ x: rx, y: ry });
      raf = requestAnimationFrame(loop);
    };
    loop();

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          transform: `translate(${pos.x - 4}px, ${pos.y - 4}px) scale(${hovering ? 0 : 1})`,
        }}
      />
      <div
        className="cursor-ring"
        style={{
          transform: `translate(${ringPos.x - 20}px, ${ringPos.y - 20}px) scale(${hovering ? 1.6 : 1})`,
          borderColor: hovering ? 'rgba(34,211,238,0.8)' : 'rgba(167,139,250,0.6)',
        }}
      />
    </>
  );
}
