'use client';

import { useCustomCursor } from '@/hooks/useCustomCursor';

export function CustomCursor() {
  const { position, isHovering, isVisible } = useCustomCursor();

  if (!isVisible) return null;

  return (
    <div 
      className={`cursor ${isHovering ? 'cursor--hover' : ''}`} 
      id="cursor" 
      aria-hidden="true"
      style={{
        transform: `translate(${position.x - 4}px, ${position.y - 4}px)`
      }}
    ></div>
  );
}
