export function OfficialCard({ name, position, photo, size = 'md' }) {
  const initials = name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || '?';
  const avatarSize = size === 'lg' ? 'w-24 h-24 text-3xl' : 'w-16 h-16 text-xl';

  return (
    <div className="official-card">
      <div className={`official-avatar ${avatarSize}`}>
        {photo ? (
          <img
            src={`/img/${photo}`}
            alt={name}
            className="w-full h-full object-cover rounded-full"
            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'flex'; }}
          />
        ) : null}
        <span className="official-avatar-fallback" style={{ display: photo ? 'none' : 'flex' }}>
          {initials}
        </span>
      </div>
      <p className="official-name">{name}</p>
      <p className="official-position">{position}</p>
    </div>
  );
}
