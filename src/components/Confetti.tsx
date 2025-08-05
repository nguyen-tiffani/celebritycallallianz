'use client';

import { useEffect, useState, memo } from 'react';

const ConfettiPiece = memo(function ConfettiPiece({ id }: { id: number }) {
  const [style, setStyle] = useState({});

  useEffect(() => {
    const randomX = Math.random() * 100;
    const randomY = Math.random() * -100 - 100;
    const randomRotate = Math.random() * 360;
    const randomScale = Math.random() * 0.5 + 0.5;
    const randomDelay = Math.random() * 2.5;
    const randomDuration = Math.random() * 3 + 3;
    const colors = ['#29ABE2', '#FF4081', '#f0f0f0', '#FBB03B'];
    const randomColor = colors[Math.floor(Math.random() * colors.length)];

    setStyle({
      left: `${randomX}vw`,
      top: `${randomY}px`,
      width: `${Math.random() * 8 + 6}px`,
      height: `${Math.random() * 8 + 6}px`,
      transform: `scale(${randomScale}) rotate(${randomRotate}deg)`,
      backgroundColor: randomColor,
      animation: `fall ${randomDuration}s linear ${randomDelay}s forwards`,
    });
  }, []);

  return <div className="absolute rounded-full" style={style}></div>;
});

export const Confetti = () => {
  const [pieces, setPieces] = useState<number[]>([]);

  useEffect(() => {
    setPieces(Array.from({ length: 150 }, (_, i) => i));
  }, []);

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-50">
      {pieces.map((i) => <ConfettiPiece key={i} id={i} />)}
    </div>
  );
};
