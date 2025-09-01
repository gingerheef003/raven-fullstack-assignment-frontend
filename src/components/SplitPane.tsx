import React, { useState, useRef, useEffect } from 'react';

interface SplitPaneProps {
  left: React.ReactNode;
  right: React.ReactNode;
  defaultLeftWidth?: number;
  minLeftWidth?: number;
  minRightWidth?: number;
  className?: string;
}

export const SplitPane: React.FC<SplitPaneProps> = ({
  left,
  right,
  defaultLeftWidth = 50,
  minLeftWidth = 200,
  minRightWidth = 300,
  className = '',
}) => {
  const [leftWidth, setLeftWidth] = useState(defaultLeftWidth);
  const [isResizing, setIsResizing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isResizing || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const mouseX = e.clientX - containerRect.left;
    
    const newLeftWidth = (mouseX / containerWidth) * 100;
    const newRightWidth = 100 - newLeftWidth;
    
    const leftWidthPx = (newLeftWidth / 100) * containerWidth;
    const rightWidthPx = (newRightWidth / 100) * containerWidth;
    
    if (leftWidthPx >= minLeftWidth && rightWidthPx >= minRightWidth) {
      setLeftWidth(newLeftWidth);
    }
  };

  const handleMouseUp = () => {
    setIsResizing(false);
  };

  useEffect(() => {
    if (isResizing) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = 'col-resize';
      document.body.style.userSelect = 'none';
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
    };
  }, [isResizing]);

  return (
    <div
      ref={containerRef}
      className={`flex h-full ${className}`}
      style={{ 
        cursor: isResizing ? 'col-resize' : 'default',
        display: 'flex',
        height: '100%',
        width: '100%',
        overflow: 'hidden'
      }}
    >
      {/* Left Panel */}
      <div
        className="flex-shrink-0 overflow-hidden"
        style={{ 
          width: `${leftWidth}%`,
          minWidth: `${minLeftWidth}px`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {left}
      </div>

      {/* Resizer */}
      <div
        className="w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize flex-shrink-0 relative"
        style={{
          width: '4px',
          backgroundColor: '#d1d5db',
          cursor: 'col-resize',
          flexShrink: 0,
          position: 'relative'
        }}
        onMouseDown={handleMouseDown}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-0.5 h-8 bg-gray-400 rounded-full"></div>
        </div>
      </div>

      {/* Right Panel */}
      <div
        className="flex-shrink-0 overflow-hidden"
        style={{ 
          width: `${100 - leftWidth}%`,
          minWidth: `${minRightWidth}px`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden'
        }}
      >
        {right}
      </div>
    </div>
  );
};
