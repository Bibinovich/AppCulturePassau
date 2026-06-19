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
    // ⚡ Bolt: Cache filtered results using the input array reference.
    // Turns repeated O(N) filtering (e.g. on every render/search) into O(1) lookups.
    const cache = new WeakMap<any[], any[]>();

    return <T extends Locatable>(items: T[]): T[] => {
      if (!items || !Array.isArray(items)) return items;
      if (cache.has(items)) return cache.get(items) as T[];

      let result = items;
      if (country) {
        const countryFiltered = items.filter(item => item.country === country);
        if (city) {
          const cityFiltered = countryFiltered.filter(item => item.city === city);
          result = cityFiltered.length > 0 ? cityFiltered : countryFiltered;
        } else {
          result = countryFiltered;
        }
      }

      cache.set(items, result);
      return result;
    };
  }, [country, city]);

  return { filterByLocation, country, city };
}
