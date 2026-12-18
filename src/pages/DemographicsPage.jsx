import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';
import { formatNumber } from '../utils/formatters';

export function DemographicsPage() {
  const { data, loading, error } = useVillageData('demographics.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const total = data.summary.totalPopulation;

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#dad5ca' }}>
        <div className="wrap py-14">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#5c4c42' }}>
            Demografi · Data {data.meta.dataYear}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-4" style={{ color: '#2a1d17' }}>
            Desa dalam angka
          </h1>
          <p className="text-lg" style={{ color: '#5c4c42' }}>
            Statistik agregat penduduk Desa Raksajaya · Sumber: {data.meta.source}
          </p>
        </div>
      </section>

      <div className="wrap py-14">
        {/* Summary numbers */}
        <section className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            <div>
              <p className="font-display text-4xl mb-2" style={{ color: '#2a1d17' }}>
                {formatNumber(data.summary.totalPopulation)}
              </p>
              <p className="text-xs" style={{ color: '#5c4c42' }}>jiwa penduduk</p>
            </div>
            <div>
              <p className="font-display text-4xl mb-2" style={{ color: '#2a1d17' }}>
                {formatNumber(data.summary.totalHouseholds)}
              </p>
              <p className="text-xs" style={{ color: '#5c4c42' }}>kepala keluarga</p>
            </div>
            <div>
              <p className="font-display text-4xl mb-2" style={{ color: '#2a1d17' }}>
                {formatNumber(data.summary.maleCount)}
              </p>
              <p className="text-xs" style={{ color: '#5c4c42' }}>penduduk laki-laki</p>
            </div>
            <div>
              <p className="font-display text-4xl mb-2" style={{ color: '#2a1d17' }}>
                {formatNumber(data.summary.femaleCount)}
              </p>
              <p className="text-xs" style={{ color: '#5c4c42' }}>penduduk perempuan</p>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Age groups */}
          {data.ageGroups?.length > 0 && (
            <section>
              <h2 className="font-display text-2xl mb-8" style={{ color: '#2a1d17' }}>Kelompok usia</h2>
              <div className="space-y-7">
                {data.ageGroups.map((g, i) => (
                  <div key={i}>
                    <div className="flex items-baseline justify-between mb-2">
                      <p className="text-sm font-medium" style={{ color: '#2a1d17' }}>{g.range}</p>
                      <p className="text-sm" style={{ color: '#5c4c42' }}>
                        {formatNumber(g.count)} jiwa · {g.percentage}%
                      </p>
                    </div>
                    <div className="w-full h-2" style={{ background: 'rgba(42,29,23,0.12)' }}>
                      <div
                        className="h-2 transition-all duration-700"
                        style={{ width: `${g.percentage}%`, background: '#456f3a' }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Admin divisions */}
          <section>
            <h2 className="font-display text-2xl mb-8" style={{ color: '#2a1d17' }}>Wilayah administrasi</h2>
            <div>
              {[
                ['Dusun', data.administrativeDivisions.hamlets],
                ['Rukun warga (RW)', data.administrativeDivisions.rw],
                ['Rukun tetangga (RT)', data.administrativeDivisions.rt],
              ].map(([label, val], i, arr) => (
                <div
                  key={i}
                  className="flex items-baseline justify-between py-5"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(42,29,23,0.12)' : 'none' }}
                >
                  <p className="text-sm" style={{ color: '#5c4c42' }}>{label}</p>
                  <p className="font-display text-3xl" style={{ color: '#2a1d17' }}>{val}</p>
                </div>
              ))}
            </div>

            {/* Gender split */}
            <div className="mt-10">
              <p className="text-xs uppercase tracking-wide mb-3" style={{ color: '#5c4c42' }}>
                Rasio jenis kelamin
              </p>
              <div className="flex h-2 w-full overflow-hidden" style={{ background: 'rgba(42,29,23,0.12)' }}>
                <div style={{ width: `${(data.summary.maleCount / total) * 100}%`, background: '#2a1d17' }} />
                <div style={{ width: `${(data.summary.femaleCount / total) * 100}%`, background: '#456f3a' }} />
              </div>
              <div className="flex justify-between mt-2 text-xs" style={{ color: '#5c4c42' }}>
                <span>Laki-laki {((data.summary.maleCount / total) * 100).toFixed(1)}%</span>
                <span>Perempuan {((data.summary.femaleCount / total) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
