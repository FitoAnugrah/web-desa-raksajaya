export function ErrorMessage({ error, onRetry, context }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md p-8 rounded-2xl" style={{ background: 'var(--sand)' }}>
        <h3 className="font-display text-xl mb-3" style={{ color: 'var(--color-text-primary)' }}>Data gagal dimuat</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--color-text-secondary)' }}>
          {error?.message || 'Gagal memuat data desa. Silakan muat ulang halaman.'}
        </p>
        {context && <p className="text-xs mb-4" style={{ color: 'var(--color-text-secondary)' }}>Konteks: {context}</p>}
        <p className="text-xs mb-6" style={{ color: 'var(--color-text-secondary)' }}>
          Jika masalah berlanjut, hubungi administrator desa.
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full px-6 py-3 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5 active:translate-y-0 rounded-xl"
            style={{ background: 'var(--sage)', color: '#ffffff' }}
          >
            Coba lagi
          </button>
        )}
      </div>
    </div>
  );
}
