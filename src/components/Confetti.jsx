import { useEffect, useRef } from 'react';
import { isLite } from '../lib/liteMode.js';

const COLORS = ['#e0262f', '#ffffff', '#ffc928', '#ff4f9a'];
const COUNT = 60;
const DURATION = 6000;

function createPiece(index, width, height) {
  return {
    x: Math.random() * width,
    y: -Math.random() * height,
    speed: 2 + Math.random() * 3,
    angle: Math.random() * 6,
    color: COLORS[index % COLORS.length]
  };
}

export default function Confetti() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const pieces = Array.from({ length: isLite() ? COUNT / 3 : COUNT }, (_, i) =>
      createPiece(i, width, height)
    );
    const startedAt = Date.now();
    let frame;

    function draw() {
      context.clearRect(0, 0, width, height);
      if (Date.now() - startedAt > DURATION) return;
      pieces.forEach((piece) => {
        piece.y += piece.speed;
        piece.angle += 0.08;
        context.save();
        context.translate(piece.x + Math.sin(piece.angle) * 10, piece.y);
        context.rotate(piece.angle);
        context.fillStyle = piece.color;
        context.fillRect(-4, -6, 8, 12);
        context.restore();
      });
      frame = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}
