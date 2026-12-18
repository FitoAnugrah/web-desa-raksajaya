export function ErrorMessage({ error, onRetry, context }) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md p-8" style={{ background: '#dad5ca' }}>
        <h3 className="font-display text-xl mb-3" style={{ color: '#2a1d17' }}>Data gagal dimuat</h3>
        <p className="text-sm leading-relaxed mb-4" style={{ color: '#65564c' }}>
          {error?.message || 'Gagal memuat data desa. Silakan muat ulang halaman.'}
        </p>
        {context && <p className="text-xs mb-4" style={{ color: '#65564c' }}>Konteks: {context}</p>}
        <p className="text-xs mb-6" style={{ color: '#65564c' }}>
          Jika masalah berlanjut, hubungi administrator desa.
        </p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="w-full px-6 py-3 min-h-[44px] text-sm font-medium transition-transform hover:-translate-y-0.5 active:translate-y-0"
            style={{ background: '#456f3a', color: '#ffffff' }}
          >
            Coba lagi
          </button>
        )}
      </div>
    </div>
  );
}
