import { useEffect, useRef } from 'react';
export default function MouseEffects({ disabled }: { disabled: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!node || disabled || !finePointer.matches) return;
    const ctx = node.getContext('2d');
    if (!ctx) return;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let raf = 0;
    let lastMove = 0;
    let hover = false;
    let active = false;
    let lastFrame = 0;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    const points: { x: number; y: number; time: number }[] = [];
    let tilted: HTMLElement | null = null;
    const clearTilt = () => {
      if (tilted) {
        tilted.style.removeProperty('--pointer-rx');
        tilted.style.removeProperty('--pointer-ry');
        tilted.style.removeProperty('--pointer-x');
        tilted.style.removeProperty('--pointer-y');
        tilted = null;
      }
    };
    const resize = () => {
      width = innerWidth;
      height = innerHeight;
      const dpr = Math.min(devicePixelRatio, 1.5);
      node.width = width * dpr;
      node.height = height * dpr;
      node.style.width = width + 'px';
      node.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (now: number) => {
      ctx.clearRect(0, 0, width, height);
      if (document.hidden || !active) {
        raf = 0;
        return;
      }
      const age = now - lastMove;
      while (points.length && now - points[0].time > 480) points.shift();
      const follow = 1 - Math.exp(-Math.min(now - lastFrame, 50) / 65);
      lastFrame = now;
      ringX += (targetX - ringX) * follow;
      ringY += (targetY - ringY) * follow;
      const opacity = Math.max(0, 1 - Math.max(0, age - 180) / 500);
      const glow = ctx.createRadialGradient(
        targetX,
        targetY,
        0,
        targetX,
        targetY,
        155,
      );
      glow.addColorStop(0, `rgba(190,250,105,${opacity * 0.075})`);
      glow.addColorStop(1, 'rgba(190,250,105,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(targetX - 155, targetY - 155, 310, 310);
      for (let i = 1; i < points.length; i++) {
        const strength = Math.max(0, 1 - (now - points[i].time) / 480);
        ctx.beginPath();
        ctx.moveTo(points[i - 1].x, points[i - 1].y);
        ctx.lineTo(points[i].x, points[i].y);
        ctx.strokeStyle = `rgba(200,250,113,${strength * 0.55})`;
        ctx.lineWidth = strength * 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(ringX, ringY, hover ? 24 : 15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(200,250,113,${opacity * 0.7})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      if (opacity > 0 || points.length) raf = requestAnimationFrame(draw);
      else raf = 0;
    };
    const move = (event: PointerEvent) => {
      if (
        event.pointerType === 'touch' ||
        !finePointer.matches ||
        document.querySelector('dialog[open]')
      ) {
        active = false;
        clearTilt();
        return;
      }
      const now = performance.now();
      targetX = event.clientX;
      targetY = event.clientY;
      if (!active || now - lastMove > 800) {
        ringX = targetX;
        ringY = targetY;
        points.length = 0;
      }
      active = true;
      lastMove = now;
      const target = event.target instanceof Element ? event.target : null;
      hover = Boolean(target?.closest('a, button'));
      const card =
        target?.closest<HTMLElement>(
          '.toolkit-card, .screen-viewport, .mobile-project-preview',
        ) ?? null;
      if (tilted !== card) clearTilt();
      if (card) {
        tilted = card;
        const bounds = card.getBoundingClientRect();
        const x = (targetX - bounds.left) / bounds.width;
        const y = (targetY - bounds.top) / bounds.height;
        card.style.setProperty('--pointer-rx', `${(y - 0.5) * -6}deg`);
        card.style.setProperty('--pointer-ry', `${(x - 0.5) * 7}deg`);
        card.style.setProperty('--pointer-x', `${x * 100}%`);
        card.style.setProperty('--pointer-y', `${y * 100}%`);
      }
      const previous = points[points.length - 1];
      if (
        !previous ||
        Math.hypot(targetX - previous.x, targetY - previous.y) > 3
      )
        points.push({ x: targetX, y: targetY, time: now });
      if (points.length > 45) points.shift();
      if (!raf) {
        lastFrame = now;
        raf = requestAnimationFrame(draw);
      }
    };
    const leave = () => {
      active = false;
      clearTilt();
      ctx.clearRect(0, 0, width, height);
    };
    resize();
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('resize', resize);
    window.addEventListener('blur', leave);
    window.addEventListener('scroll', clearTilt, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    document.addEventListener('visibilitychange', leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('resize', resize);
      window.removeEventListener('blur', leave);
      window.removeEventListener('scroll', clearTilt);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.removeEventListener('visibilitychange', leave);
      clearTilt();
      ctx.clearRect(0, 0, width, height);
    };
  }, [disabled]);
  return <canvas className="mouse-effects" ref={canvas} aria-hidden="true" />;
}
