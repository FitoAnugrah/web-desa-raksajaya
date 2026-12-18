import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

const CATEGORIES = [
  { key: 'education', label: 'Pendidikan' },
  { key: 'health', label: 'Kesehatan' },
  { key: 'worship', label: 'Ibadah' },
  { key: 'sports', label: 'Olahraga' },
  { key: 'government', label: 'Pemerintahan' },
];

export function FacilitiesPage() {
  const { data, loading, error } = useVillageData('facilities.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const total = Object.values(data).reduce((sum, c) => sum + (c?.totalCount || 0), 0);

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#dad5ca' }}>
        <div className="wrap py-14">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#5c4c42' }}>
            Fasilitas umum
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-4" style={{ color: '#2a1d17' }}>
            {total} unit fasilitas melayani lima dusun
          </h1>
          <p className="text-lg max-w-2xl" style={{ color: '#5c4c42' }}>
            Sarana pendidikan, kesehatan, ibadah, olahraga, dan pemerintahan di Desa Raksajaya.
          </p>
        </div>
      </section>

      <div className="wrap py-14">
        {CATEGORIES.map(({ key, label }) => {
          const cat = data[key];
          if (!cat) return null;
          const details = cat.facilities || [];
          return (
            <section key={key} className="mb-12 last:mb-0">
              {/* Category row */}
              <div
                className="flex items-baseline justify-between py-4"
                style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}
              >
                <h2 className="font-display text-2xl" style={{ color: '#2a1d17' }}>{label}</h2>
                <p className="font-display text-3xl" style={{ color: '#456f3a' }}>{cat.totalCount}</p>
              </div>

              {/* Details list */}
              {details.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 mt-2">
                  {details.map((f, i) => (
                    <div
                      key={i}
                      className="flex items-baseline justify-between py-4"
                      style={{ borderBottom: '1px solid rgba(42,29,23,0.08)' }}
                    >
                      <p className="text-sm" style={{ color: '#2a1d17' }}>{f.type}</p>
                      <p className="text-sm font-medium shrink-0 ml-4" style={{ color: '#5c4c42' }}>
                        {f.count ? `${f.count} unit` : f.address || ''}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm mt-4" style={{ color: '#5c4c42' }}>
                  {cat.totalCount} unit tersedia di wilayah desa.
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
