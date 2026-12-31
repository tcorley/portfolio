import { useEffect, useRef, useState } from 'react';
import { Heart, Sparkles, Zap } from 'lucide-react';
import Memoji from './Memoji.png';

const reactions = [
  { icon: Heart, label: 'Love', color: '#f43f5e' },
  { icon: Zap, label: 'Energy', color: '#ffbc18' },
  { icon: Sparkles, label: 'Sparkles', color: '#6366f1' },
];

export function Portrait() {
  const button = useRef<HTMLButtonElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const [count, setCount] = useState(0);
  const [active, setActive] = useState(false);
  const reaction = reactions[(count + reactions.length - 1) % reactions.length];

  useEffect(() => {
    if (!count) return;
    const timer = window.setTimeout(() => setActive(false), 1200);
    return () => window.clearTimeout(timer);
  }, [count]);

  useEffect(() => {
    const target = button.current!;
    const face = image.current!;
    const motion = matchMedia('(prefers-reduced-motion: no-preference)');
    const reset = () => face.style.removeProperty('transform');
    function follow(event: PointerEvent) {
      if (!motion.matches || event.pointerType === 'touch') return;
      const rect = target.getBoundingClientRect();
      const x = Math.tanh((event.clientX - rect.left - rect.width / 2) / rect.width);
      const y = Math.tanh((event.clientY - rect.top - rect.height / 2) / rect.height);
      face.style.transform = `perspective(900px) translate(${x * 4}%, ${y * 3}%) rotateY(${x * 15}deg) rotateX(${-y * 12}deg) rotate(${x * 5}deg)`;
    }
    window.addEventListener('pointermove', follow);
    document.documentElement.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    motion.addEventListener('change', reset);
    return () => {
      window.removeEventListener('pointermove', follow);
      document.documentElement.removeEventListener('pointerleave', reset);
      window.removeEventListener('blur', reset);
      motion.removeEventListener('change', reset);
    };
  }, []);

  return (
    <button
      ref={button}
      type='button'
      className='portrait relative block cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-4'
      aria-label='Make Tyler’s Memoji react'
      onClick={() => {
        setCount((value) => value + 1);
        setActive(true);
      }}
    >
      <img
        ref={image}
        src={Memoji}
        alt='Tyler Corley Memoji'
        draggable={false}
        className='w-48 h-48 lg:w-64 lg:h-64 object-contain'
      />
      <span className='sr-only' role='status'>{active && reaction.label}</span>
      {active && (
        <span key={count} className='portrait-reaction' aria-hidden='true'>
          <reaction.icon fill={reaction.color} stroke='white' strokeWidth={1.5} />
        </span>
      )}
    </button>
  );
}
