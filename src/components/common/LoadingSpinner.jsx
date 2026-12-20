export function LoadingSpinner({ message = 'Memuat data desa…' }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div
        className="animate-spin rounded-full w-10 h-10"
        style={{ borderWidth: '2px', borderStyle: 'solid', borderColor: 'rgba(31,42,31,0.15)', borderTopColor: 'var(--sage)' }}
      />
      {message && (
        <p className="mt-5 text-sm" style={{ color: 'var(--color-text-secondary)' }}>{message}</p>
      )}
    </div>
  );
}
  