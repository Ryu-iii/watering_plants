import { useEffect } from 'react';

interface MessageDisplayProps {
  message: string;
  onClear: () => void;
  duration?: number;
}

export function MessageDisplay({ message, onClear, duration = 3000 }: MessageDisplayProps) {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(onClear, duration);
      return () => clearTimeout(timer);
    }
  }, [message, onClear, duration]);

  if (!message) return null;

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50">
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg shadow-lg max-w-sm">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium">{message}</span>
          <button
            onClick={onClear}
            className="ml-3 text-green-500 hover:text-green-700 font-bold text-lg leading-none"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}