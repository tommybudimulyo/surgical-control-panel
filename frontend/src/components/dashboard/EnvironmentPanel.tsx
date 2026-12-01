import { useState, useEffect } from 'react';

interface EnvironmentData {
  temp: string;
  hum: string;
  pres: string;
  ach: string;
}

const ENV_CONFIG = [
  { id: 'temp', label: 'TEMPERATURE',   top: 185, right: 158 },
  { id: 'hum',  label: 'HUMIDITY',      top: 355, right: 158 },
  { id: 'pres', label: 'ROOM PRESSURE', top: 515, right: 158 },
  { id: 'ach',  label: 'AIR CHANGE',    top: 680, right: 158 },
] as const;

export default function EnvironmentPanel() {
  const [values, setValues] = useState<EnvironmentData>({
    temp: '24.8',
    hum: '56',
    pres: '-14',
    ach: '25.0',
  });

  useEffect(() => {
    const fetchEnvironmentData = async () => {
      try {
        // Sesuaikan URL endpoint API backend Anda
        const response = await fetch('/api/environment');
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);

        const data = await response.json();

        // Pastikan angka valid sebelum diformat ke 1 desimal
        const formatVal = (val: unknown) =>
          val !== null && val !== undefined && !Number.isNaN(Number(val))
            ? Number(val).toFixed(1)
            : '--';

        setValues({
          temp: formatVal(data.temperature),
          hum: formatVal(data.humidity),
          pres: formatVal(data.room_pressure),
          ach: formatVal(data.air_change),
        });
      } catch (error) {
        console.error('Gagal mengambil data environment:', error);
      }
    };

    fetchEnvironmentData();
    const interval = setInterval(fetchEnvironmentData, 3000); // Polling tiap 3 detik
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="panel env env-svg-mode">
      {/* Layer gambar SVG yang otomatis berganti mengikuti data-theme */}
      <div className="env-bg-layer" />

      {/* 4 Angka dinamis yang warnanya otomatis mengikuti var(--text) */}
      {ENV_CONFIG.map((item) => (
        <span
          key={item.id}
          className="env-val"
          style={{ top: `${item.top}px`, right: `${item.right}px` }}
        >
          {values[item.id]}
        </span>
      ))}
    </section>
  );
}