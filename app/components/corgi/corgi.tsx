'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './corgi.module.css';

// Each stationary pose holds for a while before the next action.
const routine = {
  sit: [3000, 'walk'],
  tilt: [1100, 'bark'],
  bark: [2300, 'wait'],
  wait: [8500, 'lie'],
  happy: [2000, 'lie'],
  lie: [1500, 'sleep'],
  sleep: [45000, 'yawn'],
  yawn: [1600, 'play'],
  bow: [1300, 'run'],
  hop: [1200, 'rest'],
  rest: [18000, 'walk'],
} as const;

type Action = keyof typeof routine | 'walk' | 'run';

export function Corgi() {
  const track = useRef<HTMLDivElement>(null);
  const pet = useRef<HTMLDivElement>(null);
  const position = useRef(0.8);
  const destination = useRef(0);
  const [visible, setVisible] = useState(false);
  const [action, setAction] = useState<Action>('sit');
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const moving = action === 'walk' || action === 'run';
  const paused = moving && (hovered || focused);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(track.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!moving) destination.current = position.current > 0.5 ? 0 : 1;
    if (!visible) return;

    if (action === 'walk' || action === 'run') {
      if (paused) return;
      const dog = pet.current!;
      const distance = track.current!.clientWidth - dog.offsetWidth;
      const speed = action === 'walk' ? 48 : 145;
      const target = destination.current;
      dog.dataset.direction = target === 0 ? 'left' : 'right';
      const start = position.current;
      const duration = (Math.abs(target - start) * distance * 1000) / speed;
      let frame: number;
      let started: number;
      const move = (now: number) => {
        started ??= now;
        const fraction =
          duration > 0 ? Math.min(1, (now - started) / duration) : 1;
        position.current = start + (target - start) * fraction;
        dog.style.setProperty('--position', position.current * 100 + '%');
        if (fraction < 1) {
          frame = requestAnimationFrame(move);
        } else {
          setAction(action === 'walk' ? 'tilt' : 'rest');
        }
      };
      frame = requestAnimationFrame(move);
      return () => cancelAnimationFrame(frame);
    }

    const [delay, next] = routine[action];
    const timer = window.setTimeout(() => {
      if (next === 'play') {
        const tricks = ['bow', 'hop', 'run'] as const;
        setAction(tricks[Math.floor(Math.random() * tricks.length)]);
      } else {
        setAction(next);
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [action, visible, moving, paused]);

  return (
    <div className={styles.track} ref={track}>
      <div
        ref={pet}
        className={styles.pet}
        data-action={paused ? 'tilt' : action}
        onPointerEnter={(event) => setHovered(event.pointerType === 'mouse')}
        onPointerLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(event.target.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
      >
        <button
          type="button"
          className={styles.dog}
          aria-label="Pet the corgi"
          onClick={() => setAction('happy')}
        >
          <span className={styles.sprite} aria-hidden="true" />
          {action === 'bark' && <span className={styles.bark}>Woof!</span>}
          {action === 'happy' && <span className={styles.heart}>♥</span>}
          {action === 'sleep' && <span className={styles.sleep}>z Z</span>}
        </button>
      </div>
    </div>
  );
}
