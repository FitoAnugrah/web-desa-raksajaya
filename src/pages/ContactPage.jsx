import { useVillageData } from '../hooks/useVillageData';
import { LoadingSpinner } from '../components/common/LoadingSpinner';
import { ErrorMessage } from '../components/common/ErrorMessage';

export function ContactPage() {
  const { data, loading, error } = useVillageData('contact.json');

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return null;

  const mapsUrl = data.coordinates
    ? `https://maps.google.com/?q=${data.coordinates.latitude},${data.coordinates.longitude}`
    : null;

  return (
    <div>
      {/* Header */}
      <section style={{ background: '#dad5ca' }}>
        <div className="wrap py-14">
          <p className="text-xs uppercase tracking-widest mb-4" style={{ color: '#5c4c42' }}>
            Kontak · Lokasi
          </p>
          <h1 className="font-display text-4xl sm:text-5xl mb-4" style={{ color: '#2a1d17' }}>
            Kantor Desa Raksajaya
          </h1>
          <p className="text-lg" style={{ color: '#5c4c42' }}>
            Melayani warga {data.operationalHours?.weekdays || ''} setiap hari kerja.
          </p>
        </div>
      </section>

      <div className="wrap py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {/* Address & hours */}
          <div>
            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Alamat</h2>
            <address className="not-italic leading-relaxed mb-12" style={{ color: '#5c4c42' }}>
              <p className="font-medium mb-2" style={{ color: '#2a1d17' }}>{data.office.name}</p>
              <p>{data.office.address.street}</p>
              <p>Kec. {data.office.address.district}, Kab. {data.office.address.regency}</p>
              <p>{data.office.address.province}</p>
            </address>

            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Jam layanan</h2>
            <div className="mb-12 max-w-md">
              {[
                ['Senin – Kamis', data.operationalHours?.weekdays],
                ['Jumat', data.operationalHours?.friday || data.operationalHours?.weekdays],
                ['Sabtu – Minggu', data.operationalHours?.weekend || 'Tutup'],
              ].map(([day, hours], i, arr) => (
                <div
                  key={i}
                  className="flex items-baseline justify-between py-4"
                  style={{ borderBottom: i < arr.length - 1 ? '1px solid rgba(42,29,23,0.12)' : '1px solid rgba(42,29,23,0.12)' }}
                >
                  <p className="text-sm" style={{ color: '#5c4c42' }}>{day}</p>
                  <p className="text-sm font-medium" style={{ color: '#2a1d17' }}>{hours}</p>
                </div>
              ))}
            </div>

            {/* Contacts */}
            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Hubungi desa</h2>
            <div className="space-y-4">
              {data.office.phone && (
                <a
                  href={`tel:${data.office.phone}`}
                  className="inline-block text-sm font-medium underline underline-offset-4 min-h-[44px] flex items-center"
                  style={{ color: '#456f3a' }}
                >
                  {data.office.phone}
                </a>
              )}
              {data.office.email && (
                <a
                  href={`mailto:${data.office.email}`}
                  className="block text-sm font-medium underline underline-offset-4 min-h-[44px] flex items-center"
                  style={{ color: '#456f3a' }}
                  rel="noopener noreferrer"
                >
                  {data.office.email}
                </a>
              )}
            </div>
          </div>

          {/* Directions */}
          <div>
            <h2 className="font-display text-2xl mb-6" style={{ color: '#2a1d17' }}>Menemukan desa</h2>
            <p className="leading-relaxed mb-8" style={{ color: '#5c4c42' }}>
              Kantor desa berada di Kampung Gembor, dapat dijangkau melalui ruas jalan Cirukem dari
              arah pusat Kecamatan Sodonghilir. Koordinat kantor: {data.coordinates?.latitude}°,
              {data.coordinates?.longitude}°.
            </p>
            {mapsUrl && (
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-6 py-3 min-h-[44px] leading-8 text-sm font-medium transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ background: '#2a1d17', color: '#ffffff' }}
              >
                Petunjuk arah di Google Maps
              </a>
            )}

            {/* Photo of the area */}
            <a href={mapsUrl || '#'} target="_blank" rel="noopener noreferrer" className="photo-link block mt-10" aria-label="Buka peta lokasi desa">
              <img
                src="/img/photo-f114405882-960.jpg"
                srcSet="/img/photo-f114405882-500.jpg 500w, /img/photo-f114405882-960.jpg 960w"
                sizes="(max-width: 767px) 100vw, 50vw"
                width="960"
                height="565"
                alt="Persawahan Desa Raksajaya dari udara"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="persawahan"
                className="w-full h-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
