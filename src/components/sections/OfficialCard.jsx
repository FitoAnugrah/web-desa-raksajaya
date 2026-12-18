export function OfficialCard({ name, position }) {
  return (
    <div className="flex items-center gap-4 py-4" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
      <div className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center font-display text-lg" style={{ background: '#dad5ca', color: '#2a1d17' }}>
        {name?.charAt(0) || '?'}
      </div>
      <div>
        <p className="font-medium text-sm" style={{ color: '#2a1d17' }}>{name}</p>
        <p className="text-xs" style={{ color: '#65564c' }}>{position}</p>
      </div>
    </div>
  );
}
