export function StatsCard({ value, unit, label, description }) {
  return (
    <div>
      <p className="font-display text-4xl sm:text-5xl mb-2" style={{ color: '#2a1d17' }}>
        {value}
        {unit && <span className="text-lg font-text ml-1.5" style={{ color: '#65564c' }}>{unit}</span>}
      </p>
      <p className="text-sm font-medium mb-1" style={{ color: '#2a1d17' }}>{label}</p>
      {description && (
        <p className="text-xs leading-relaxed" style={{ color: '#65564c' }}>{description}</p>
      )}
    </div>
  );
}
