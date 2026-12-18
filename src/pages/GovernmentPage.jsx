import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { OfficialCard } from '../components/sections/OfficialCard';

export function GovernmentPage() {
  const { data, loading, error } = useVillageData('government.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#dad5ca' }}>
        <div className="wrap py-14">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#5c4c42' }}>
            Pemerintahan
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-4" style={{ color: '#2a1d17' }}>
            Pemerintah Desa Raksajaya
          </h1>
          <p className="text-lg" style={{ color: '#5c4c42' }}>
            Masa jabatan {data.villageHead.periodStart}–{data.villageHead.periodEnd}
          </p>
        </div>
      </section>

      <div className="wrap py-14">
        {/* Head */}
        <section className="mb-16">
          <h2 className="font-display text-2xl mb-8" style={{ color: '#2a1d17' }}>Kepala desa</h2>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8 items-start pb-10" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
            <div className="flex md:flex-col items-center md:items-start gap-6">
              <div
                className="w-24 h-24 rounded-full flex items-center justify-center font-display text-4xl shrink-0"
                style={{ background: '#dad5ca', color: '#2a1d17' }}
              >
                {data.villageHead.name?.charAt(0)}
              </div>
              <div>
                <p className="font-display text-2xl mb-1" style={{ color: '#2a1d17' }}>{data.villageHead.name}</p>
                <p className="text-xs uppercase tracking-wide" style={{ color: '#5c4c42' }}>
                  Kepala Desa · {data.villageHead.periodStart}–{data.villageHead.periodEnd}
                </p>
              </div>
            </div>
            {data.villageHead.quote && (
              <blockquote className="font-display text-xl leading-relaxed md:pt-1" style={{ color: '#2a1d17' }}>
                “{data.villageHead.quote}”
              </blockquote>
            )}
          </div>
        </section>

        {/* Apparatus list */}
        <section className="mb-16">
          <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Perangkat desa</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 mb-2">
            {data.apparatus.map((off) => (
              <OfficialCard key={off.id} name={off.name} position={off.position} />
            ))}
          </div>
        </section>

        {/* Hamlets */}
        {data.hamlets?.length > 0 && (
          <section className="mb-16">
            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Kepala dusun</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
              {data.hamlets.map((h) => (
                <OfficialCard key={h.id} name={h.headName} position={h.name} />
              ))}
            </div>
          </section>
        )}

        {/* Staff */}
        {data.staff?.length > 0 && (
          <section>
            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Staf desa</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
              {data.staff.map((s, i) => (
                <OfficialCard key={i} name={s.name} position={s.role} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
