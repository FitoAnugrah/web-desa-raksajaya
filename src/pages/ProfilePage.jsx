import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

export function ProfilePage() {
  const { data, loading, error } = useVillageData('village.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#dad5ca' }}>
        <div className="wrap py-14">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#5c4c42' }}>
            Profil · Identitas dan sejarah
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-4" style={{ color: '#2a1d17' }}>
            {data.identity.fullName}
          </h1>
          <p className="text-lg" style={{ color: '#5c4c42' }}>
            Kec. {data.identity.address.district}, Kab. {data.identity.address.regency}, {data.identity.address.province} · Berdiri {data.identity.establishmentYear}
          </p>
        </div>
      </section>

      {/* Identity table */}
      <section>
        <div className="wrap py-14">
          <h2 className="font-display text-2xl mb-8" style={{ color: '#2a1d17' }}>Identitas</h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12 mb-14">
            {[
              ['Nama desa', data.identity.fullName],
              ['Kode wilayah Kemendagri', data.identity.administrativeCode],
              ['Kecamatan', data.identity.address.district],
              ['Kabupaten', data.identity.address.regency],
              ['Provinsi', data.identity.address.province],
              ['Kode pos', data.identity.address.postalCode],
              ['Tahun berdiri', data.identity.establishmentYear],
              ['Tokoh pendiri', data.identity.founder],
            ].map(([term, val], i) => (
              <div key={i} className="flex flex-col sm:flex-row sm:gap-6 pb-6" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
                <dt className="text-xs uppercase tracking-wide sm:w-44 shrink-0 mb-1 sm:mb-0" style={{ color: '#5c4c42' }}>{term}</dt>
                <dd className="font-medium text-sm" style={{ color: '#2a1d17' }}>{val}</dd>
              </div>
            ))}
          </dl>

          {/* Geography */}
          <h2 className="font-display text-2xl mb-4" style={{ color: '#2a1d17' }}>Geografi</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
            <div className="flex items-baseline gap-3 pb-5" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
              <p className="font-display text-3xl" style={{ color: '#2a1d17' }}>{data.geography.area.value}</p>
              <p className="text-sm" style={{ color: '#5c4c42' }}>hektare luas wilayah</p>
            </div>
            <div className="flex items-baseline gap-3 pb-5" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
              <p className="font-display text-3xl" style={{ color: '#2a1d17' }}>
                {data.geography.coordinates.latitude}°, {data.geography.coordinates.longitude}°
              </p>
              <p className="text-sm" style={{ color: '#5c4c42' }}>koordinat kantor desa</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14">
            {[
              ['Utara berbatasan dengan', data.geography.boundaries.north],
              ['Selatan berbatasan dengan', data.geography.boundaries.south],
              ['Timur berbatasan dengan', data.geography.boundaries.east],
              ['Barat berbatasan dengan', data.geography.boundaries.west],
            ].map(([term, val], i) => (
              <div key={i}>
                <p className="text-xs uppercase tracking-wide mb-2" style={{ color: '#5c4c42' }}>{term}</p>
                <p className="text-sm leading-relaxed" style={{ color: '#2a1d17' }}>{val}</p>
              </div>
            ))}
          </div>

          {/* Narrative */}
          <h2 className="font-display text-2xl mb-5" style={{ color: '#2a1d17' }}>Sejarah</h2>
          <p className="leading-relaxed max-w-3xl mb-12" style={{ color: '#5c4c42' }}>
            {data.history?.narrative}
          </p>

          {/* Timeline */}
          {data.history?.timeline?.length > 0 && (
            <>
              <h3 className="font-display text-xl mb-8" style={{ color: '#2a1d17' }}>Perkembangan desa</h3>
              <ol className="relative ml-3 space-y-10 mb-14" style={{ borderLeft: '1px solid rgba(42,29,23,0.25)' }}>
                {data.history.timeline.map((t, i) => (
                  <li key={i} className="relative pl-8">
                    <span
                      className="absolute -left-[7px] top-1.5 w-3.5 h-3.5 rounded-full"
                      style={{ background: '#456f3a' }}
                    />
                    <p className="text-xs font-medium mb-1" style={{ color: '#456f3a' }}>{t.year}</p>
                    <p className="font-medium mb-2" style={{ color: '#2a1d17' }}>{t.event}</p>
                    <p className="text-sm leading-relaxed max-w-2xl" style={{ color: '#5c4c42' }}>{t.description}</p>
                  </li>
                ))}
              </ol>
            </>
          )}

          {/* Important events */}
          {data.history?.importantEvents?.length > 0 && (
            <>
              <h3 className="font-display text-xl mb-8" style={{ color: '#2a1d17' }}>Peristiwa penting</h3>
              <div className="max-w-3xl">
                {data.history.importantEvents.map((ev, i) => (
                  <div key={i} className="grid grid-cols-[100px_1fr] gap-4 sm:gap-8 py-5" style={{ borderBottom: '1px solid rgba(42,29,23,0.12)' }}>
                    <p className="text-xs pt-0.5" style={{ color: '#5c4c42' }}>{ev.date}</p>
                    <div>
                      <p className="font-medium mb-1" style={{ color: '#2a1d17' }}>{ev.title}</p>
                      <p className="text-sm leading-relaxed" style={{ color: '#5c4c42' }}>{ev.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
