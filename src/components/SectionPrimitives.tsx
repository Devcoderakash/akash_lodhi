import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE } from '../config/motion.config';

export function Reveal({
  children,
  className,
  delay = 0,
  id,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      id={id}
      className={className}
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{
        duration: reduceMotion ? 0 : 0.8,
        delay: reduceMotion ? 0 : delay,
        ease: EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  titleId,
}: {
  index: string;
  label: string;
  title: string;
  description?: string;
  titleId: string;
}) {
  return (
    <div className="grid gap-6 md:grid-cols-12 md:gap-8">
      <p className="label md:col-span-3">
        <span className="text-accent-text">{index}</span> — {label}
      </p>
      <div className="md:col-span-9">
        <h2
          id={titleId}
          className="text-balance text-[clamp(2.25rem,5vw,3.75rem)] font-semibold leading-none tracking-[-0.04em]"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-[36rem] text-[17px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
