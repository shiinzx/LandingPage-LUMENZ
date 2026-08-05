import { useState, useEffect } from 'react';

const BEAD_COLORS = ['#ffc9d8', '#ff9eb8', '#ff6b94', '#ff3d73', '#f8bbd0', '#e1bee7', '#c5cae9', '#fff9c4'];

export function useFallingBeads() {
  const [beads, setBeads] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const bead = {
        id: Date.now() + Math.random(),
        size: Math.random() * 10 + 6,
        left: Math.random() * 100,
        color: BEAD_COLORS[Math.floor(Math.random() * BEAD_COLORS.length)],
        duration: Math.random() * 3 + 4,
      };
      setBeads(prev => [...prev.slice(-20), bead]);
    }, 800);

    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        setBeads(prev => [...prev, {
          id: Date.now() + Math.random(),
          size: Math.random() * 10 + 6,
          left: Math.random() * 100,
          color: BEAD_COLORS[Math.floor(Math.random() * BEAD_COLORS.length)],
          duration: Math.random() * 3 + 4,
        }]);
      }, i * 200);
    }

    return () => clearInterval(interval);
  }, []);

  return beads;
}