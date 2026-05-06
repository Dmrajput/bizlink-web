import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

type AnimatedCounterProps = {
  value: number;
  suffix?: string;
};

export default function AnimatedCounter({ value, suffix = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-10% 0px -10% 0px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      return;
    }

    const animation = animate(0, value, {
      duration: 1.8,
      ease: 'easeOut',
      onUpdate(latest) {
        setDisplayValue(Math.round(latest));
      },
    });

    return () => animation.stop();
  }, [isInView, value]);

  return (
    <span ref={ref} className="inline-flex items-baseline gap-1 font-extrabold text-slate-900">
      <span>{displayValue.toLocaleString()}</span>
      <span>{suffix}</span>
    </span>
  );
}
