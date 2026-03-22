import React, { useEffect, useRef } from 'react';

export const EyeOfHorusAnalyzer: React.FC = () => {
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

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(width, height) * 0.35;

      // Draw Eye of Horus base (stylized)
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 2;
      ctx.beginPath();
      
      // Eye shape
      ctx.moveTo(centerX - radius, centerY);
      ctx.quadraticCurveTo(centerX, centerY - radius * 0.8, centerX + radius, centerY);
      ctx.quadraticCurveTo(centerX, centerY + radius * 0.8, centerX - radius, centerY);
      ctx.stroke();

      // Pupil (Spectral analyzer part)
      const time = Date.now() * 0.002;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = '#0A0A0A';
      ctx.fill();
      ctx.stroke();

      // Spectral lines inside pupil
      for (let i = 0; i < 32; i++) {
        const angle = (i / 32) * Math.PI * 2 + time;
        const h = 10 + Math.random() * 20;
        const x1 = centerX + Math.cos(angle) * (radius * 0.1);
        const y1 = centerY + Math.sin(angle) * (radius * 0.1);
        const x2 = centerX + Math.cos(angle) * (radius * 0.1 + h);
        const y2 = centerY + Math.sin(angle) * (radius * 0.1 + h);
        
        ctx.strokeStyle = i % 2 === 0 ? '#D4AF37' : '#E0F7FA';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      // Eye markings
      ctx.beginPath();
      ctx.moveTo(centerX + radius * 0.2, centerY + radius * 0.4);
      ctx.lineTo(centerX + radius * 0.5, centerY + radius * 0.9);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(centerX - radius * 0.2, centerY + radius * 0.4);
      ctx.bezierCurveTo(centerX - radius * 0.5, centerY + radius * 0.6, centerX - radius * 0.4, centerY + radius * 1.2, centerX - radius * 0.8, centerY + radius * 0.8);
      ctx.stroke();

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      width={400} 
      height={300} 
      className="w-full h-full opacity-80"
    />
  );
};

export const SpiralFlowVisualizer: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const render = () => {
      const { width, height } = canvas;
      ctx.fillStyle = 'rgba(0,0,0,0.1)';
      ctx.fillRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const time = Date.now() * 0.001;

      ctx.lineWidth = 1;
      for (let i = 0; i < 5; i++) {
        ctx.strokeStyle = `rgba(224, 247, 250, ${0.1 + i * 0.1})`;
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 4; a += 0.1) {
          const r = a * 15 + Math.sin(time + i) * 20;
          const x = centerX + Math.cos(a + time * (0.5 + i * 0.1)) * r;
          const y = centerY + Math.sin(a + time * (0.5 + i * 0.1)) * r;
          if (a === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return <canvas ref={canvasRef} width={400} height={400} className="w-full h-full" />;
};
