import React, { useState, useRef, useCallback, useEffect } from 'react';

interface WateringCanProps {
  onWater: () => void;
  disabled: boolean;
}

export function WateringCan({ onWater, disabled }: WateringCanProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 20, y: 200 });
  const [isWatering, setIsWatering] = useState(false);
  const [showInstruction, setShowInstruction] = useState(true);
  const canRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  // Plant position - center of the container
  const plantPosition = { x: 200, y: 100 };

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (disabled) return;

      setIsDragging(true);
      const rect = canRef.current?.getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect();

      if (rect && containerRect) {
        dragOffset.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        };
      }
    },
    [disabled]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging || disabled || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newX = e.clientX - containerRect.left - dragOffset.current.x;
      const newY = e.clientY - containerRect.top - dragOffset.current.y;

      // Constrain to container bounds
      const constrainedX = Math.max(10, Math.min(newX, containerRect.width - 70));
      const constrainedY = Math.max(10, Math.min(newY, containerRect.height - 70));

      setPosition({ x: constrainedX, y: constrainedY });

      // Check if watering can is over the plant
      const distance = Math.sqrt(
        Math.pow(constrainedX - plantPosition.x, 2) + Math.pow(constrainedY - plantPosition.y, 2)
      );

      if (distance < 70 && !isWatering) {
        setIsWatering(true);
        setShowInstruction(false);
      } else if (distance >= 70 && isWatering) {
        setIsWatering(false);
      }
    },
    [isDragging, disabled, isWatering]
  );

  const handleMouseUp = useCallback(() => {
    if (!isDragging) return;

    setIsDragging(false);

    if (isWatering) {
      onWater();
      setIsWatering(false);
      setShowInstruction(false);
      // Return can to original position after watering
      setTimeout(() => {
        setPosition({ x: 20, y: 200 });
      }, 800);
    }
  }, [isDragging, isWatering, onWater]);

  // Touch events for mobile
  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (disabled) return;

      setIsDragging(true);
      const touch = e.touches[0];
      if (!touch) return;

      const rect = canRef.current?.getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect();

      if (rect && containerRect) {
        dragOffset.current = {
          x: touch.clientX - rect.left,
          y: touch.clientY - rect.top,
        };
      }
    },
    [disabled]
  );

  const handleTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging || disabled || !containerRef.current) return;

      e.preventDefault();
      const touch = e.touches[0];
      if (!touch) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const newX = touch.clientX - containerRect.left - dragOffset.current.x;
      const newY = touch.clientY - containerRect.top - dragOffset.current.y;

      // Constrain to container bounds
      const constrainedX = Math.max(10, Math.min(newX, containerRect.width - 70));
      const constrainedY = Math.max(10, Math.min(newY, containerRect.height - 70));

      setPosition({ x: constrainedX, y: constrainedY });

      // Check if watering can is over the plant
      const distance = Math.sqrt(
        Math.pow(constrainedX - plantPosition.x, 2) + Math.pow(constrainedY - plantPosition.y, 2)
      );

      if (distance < 70 && !isWatering) {
        setIsWatering(true);
        setShowInstruction(false);
      } else if (distance >= 70 && isWatering) {
        setIsWatering(false);
      }
    },
    [isDragging, disabled, isWatering]
  );

  const handleTouchEnd = useCallback(() => {
    if (!isDragging) return;

    setIsDragging(false);

    if (isWatering) {
      onWater();
      setIsWatering(false);
      setShowInstruction(false);
      // Return can to original position after watering
      setTimeout(() => {
        setPosition({ x: 20, y: 200 });
      }, 800);
    }
  }, [isDragging, isWatering, onWater]);

  // Add event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {/* Instruction text - positioned above plant */}
      {!disabled && showInstruction && (
        <div className="absolute top-2 left-1/2 transform -translate-x-1/2 bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm text-center z-20 max-w-xs">
          🪣 Drag the watering can over your plant to water it!
        </div>
      )}

      {/* Watering Can */}
      <div
        ref={canRef}
        className={`absolute cursor-grab active:cursor-grabbing transition-all duration-300 ease-out ${
          isDragging ? 'scale-110 z-50' : 'z-30'
        } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        style={{
          left: position.x,
          top: position.y,
          transform: isDragging ? 'rotate(-10deg)' : 'rotate(0deg)',
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        <div className="text-5xl select-none">🪣</div>
        {isWatering && <div className="absolute top-0 left-8 text-2xl animate-bounce">💧💧💧</div>}
      </div>

      {/* Water droplets animation when watering */}
      {isWatering && (
        <div
          className="absolute pointer-events-none z-40"
          style={{
            left: plantPosition.x - 20,
            top: plantPosition.y - 40,
          }}
        >
          <div className="text-3xl animate-pulse">💧</div>
        </div>
      )}
    </div>
  );
}
