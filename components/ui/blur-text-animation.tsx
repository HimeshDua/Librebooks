'use client';

import {animate, motion, useMotionValue, useReducedMotion, useTransform, type MotionValue} from 'motion/react';
import {Fragment, useEffect, useMemo} from 'react';
import {cn} from '@/lib/utils';

export interface WordData {
  text: string;
  duration: number;
  delay: number;
  blur: number;
  scale?: number;
}

interface BlurTextAnimationProps {
  text?: string;
  words?: WordData[];
  className?: string;
  fontSize?: string;
  fontFamily?: string;
  textColor?: string;
  /** Opt into replay by setting the pause between cycles in milliseconds. */
  animationDelay?: number;
  /** Supply a 0–1 value to control playback instead of looping. */
  progress?: MotionValue<number>;
}

function BlurWord({word, time, length}: {word: WordData; time: MotionValue<number>; length: number}) {
  const amount = useTransform(time, [word.delay / length, (word.delay + word.duration) / length], [0, 1]);
  // Keep the blur soft on small type and let the lettering settle before it fully sharpens.
  const filter = useTransform(amount, value => {
    const remaining = (1 - value) ** 2;
    return `blur(min(${word.blur * remaining}px, ${0.32 * remaining}em)) brightness(${1 - 0.25 * remaining})`;
  });
  const opacity = useTransform(amount, [0, 0.55, 1], [0, 0.92, 1]);
  const transform = useTransform(amount, value => {
    const remaining = (1 - value) ** 2;
    const scale = 1 - (1 - (word.scale ?? 1)) * remaining;
    return `translateY(${0.25 * remaining}em) scale(${scale}) rotateX(${-15 * remaining}deg)`;
  });

  return (
    <motion.span className="inline-block" data-blur-word="" style={{filter, opacity, transform}}>
      {word.text}
    </motion.span>
  );
}

export default function BlurTextAnimation({
  text = 'Elegant blur animation that brings your words to life with cinematic transitions.',
  words,
  className,
  fontSize,
  fontFamily,
  textColor,
  animationDelay,
  progress,
}: BlurTextAnimationProps) {
  const reduced = useReducedMotion();
  const clock = useMotionValue(1);
  const sequence = useMemo(() => {
    const tokens = text.trim().split(/\s+/).filter(Boolean);
    return words ?? tokens.map((token, index) => ({
      text: token,
      duration: 2.2 + Math.cos(index * 0.3) * 0.3,
      delay: index * 0.06 + (index / tokens.length) ** 0.8 * 0.5,
      blur: 12 + (index * 3) % 8,
      scale: 0.92 + Math.sin(index * 0.2) * 0.04,
    }));
  }, [text, words]);
  const length = sequence.reduce((end, word) => Math.max(end, word.delay + word.duration), 0);

  useEffect(() => {
    if (progress || reduced || !length) return;
    clock.set(0);
    const playback = animate(clock, 1, {
      duration: length,
      ease: 'linear',
      repeat: animationDelay == null ? 0 : Infinity,
      repeatDelay: Math.max(0, animationDelay ?? 0) / 1000,
    });
    return () => {
      playback.stop();
      clock.set(1);
    };
  }, [clock, progress, reduced, length, animationDelay]);

  return (
    <span className={cn(fontSize, fontFamily, textColor, className)}>
      {sequence.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          {word.duration <= 0 ? word.text : (
            <BlurWord word={word} time={reduced ? clock : progress ?? clock} length={length} />
          )}
        </Fragment>
      ))}
    </span>
  );
}

export function Component() {
  return <BlurTextAnimation className="text-4xl font-light leading-relaxed md:text-5xl lg:text-6xl" />;
}
