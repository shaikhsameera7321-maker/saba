import { Check, Circle } from 'lucide-react';
import { formatDate } from '../../utils/formatDate.js';

export default function RequestTimeline({ history = [] }) {
  return (
    <div className="timeline">
      {history.length ? history.map((event, index) => (
        <div className="timeline-item" key={`${event.label}-${event.date}-${index}`}>
          <span className={`timeline-marker ${index === 0 ? 'timeline-marker-current' : ''}`}>{index === 0 ? <Check size={12} /> : <Circle size={8} />}</span>
          <div><strong>{event.label}</strong><p>{event.detail}</p><small>{formatDate(event.date)}</small></div>
        </div>
      )) : <p className="muted">No updates have been recorded.</p>}
    </div>
  );
}
