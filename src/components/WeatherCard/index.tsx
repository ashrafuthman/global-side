import React, { useEffect, useState } from 'react';
import './styles.scss';

type WeatherState = {
  loading: boolean;
  error: string | null;
  temp: number | null;
  desc: string;
  icon: string;
  city: string;
};

const API_KEY = '6557810176c36fac5f0db536711a6c52';
const FALLBACK_CITY = 'Munich';

const WeatherCard: React.FC = () => {
  const [state, setState] = useState<WeatherState>({
    loading: true,
    error: null,
    temp: null,
    desc: '',
    icon: '01d',
    city: FALLBACK_CITY,
  });

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const setSafe = (updater: (s: WeatherState) => WeatherState) => {
      if (isMounted) setState(updater);
    };

    const fetchByCity = async (city: string) => {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          city
        )}&appid=${API_KEY}&units=metric`,
        { signal: controller.signal }
      );
      const data: {
        cod: number | string;
        name: string;
        main?: { temp: number };
        weather?: { description: string; icon: string }[];
        message?: string;
      } = await res.json();

      if (!res.ok || Number(data.cod) !== 200) {
        throw new Error(data.message || 'Failed to fetch weather');
      }

      const w = (data.weather && data.weather[0]) || { description: '', icon: '01d' };
      setSafe(() => ({
        loading: false,
        error: null,
        temp: data.main?.temp != null ? Math.round(data.main.temp) : null,
        desc: w.description || '',
        icon: w.icon || '01d',
        city: data.name || city,
      }));
    };

    const fetchByCoords = async (lat: number, lon: number) => {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
        { signal: controller.signal }
      );
      const data: {
        cod: number | string;
        name: string;
        main?: { temp: number };
        weather?: { description: string; icon: string }[];
        message?: string;
      } = await res.json();

      if (!res.ok || Number(data.cod) !== 200) {
        throw new Error(data.message || 'Failed to fetch weather');
      }

      const w = (data.weather && data.weather[0]) || { description: '', icon: '01d' };
      setSafe(() => ({
        loading: false,
        error: null,
        temp: data.main?.temp != null ? Math.round(data.main.temp) : null,
        desc: w.description || '',
        icon: w.icon || '01d',
        city: data.name || 'Your location',
      }));
    };

    const getLocation = (): Promise<GeolocationPosition> =>
      new Promise((resolve, reject) => {
        if (!('geolocation' in navigator)) {
          reject(new Error('Geolocation not supported'));
          return;
        }
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: false,
          maximumAge: 300000,
          timeout: 10000,
        });
      });

    const run = async () => {
      try {
        const pos = await getLocation();
        await fetchByCoords(pos.coords.latitude, pos.coords.longitude);
      } catch {
        try {
          await fetchByCity(FALLBACK_CITY);
        } catch (err: unknown) {
          setSafe((s) => ({
            ...s,
            loading: false,
            error: (err as Error).message || 'Error fetching weather',
          }));
        }
      }
    };

    run();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const iconUrl = (icon: string) => `https://openweathermap.org/img/wn/${icon}@4x.png`;

  return (
    <div className="weatherCard" style={{ width: 320, minHeight: 180, borderRadius: 8 }}>
      {state.loading ? (
        <div className="placeholder">Loading weather…</div>
      ) : state.error ? (
        <div className="placeholder">Error: {state.error}</div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <img src={iconUrl(state.icon)} alt={state.desc || 'weather icon'} width={96} height={96} />
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: 14, opacity: 0.8 }}>{state.city}</div>
            <div style={{ fontSize: 39, fontWeight: 700 }}>{state.temp != null ? `${state.temp}°C` : '--'}</div>
            <div style={{ textTransform: 'capitalize' }}>{state.desc}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;