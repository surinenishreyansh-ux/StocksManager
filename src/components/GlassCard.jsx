import React from 'react';

export const GlassCard = ({ children, className = '', hoverable = false, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`glass-panel rounded-2xl p-6 ${hoverable ? 'glass-panel-hover cursor-pointer' : ''} ${onClick && !hoverable ? 'cursor-pointer' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;
