import React, { useState } from 'react';

interface HoverImagePreviewProps {
  imageUrl: string;
  itemName: string;
  children: React.ReactNode;
}

const HoverImagePreview: React.FC<HoverImagePreviewProps> = ({
  imageUrl,
  itemName,
  children,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute left-full ml-4 top-1/2 -translate-y-1/2 pointer-events-none z-50 hidden md:block">
          <div className="w-32 h-32 rounded-full overflow-hidden flex items-center justify-center border-2 border-white bg-white" style={{ boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)' } as React.CSSProperties}>
            <img
              src={imageUrl}
              alt={itemName}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default HoverImagePreview;
