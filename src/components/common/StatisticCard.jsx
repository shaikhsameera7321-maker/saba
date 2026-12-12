import { useEffect, useState } from 'react';

export default function StatisticCard({ icon: Icon, label, value, note, tone = 'blue', index = 0 }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Number(value) || 0;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || target === 0) {
      setDisplayValue(target);
      return undefined;
    }

    let frame;
    const start = performance.now();
    const duration = 550;
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayValue(Math.round(target * (1 - (1 - progress) ** 3)));
      if (progress < 1) frame = requestAnimationFrame(update);
    }
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <div className="stat-card" style={{ animationDelay: `${index * 70}ms` }}>
      <div className={`stat-icon stat-${tone}`}><Icon size={19} /></div>
      <div className="stat-label">{label}</div>
      <div className="stat-value" aria-label={`${label}: ${value}`}>{displayValue}</div>
      <div className="stat-note">{note}</div>
    </div>
  );
}
