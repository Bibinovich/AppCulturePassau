import { useMemo } from 'react';
import { useOnboarding } from '@/contexts/OnboardingContext';

interface Locatable {
  country: string;
  city: string;
}

export function useLocationFilter() {
  const { state } = useOnboarding();
  const { country, city } = state;

  const filterByLocation = useMemo(() => {
    // ⚡ Bolt Performance Optimization: Cache filtered results using the input array reference as the key.
    // This turns repeated O(N) filtering operations for stable arrays into O(1) lookups.
    const cache = new WeakMap<any[], any[]>();

    return <T extends Locatable>(items: T[]): T[] => {
      if (!country) return items;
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
