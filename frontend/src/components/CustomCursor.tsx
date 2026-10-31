import React, { useEffect, useState, useRef } from 'react';
import styles from './CustomCursor.module.css';

export const CustomCursor: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isTextMode, setIsTextMode] = useState(false);
  const [isTextHover, setIsTextHover] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  // Smooth lerp coordinates for trailing ring
  const mousePos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrameId = useRef<number | null>(null);

  useEffect(() => {
    // Only initialize on devices that support hover (non-touch)
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (!isVisible) setIsVisible(true);

      // Instantly position precision dot
      if (dotRef.current) {
        dotRef.current.style.left = `${e.clientX}px`;
        dotRef.current.style.top = `${e.clientY}px`;
      }

      // Detect element underneath
      const target = e.target as HTMLElement | null;
      if (target) {
        const isClickable = Boolean(
          target.closest('a, button, [role="button"], input[type="submit"], input[type="button"], input[type="checkbox"], input[type="radio"], select, .clickable, .btn-primary, .btn-secondary, .btn-dark')
        );
        const isInputText = Boolean(
          target.closest('input[type="text"], input[type="email"], input[type="password"], input[type="number"], textarea')
        );
        const isReadableText = !isClickable && !isInputText && Boolean(
          target.closest('p, h1, h2, h3, h4, h5, h6, span, article, label, li, td, th, b, strong, em, code')
        );

        setIsHovered(isClickable);
        setIsTextMode(isInputText);
        setIsTextHover(isReadableText);
      }
    };

    const onMouseDown = () => setIsClicked(true);
    const onMouseUp = () => setIsClicked(false);

    const onMouseLeave = () => setIsVisible(false);
    const onMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    // Smooth animation loop for trailing ring with lerp
    const render = () => {
      const ease = 0.2; // responsive spring easing
      ringPos.current.x += (mousePos.current.x - ringPos.current.x) * ease;
      ringPos.current.y += (mousePos.current.y - ringPos.current.y) * ease;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringPos.current.x}px`;
        ringRef.current.style.top = `${ringPos.current.y}px`;
      }

      animFrameId.current = requestAnimationFrame(render);
    };

    animFrameId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
    };
  }, [isVisible]);

  return (
    <div
      className={`${styles.cursorContainer} ${!isVisible ? styles.cursorHidden : ''}`}
      aria-hidden="true"
    >
      {/* Precision Inner Dot */}
      <div
        ref={dotRef}
        className={`
          ${styles.cursorDot} 
          ${isHovered ? styles.cursorDotHover : ''} 
          ${isTextHover ? styles.cursorDotText : ''}
          ${isClicked ? styles.cursorDotClick : ''}
        `}
      />

      {/* Fluid Trailing Outer Ring - 100% Crystal-Clear Interior */}
      <div
        ref={ringRef}
        className={`
          ${styles.cursorRing} 
          ${isHovered ? styles.cursorRingHover : ''} 
          ${isTextHover ? styles.cursorRingText : ''}
          ${isClicked ? styles.cursorRingClick : ''}
          ${isTextMode ? styles.cursorTextMode : ''}
        `}
      />
    </div>
  );
};

export default CustomCursor;
