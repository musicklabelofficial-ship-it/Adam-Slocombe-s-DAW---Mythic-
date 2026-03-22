import React, { useEffect, useRef } from 'react';

export const ChaosOrbitVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number; y: number; vx: number; vy: number; color: string }[] = [];
    for (let i = 0; i < 50; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 2,
        vy: (Math.random() - 0.5) * 2,
        color: i % 3 === 0 ? '#D4AF37' : '#E0F7FA'
      });
    }

    let animationFrameId: number;

    const render = () => {
      const { width, height } = canvas;
      ctx.fillStyle = 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        // Chaos attraction to center
        const dx = width / 2 - p.x;
        const dy = height / 2 - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        p.vx += (dx / dist) * 0.05;
        p.vy += (dy / dist) * 0.05;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fill();

        // Connect particles
        particles.slice(i + 1).forEach(p2 => {
          const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
          if (d < 50) {
            ctx.strokeStyle = `rgba(212, 175, 55, ${1 - d / 50})`;
            ctx.lineWidth = 0.2;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        });
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} width={400} height={400} className="w-full h-full" />;
};

export const MonolithicReverbVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);
      const time = Date.now() * 0.001;

      const centerX = width / 2;
      const centerY = height / 2;

      // Draw monoliths
      for (let i = 0; i < 3; i++) {
        const h = 100 + Math.sin(time + i) * 20;
        const w = 40;
        const x = centerX - 100 + i * 100 - w / 2;
        const y = centerY - h / 2;

        ctx.fillStyle = '#0A0A0A';
        ctx.strokeStyle = '#D4AF37';
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        ctx.rect(x, y, w, h);
        ctx.fill();
        ctx.stroke();

        // Light beams
        ctx.strokeStyle = 'rgba(224, 247, 250, 0.1)';
        ctx.beginPath();
        ctx.moveTo(x + w / 2, y);
        ctx.lineTo(x + w / 2, 0);
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} width={400} height={300} className="w-full h-full" />;
};
