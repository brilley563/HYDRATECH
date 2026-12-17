import { type RefObject, useEffect, useRef } from 'react';

export function useHeroMotion(
  sectionRef: RefObject<HTMLElement>,
  imageRef: RefObject<HTMLImageElement>,
  markRef: RefObject<HTMLElement>,
): void {
  const frameRef = useRef(0);
  const aimXRef = useRef(0);
  const aimYRef = useRef(0);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const section = sectionRef.current;
    const image = imageRef.current;
    const mark = markRef.current;
    if (!section || !image || !mark) return;

    const render = () => {
      frameRef.current = 0;
      const bounds = section.getBoundingClientRect();
      const height = bounds.height || 1;
      const exit = Math.min(1, Math.max(0, -bounds.top / height));
      const aimX = aimXRef.current;
      const aimY = aimYRef.current;

      image.style.setProperty('--pan-x', `${(aimX * 14).toFixed(1)}px`);
      image.style.setProperty(
        '--pan-y',
        `${(aimY * 8 + exit * 34).toFixed(1)}px`,
      );
      image.style.setProperty('--tilt', `${(aimX * 1.1).toFixed(2)}deg`);
      mark.style.setProperty('--mark-x', `${(aimX * 8).toFixed(1)}px`);
      mark.style.setProperty('--mark-y', `${(aimY * 8).toFixed(1)}px`);
    };

    const queue = () => {
      if (!motion.matches && !frameRef.current) {
        frameRef.current = window.requestAnimationFrame(render);
      }
    };

    const reset = () => {
      aimXRef.current = 0;
      aimYRef.current = 0;
      queue();
    };

    const track = (event: PointerEvent) => {
      if (motion.matches || event.pointerType !== 'mouse') return;
      const bounds = image.getBoundingClientRect();
      const width = document.documentElement.clientWidth || 1;
      const height = bounds.height || 1;
      aimXRef.current = Math.min(
        1,
        Math.max(-1, (event.clientX / width - 0.5) * 2),
      );
      aimYRef.current = Math.min(
        1,
        Math.max(-1, ((event.clientY - bounds.top) / height - 0.5) * 2),
      );
      queue();
    };

    const onMotionChange = () => {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      reset();
    };

    section.addEventListener('pointermove', track, { passive: true });
    section.addEventListener('pointerleave', reset);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    motion.addEventListener('change', onMotionChange);
    queue();

    return () => {
      window.cancelAnimationFrame(frameRef.current);
      section.removeEventListener('pointermove', track);
      section.removeEventListener('pointerleave', reset);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      motion.removeEventListener('change', onMotionChange);
    };
  }, [imageRef, markRef, sectionRef]);
}