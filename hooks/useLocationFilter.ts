import { useMemo, useRef } from 'react';
import { useOnboarding } from '@/contexts/OnboardingContext';

interface Locatable {
  country: string;
  city: string;
}

export function useLocationFilter() {
  const { state } = useOnboarding();
  const { country, city } = state;
  // ⚡ Bolt: Cache filtering results for stable arrays (like mock data) to avoid O(N) re-computations
  const cacheRef = useRef(new WeakMap<any[], any[]>());

  const filterByLocation = useMemo(() => {
    cacheRef.current = new WeakMap();
    return <T extends Locatable>(items: T[]): T[] => {
      if (!country) return items;

      const cache = cacheRef.current;
      if (cache.has(items)) return cache.get(items) as T[];

      const countryFiltered = items.filter(item => item.country === country);
      let result = countryFiltered;

      if (city) {
        const cityFiltered = countryFiltered.filter(item => item.city === city);
        result = cityFiltered.length > 0 ? cityFiltered : countryFiltered;
      }

      cache.set(items, result);
      return result;
    };
  }, [country, city]);

  return { filterByLocation, country, city };
}
