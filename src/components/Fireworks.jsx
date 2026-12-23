import { useEffect, useRef } from 'react';
import { isLite } from '../lib/liteMode.js';

const COLORS = ['#ffd166', '#ff8fb3', '#8fd3ff', '#8ce0b4', '#ffffff', '#ff7a6b'];
const TIME_BETWEEN = 0.38; // seconds
const DURATION = 4.4;
const LIFE = 1.7;
const DRAG = 1.9; // how quickly the sparks slow down
const GRAVITY = 55;
const TAIL = 0.09; // length of the light trail, in seconds

function createBurst(index, width, height) {
  // Left and right in turn, with a little chance in between.
  const x = width * (index % 2 ? 0.72 : 0.28) + (Math.random() - 0.5) * width * 0.3;
  const y = height * (0.14 + Math.random() * 0.26);
  const count = isLite() ? 18 : 46;
  const size = Math.min(width, 420) * (0.75 + Math.random() * 0.35);
  const colors = [COLORS[index % COLORS.length], COLORS[(index + 2) % COLORS.length]];

  return {
    x,
    y,
    startsAt: index * TIME_BETWEEN,
    sparks: Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      const speed = size * (i % 2 ? 1 : 0.6) * (0.85 + Math.random() * 0.3);
      return { dx: Math.cos(angle) * speed, dy: Math.sin(angle) * speed, color: colors[i % 2] };
    })
  };
}

/** Where a spark is after some seconds. Uses time, so slow phones look right too. */
function getPosition(burst, spark, time) {
  const reach = (1 - Math.exp(-DRAG * time)) / DRAG;
  return {
    x: burst.x + spark.dx * reach,
    y: burst.y + spark.dy * reach + (GRAVITY * time * time) / 2
  };
}

function drawBurst(context, burst, age) {
  if (age < 0.16) {
    context.globalAlpha = 0.9 - age * 5;
    context.fillStyle = '#fff';
    context.beginPath();
    context.arc(burst.x, burst.y, 10 + age * 130, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1 - (age / LIFE) ** 2;
  burst.sparks.forEach((spark) => {
    const head = getPosition(burst, spark, age);
    const tail = getPosition(burst, spark, Math.max(age - TAIL, 0));
    context.strokeStyle = spark.color;
    context.beginPath();
    context.moveTo(tail.x, tail.y);
    context.lineTo(head.x, head.y);
    context.stroke();
  });
}

export default function Fireworks() {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);
    const bursts = Array.from({ length: Math.floor(DURATION / TIME_BETWEEN) }, (_, i) =>
      createBurst(i, width, height)
    );
    const startedAt = Date.now();
    let frame;

    function draw() {
      const time = (Date.now() - startedAt) / 1000;
      context.clearRect(0, 0, width, height);
      context.lineWidth = 3.5;
      context.lineCap = 'round';
      bursts.forEach((burst) => {
        const age = time - burst.startsAt;
        if (age >= 0 && age < LIFE) drawBurst(context, burst, age);
      });
      context.globalAlpha = 1;
      if (time < DURATION + LIFE) frame = requestAnimationFrame(draw);
    }

    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />;
}
