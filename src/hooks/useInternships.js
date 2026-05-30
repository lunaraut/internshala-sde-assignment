import { useEffect, useState } from 'react';
import { fetchInternships } from '../api/internships';

export function useInternships() {
  const [state, setState] = useState({
    items: [],
    loading: true,
    error: null,
    source: null,
  });

  useEffect(() => {
    let cancelled = false;
    fetchInternships()
      .then(({ items, source }) => {
        if (cancelled) return;
        setState({ items, loading: false, error: null, source });
      })
      .catch((err) => {
        if (cancelled) return;
        setState({ items: [], loading: false, error: err, source: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
