export function StatsCard({ value, unit, label, description }) {
  return (
    <div>
      <p className="font-display text-4xl sm:text-5xl mb-2" style={{ color: 'var(--color-text-primary)' }}>
        {value}
        {unit && <span className="text-lg font-text ml-1.5" style={{ color: 'var(--color-text-secondary)' }}>{unit}</span>}
      </p>
      <p className="text-sm font-medium mb-1" style={{ color: 'var(--color-text-primary)' }}>{label}</p>
      {description && (
        <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-secondary)' }}>{description}</p>
      )}
    </div>
  );
}
