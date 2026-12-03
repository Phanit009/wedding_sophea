import React from 'react';

const STARS = [
  { id: 1, left: '5%', size: '8px', duration: '12s', delay: '0s' },
  { id: 2, left: '12%', size: '12px', duration: '9s', delay: '2s' },
  { id: 3, left: '20%', size: '6px', duration: '15s', delay: '4s' },
  { id: 4, left: '28%', size: '10px', duration: '11s', delay: '1s' },
  { id: 5, left: '35%', size: '14px', duration: '8s', delay: '5s' },
  { id: 6, left: '42%', size: '7px', duration: '14s', delay: '3s' },
  { id: 7, left: '50%', size: '11px', duration: '10s', delay: '0.5s' },
  { id: 8, left: '58%', size: '9px', duration: '13s', delay: '4.5s' },
  { id: 9, left: '65%', size: '13px', duration: '9.5s', delay: '1.5s' },
  { id: 10, left: '73%', size: '6px', duration: '16s', delay: '6s' },
  { id: 11, left: '80%', size: '10px', duration: '11.5s', delay: '2.5s' },
  { id: 12, left: '88%', size: '12px', duration: '10.5s', delay: '0.8s' },
  { id: 13, left: '94%', size: '7px', duration: '13.5s', delay: '3.8s' },
  { id: 14, left: '16%', size: '9px', duration: '10s', delay: '7s' },
  { id: 15, left: '48%', size: '15px', duration: '8.5s', delay: '6.5s' },
  { id: 16, left: '84%', size: '8px', duration: '12.5s', delay: '5.2s' },
];

export const StarDropEffect: React.FC = () => {
  return (
    <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
      {STARS.map((star) => (
        <div
          key={star.id}
          className="star-drop-particle"
          style={{
            left: star.left,
            top: '-5%',
            width: star.size,
            height: star.size,
            animation: `starDrop ${star.duration} linear infinite ${star.delay}`,
          }}
        />
      ))}
    </div>
  );
};
