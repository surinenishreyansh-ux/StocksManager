import React, { useEffect, useState } from 'react';

export const StatCounter = ({ value, duration = 1200, prefix = '', suffix = '', decimals = 2 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const endVal = parseFloat(value);
    
    if (isNaN(endVal)) {
      setCount(value);
      return;
    }

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Ease out cubic: f(t) = 1 - (1-t)^3
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      
      const currentVal = easeProgress * endVal;
      setCount(currentVal);
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(endVal);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [value, duration]);

  const formattedValue = typeof count === 'number' 
    ? count.toLocaleString(undefined, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    : count;

  return (
    <span>
      {prefix}
      {formattedValue}
      {suffix}
    </span>
  );
};

export default StatCounter;
